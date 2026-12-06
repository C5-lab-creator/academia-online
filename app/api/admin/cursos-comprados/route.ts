
import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

export const dynamic = "force-dynamic";

function respuestaError(error: string, status = 400, detalle?: string) {
  return NextResponse.json(
    {
      success: false,
      error,
      ...(detalle ? { detalle } : {}),
    },
    { status }
  );
}

export async function POST(req: Request) {
  let compraCreada = false;
  let compraId: string | null = null;

  try {
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

    if (!supabaseUrl || !serviceRoleKey) {
      return respuestaError(
        "Faltan las variables de entorno de Supabase",
        500
      );
    }

    const supabaseAdmin = createClient(
      supabaseUrl,
      serviceRoleKey,
      {
        auth: {
          autoRefreshToken: false,
          persistSession: false,
        },
      }
    );

    // Comprobar sesión y permisos de administrador
    const authorization = req.headers.get("Authorization");

    if (!authorization?.startsWith("Bearer ")) {
      return respuestaError("No autorizado", 401);
    }

    const accessToken = authorization.replace("Bearer ", "");

    const {
      data: { user },
      error: authError,
    } = await supabaseAdmin.auth.getUser(accessToken);

    if (authError || !user) {
      return respuestaError("Sesión no válida", 401);
    }

    const { data: admin, error: adminError } =
      await supabaseAdmin
        .from("profiles")
        .select("id, role")
        .eq("id", user.id)
        .single();

    if (adminError || admin?.role !== "admin") {
      return respuestaError(
        "No tienes permisos para realizar esta acción",
        403
      );
    }

    // Recibir datos
    const body = await req.json();

    const user_id = String(body.user_id || "").trim();
    const curso = String(body.curso || "").trim();
    const classroom_url = String(body.classroom_url || "").trim();

    if (!user_id || !curso) {
      return respuestaError(
        "Debes seleccionar un alumno y un curso"
      );
    }

    // Classroom es opcional.
    // Si se introduce un enlace, debe ser HTTPS y pertenecer a Google Classroom.
    if (classroom_url) {
      try {
        const url = new URL(classroom_url);

        if (
          url.protocol !== "https:" ||
          !(
            url.hostname === "classroom.google.com" ||
            url.hostname.endsWith(".classroom.google.com")
          )
        ) {
          return respuestaError(
            "Introduce un enlace HTTPS válido de Google Classroom",
            400
          );
        }
      } catch {
        return respuestaError(
          "El enlace de Classroom no tiene un formato válido",
          400
        );
      }
    }

    // Comprobar que el usuario seleccionado es alumno
    const { data: alumno, error: alumnoError } =
      await supabaseAdmin
        .from("profiles")
        .select("id, nombre, email, role")
        .eq("id", user_id)
        .single();

    if (alumnoError || !alumno || alumno.role !== "alumno") {
      return respuestaError(
        "El alumno seleccionado no existe o no es válido",
        404
      );
    }

    // Buscar curso
    const { data: cursoData, error: cursoError } =
      await supabaseAdmin
        .from("courses")
        .select("id, title")
        .eq("title", curso)
        .single();

    if (cursoError || !cursoData) {
      return respuestaError(
        "No se ha encontrado el curso seleccionado",
        404,
        cursoError?.message
      );
    }

    // Buscar compra existente del alumno
    const { data: compraExistente, error: compraSearchError } =
      await supabaseAdmin
        .from("cursos_comprados")
        .select("id, classroom_url")
        .eq("user_id", user_id)
        .eq("curso", curso)
        .maybeSingle();

    if (compraSearchError) {
      return respuestaError(
        "Error buscando la compra del curso",
        500,
        compraSearchError.message
      );
    }

    // Crear o actualizar compra
    if (compraExistente) {
      compraId = compraExistente.id;

      const datosActualizacion: Record<string, any> = {};

      if (classroom_url) {
        datosActualizacion.classroom_url = classroom_url;
      }

      if (Object.keys(datosActualizacion).length > 0) {
        const { error: updateCompraError } =
          await supabaseAdmin
            .from("cursos_comprados")
            .update(datosActualizacion)
            .eq("id", compraId);

        if (updateCompraError) {
          return respuestaError(
            "No se ha podido actualizar la compra",
            500,
            updateCompraError.message
          );
        }
      }
    } else {
      const { data: nuevaCompra, error: createCompraError } =
        await supabaseAdmin
          .from("cursos_comprados")
          .insert({
            user_id,
            curso,
            classroom_url: classroom_url || null,
          })
          .select("id")
          .single();

      if (createCompraError || !nuevaCompra) {
        return respuestaError(
          "No se ha podido registrar la compra del curso",
          500,
          createCompraError?.message
        );
      }

      compraId = nuevaCompra.id;
      compraCreada = true;
    }

    // Buscar matrícula más reciente
    const { data: matricula, error: matriculaError } =
      await supabaseAdmin
        .from("enrollments")
        .select("id, purchase_id, status")
        .eq("user_id", user_id)
        .eq("course_id", cursoData.id)
        .order("created_at", { ascending: false })
        .limit(1)
        .maybeSingle();

    if (matriculaError) {
      if (compraCreada && compraId) {
        await supabaseAdmin
          .from("cursos_comprados")
          .delete()
          .eq("id", compraId);
      }

      return respuestaError(
        "Error comprobando la matrícula",
        500,
        matriculaError.message
      );
    }

    const ahora = new Date().toISOString();

    // Si ya existe una matrícula activa, conservarla
    if (matricula?.status === "active") {
      const { error: updateMatriculaError } =
        await supabaseAdmin
          .from("enrollments")
          .update({
            purchase_id: compraId,
          })
          .eq("id", matricula.id);

      if (updateMatriculaError) {
        return respuestaError(
          "No se ha podido vincular la matrícula con la compra",
          500,
          updateMatriculaError.message
        );
      }

      return NextResponse.json({
        success: true,
        message: "El alumno ya tenía este curso activo. Se ha comprobado su vinculación.",
        alumno_id: user_id,
        curso_id: cursoData.id,
        compra_id: compraId,
        enrollment_created: false,
        enrollment_reactivated: false,
      });
    }

    // Reactivar matrícula anterior si existe
    if (matricula) {
      const { error: reactivarError } =
        await supabaseAdmin
          .from("enrollments")
          .update({
            purchase_id: compraId,
            enrollment_type: "manual",
            status: "active",
            start_date: ahora,
            end_date: null,
          })
          .eq("id", matricula.id);

      if (reactivarError) {
        return respuestaError(
          "No se ha podido reactivar la matrícula",
          500,
          reactivarError.message
        );
      }

      return NextResponse.json({
        success: true,
        message: "Matrícula reactivada correctamente",
        alumno_id: user_id,
        curso_id: cursoData.id,
        compra_id: compraId,
        enrollment_created: false,
        enrollment_reactivated: true,
      });
    }

    // Crear matrícula nueva
    const { data: nuevaMatricula, error: crearMatriculaError } =
      await supabaseAdmin
        .from("enrollments")
        .insert({
          user_id,
          course_id: cursoData.id,
          purchase_id: compraId,
          enrollment_type: "manual",
          status: "active",
          start_date: ahora,
          end_date: null,
        })
        .select("id")
        .single();

    if (crearMatriculaError || !nuevaMatricula) {
      if (compraCreada && compraId) {
        await supabaseAdmin
          .from("cursos_comprados")
          .delete()
          .eq("id", compraId);
      }

      return respuestaError(
        "No se ha podido crear la matrícula",
        500,
        crearMatriculaError?.message
      );
    }

    return NextResponse.json({
      success: true,
      message: "Curso asignado y matrícula creada correctamente",
      alumno_id: user_id,
      curso_id: cursoData.id,
      compra_id: compraId,
      enrollment_created: true,
      enrollment_reactivated: false,
    });
  } catch (error: any) {
    console.error("ERROR ASIGNANDO CURSO:", error);

    return respuestaError(
      "Error interno al asignar el curso",
      500,
      error?.message || "Error desconocido"
    );
  }
}
