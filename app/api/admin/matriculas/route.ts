
import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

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

    const supabaseAdmin = createClient(supabaseUrl, serviceRoleKey, {
      auth: {
        autoRefreshToken: false,
        persistSession: false,
      },
    });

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

    const { data: perfil, error: perfilError } = await supabaseAdmin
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

    const { searchParams } = new URL(req.url);
    const matriculaId = searchParams.get("id");

    if (!matriculaId) {
      return NextResponse.json(
        { error: "No se ha indicado la matrícula." },
        { status: 400 }
      );
    }

    const { data: matricula, error: buscarError } = await supabaseAdmin
      .from("enrollments")
      .select("id")
      .eq("id", matriculaId)
      .maybeSingle();

    if (buscarError) {
      return NextResponse.json(
        {
          error: "No se ha podido consultar la matrícula.",
          detalle: buscarError.message,
        },
        { status: 500 }
      );
    }

    if (!matricula) {
      return NextResponse.json(
        { error: "La matrícula no existe o ya ha sido eliminada." },
        { status: 404 }
      );
    }

    const { error: deleteError } = await supabaseAdmin
      .from("enrollments")
      .delete()
      .eq("id", matriculaId);

    if (deleteError) {
      return NextResponse.json(
        {
          error: "No se ha podido eliminar la matrícula.",
          detalle: deleteError.message,
        },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Matrícula eliminada correctamente.",
    });
  } catch (error: any) {
    console.error("Error eliminando matrícula:", error);

    return NextResponse.json(
      {
        error: "Error interno al eliminar la matrícula.",
        detalle: error.message,
      },
      { status: 500 }
    );
  }
}
