
import { NextResponse } from "next/server";
import { createClient } from "@/lib/server";
import { createClient as createAdmin } from "@supabase/supabase-js";

const db = createAdmin(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

export async function POST(req: Request) {
  try {
    const supabase = await createClient();

    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();

    if (authError || !user) {
      return NextResponse.json(
        { error: "Debes iniciar sesión." },
        { status: 401 }
      );
    }

    const body = await req.json();
    const enrollmentId = String(body.enrollmentId || "");
    const action = body.action;

    if (!enrollmentId || !["start", "heartbeat", "end"].includes(action)) {
      return NextResponse.json(
        { error: "Datos de sesión incorrectos." },
        { status: 400 }
      );
    }

    // Comprobar que la matrícula pertenece al alumno.
    const { data: enrollment, error: enrollmentError } = await db
      .from("enrollments")
      .select("id, user_id, status, end_date")
      .eq("id", enrollmentId)
      .eq("user_id", user.id)
      .maybeSingle();

    if (enrollmentError) throw enrollmentError;

    if (
      !enrollment ||
      enrollment.status !== "active" ||
      (enrollment.end_date &&
        new Date(enrollment.end_date) <= new Date())
    ) {
      return NextResponse.json(
        { error: "No tienes acceso activo a este curso." },
        { status: 403 }
      );
    }

    // Buscar una sesión abierta.
    const { data: sessions, error: sessionsError } = await db
      .from("learning_sessions")
      .select("id, started_at, last_activity_at")
      .eq("enrollment_id", enrollmentId)
      .is("ended_at", null)
      .order("started_at", { ascending: false })
      .limit(1);

    if (sessionsError) throw sessionsError;

    let session = sessions?.[0];

    if (action === "start") {
      if (!session) {
        const { data, error } = await db
          .from("learning_sessions")
          .insert({
            enrollment_id: enrollmentId,
          })
          .select("id, started_at, last_activity_at")
          .single();

        if (error) throw error;
        session = data;
      }
    }

    if (!session) {
      return NextResponse.json(
        { error: "No hay una sesión activa." },
        { status: 404 }
      );
    }

    if (action === "heartbeat") {
      const ultimaActividad = new Date(session.last_activity_at).getTime();

      // Evitar acumular tiempo indefinidamente
      // si el navegador permanece inactivo.
      if (Date.now() - ultimaActividad > 120000) {
        return NextResponse.json(
          { error: "La sesión ha caducado. Inicia una nueva sesión." },
          { status: 409 }
        );
      }

      const ahora = new Date();
      const diferencia = Math.floor(
        (ahora.getTime() - ultimaActividad) / 1000
      );

      // Solo computar intervalos de actividad razonables.
      const segundos = Math.max(0, Math.min(diferencia, 60));

      const { error } = await db
        .from("learning_sessions")
        .update({
          last_activity_at: ahora.toISOString(),
          duration_seconds: undefined,
        })
        .eq("id", session.id)
        .eq("enrollment_id", enrollmentId);

      if (error) throw error;

      // Actualizar duración mediante incremento seguro.
      const { data: actual, error: lecturaError } = await db
        .from("learning_sessions")
        .select("duration_seconds")
        .eq("id", session.id)
        .single();

      if (lecturaError) throw lecturaError;

      const { error: updateError } = await db
        .from("learning_sessions")
        .update({
          duration_seconds: (actual.duration_seconds || 0) + segundos,
        })
        .eq("id", session.id);

      if (updateError) throw updateError;
    }

    if (action === "end") {
      const ahora = new Date();

      const ultimaActividad = new Date(session.last_activity_at).getTime();
      const diferencia = Math.floor(
        (ahora.getTime() - ultimaActividad) / 1000
      );

      const segundos = Math.max(0, Math.min(diferencia, 60));

      const { data: actual, error: lecturaError } = await db
        .from("learning_sessions")
        .select("duration_seconds")
        .eq("id", session.id)
        .single();

      if (lecturaError) throw lecturaError;

      const { error } = await db
        .from("learning_sessions")
        .update({
          ended_at: ahora.toISOString(),
          last_activity_at: ahora.toISOString(),
          duration_seconds: (actual.duration_seconds || 0) + segundos,
        })
        .eq("id", session.id);

      if (error) throw error;
    }

    return NextResponse.json({
      success: true,
      sessionId: session.id,
      action,
    });
  } catch (error) {
    console.error("ERROR LMS SESSION:", error);

    return NextResponse.json(
      {
        error:
          error instanceof Error
            ? error.message
            : "Error registrando actividad.",
      },
      { status: 500 }
    );
  }
}
