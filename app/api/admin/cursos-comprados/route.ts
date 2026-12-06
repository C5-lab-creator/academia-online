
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

function fechaValida(fecha: string) {
  return /^\d{4}-\d{2}-\d{2}$/.test(fecha) &&
    !Number.isNaN(Date.parse(`${fecha}T00:00:00Z`));
}

export async function POST(req: Request) {
  let compraCreada = false;
  let compraId: string | null = null;

  try {
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

    if (!supabaseUrl || !serviceRoleKey) {
      return respuestaError("Faltan las variables de entorno de Supabase", 500);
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

    // ======================================
    // AUTORIZACIÓN
    // ======================================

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
      return respuestaError("No tienes permisos para realizar esta acción", 403);
    }

    // ======================================
    // RECIBIR Y VALIDAR DATOS
    // ======================================

    const body = await req.json();

    const user_id = String(body.user_id || "").trim();
    const curso = String(body.curso || "").trim();
    const classroom_url = String(body.classroom_url || "").trim();

    const tipo_cliente = body.tipo_cliente || "particular";
    const fundae_enabled = body.fundae_enabled === true;

    const razon_social = String(body.razon_social || "").trim();
    const cif = String(body.cif || "")
      .trim()
      .toUpperCase()
      .replace(/[\s-]/g, "");

    const contacto_nombre = String(body.contacto_nombre || "").trim();
    const contacto_email = String(body.contacto_email || "").trim();
    const contacto_telefono = String(body.contacto_telefono || "").trim();

    const fundae_start_date = body.fundae_start_date || null;
    const fundae_end_date = body.fundae_end_date || null;

    const fundae_planned_hours =
      body.fundae_planned_hours === "" ||
      body.fundae_planned_hours == null
        ? null
        : Number(body.fundae_planned_hours);

    const fundae_tutor_observations =
      String(body.fundae_tutor_observations || "").trim() || null;

    if (!user_id || !curso) {
      return respuestaError("Debes seleccionar un alumno y un curso");
    }

    if (!["particular", "empresa"].includes(tipo_cliente)) {
      return respuestaError("El tipo de cliente no es válido");
    }

    if (fundae_enabled && tipo_cliente !== "empresa") {
      return respuestaError(
        "La formación FUNDAE debe estar vinculada a una empresa"
      );
    }

    if (tipo_cliente === "empresa" && (!razon_social || !cif)) {
      return respuestaError(
        "Para matricular mediante empresa debes indicar razón social y CIF"
      );
    }

    if (
      fundae_start_date &&
      !fechaValida(fundae_start_date)
    ) {
      return respuestaError("La fecha de inicio FUNDAE no es válida");
    }

    if (
      fundae_end_date &&
      !fechaValida(fundae_end_date)
    ) {
      return respuestaError("La fecha de finalización FUNDAE no es válida");
    }

    if (
      fundae_start_date &&
      fundae_end_date &&
      fundae_end_date < fundae_start_date
    ) {
      return respuestaError(
        "La fecha de finalización no puede ser anterior a la de inicio"
      );
    }

    if (
      fundae_enabled &&
      fundae_planned_hours !== null &&
      (!Number.isFinite(fundae_planned_hours) || fundae_planned_hours <= 0)
    ) {
      return respuestaError("Las horas FUNDAE deben ser mayores que cero");
    }

    // ======================================
    // VALIDAR CLASSROOM
    // ======================================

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
            "Introduce un enlace HTTPS válido de Google Classroom"
          );
        }
      } catch {
        return respuestaError(
          "El enlace de Classroom no tiene un formato válido"
        );
      }
    }

    // ======================================
    // COMPROBAR ALUMNO
    // ======================================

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

    // ======================================
    // BUSCAR CURSO
    // ======================================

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

    // ======================================
    // CREAR O RECUPERAR EMPRESA
    // ======================================

    let empresaId: string | null = null;

    if (tipo_cliente === "empresa") {
      const { data: empresa, error: empresaError } =
        await supabaseAdmin
          .from("empresas")
          .upsert(
            {
              razon_social,
              cif,
              contacto_nombre: contacto_nombre || null,
              contacto_email: contacto_email || null,
              contacto_telefono: contacto_telefono || null,
              updated_at: new Date().toISOString(),
            },
            { onConflict: "cif" }
          )
          .select("id")
          .single();

      if (empresaError || !empresa) {
        return respuestaError(
          "No se ha podido registrar o recuperar la empresa",
          500,
          empresaError?.message
        );
      }

      empresaId = empresa.id;
    }

    // ======================================
    // CREAR O RECUPERAR COMPRA
    // ======================================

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
            course_id: cursoData.id,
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

    // ======================================
    // DATOS DE LA MATRÍCULA
    // ======================================

    const datosMatricula = {
      purchase_id: compraId,
      enrollment_type: "manual",
      tipo_cliente,
      empresa_id: empresaId,
      fundae_enabled,
      fundae_start_date: fundae_enabled ? fundae_start_date : null,
      fundae_end_date: fundae_enabled ? fundae_end_date : null,
      fundae_planned_hours: fundae_enabled
        ? fundae_planned_hours
        : null,
      fundae_tutor_observations: fundae_enabled
        ? fundae_tutor_observations
        : null,
      fundae_status: fundae_enabled ? "pendiente" : null,
    };

    // ======================================
    // BUSCAR MATRÍCULA EXISTENTE
    // ======================================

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

    // ======================================
    // MATRÍCULA ACTIVA: ACTUALIZAR
    // ======================================

    if (matricula?.status === "active") {
      const { error: updateMatriculaError } =
        await supabaseAdmin
          .from("enrollments")
          .update(datosMatricula)
          .eq("id", matricula.id);

      if (updateMatriculaError) {
        return respuestaError(
          "No se ha podido actualizar la matrícula",
          500,
          updateMatriculaError.message
        );
      }

      return NextResponse.json({
        success: true,
        message: "Matrícula actualizada correctamente",
        alumno_id: user_id,
        curso_id: cursoData.id,
        compra_id: compraId,
        enrollment_created: false,
        enrollment_reactivated: false,
      });
    }

    // ======================================
    // REACTIVAR MATRÍCULA
    // ======================================

    if (matricula) {
      const { error: reactivarError } =
        await supabaseAdmin
          .from("enrollments")
          .update({
            ...datosMatricula,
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

    // ======================================
    // CREAR MATRÍCULA NUEVA
    // ======================================

    const { data: nuevaMatricula, error: crearMatriculaError } =
      await supabaseAdmin
        .from("enrollments")
        .insert({
          user_id,
          course_id: cursoData.id,
          ...datosMatricula,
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
