
import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

export const dynamic = "force-dynamic";

export async function DELETE(req: Request) {
  try {
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

    if (!supabaseUrl || !serviceRoleKey) {
      return NextResponse.json(
        { error: "Faltan las variables de configuración de Supabase." },
        { status: 500 }
      );
    }

    const authorization = req.headers.get("authorization");
    const accessToken = authorization?.replace(/^Bearer\s+/i, "");

    if (!accessToken) {
      return NextResponse.json(
        { error: "No autorizado." },
        { status: 401 }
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

    // Comprobar usuario
    const {
      data: { user },
      error: authError,
    } = await supabaseAdmin.auth.getUser(accessToken);

    if (authError || !user) {
      return NextResponse.json(
        { error: "La sesión no es válida." },
        { status: 401 }
      );
    }

    // Comprobar administrador
    const { data: perfil, error: perfilError } =
      await supabaseAdmin
        .from("profiles")
        .select("role")
        .eq("id", user.id)
        .single();

    if (perfilError || perfil?.role !== "admin") {
      return NextResponse.json(
        { error: "No tienes permisos para eliminar matrículas." },
        { status: 403 }
      );
    }

    // Obtener ID
    const { searchParams } = new URL(req.url);
    const matriculaId = searchParams.get("id");

    if (!matriculaId) {
      return NextResponse.json(
        { error: "No se ha indicado la matrícula." },
        { status: 400 }
      );
    }

    // Buscar matrícula y compra asociada
    const { data: matricula, error: buscarError } =
      await supabaseAdmin
        .from("enrollments")
        .select("id, purchase_id, enrollment_type")
        .eq("id", matriculaId)
        .maybeSingle();

    if (buscarError) {
      throw buscarError;
    }

    if (!matricula) {
      return NextResponse.json(
        { error: "La matrícula no existe o ya ha sido eliminada." },
        { status: 404 }
      );
    }

    // Eliminar matrícula
    const { error: deleteEnrollmentError } =
      await supabaseAdmin
        .from("enrollments")
        .delete()
        .eq("id", matriculaId);

    if (deleteEnrollmentError) {
      throw deleteEnrollmentError;
    }

    // Eliminar compra únicamente si es una asignación manual
    if (
      matricula.purchase_id &&
      matricula.enrollment_type === "manual"
    ) {
      const { error: deletePurchaseError } =
        await supabaseAdmin
          .from("cursos_comprados")
          .delete()
          .eq("id", matricula.purchase_id)
          .is("stripe_session_id", null)
          .is("stripe_checkout_session_id", null)
          .is("stripe_subscription_id", null);

      if (deletePurchaseError) {
        console.error(
          "Error eliminando compra asociada:",
          deletePurchaseError
        );

        return NextResponse.json(
          {
            success: false,
            error: "La matrícula se eliminó, pero no se pudo eliminar la compra asociada.",
            detalle: deletePurchaseError.message,
          },
          { status: 500 }
        );
      }
    }

    return NextResponse.json({
      success: true,
      message: "Matrícula y compra manual eliminadas correctamente.",
    });

  } catch (error: any) {
    console.error("ERROR ELIMINANDO MATRÍCULA:", error);

    return NextResponse.json(
      {
        success: false,
        error: "Error interno al eliminar la matrícula.",
        detalle: error.message,
      },
      { status: 500 }
    );
  }
}
