
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

type Estadisticas = {
  cursos: number | null;
  alumnos: number | null;
  matriculas: number | null;
};

export default function AreaPrivada() {
  const router = useRouter();

  const [cargando, setCargando] = useState(true);
  const [estadisticas, setEstadisticas] = useState<Estadisticas>({
    cursos: null,
    alumnos: null,
    matriculas: null,
  });

  useEffect(() => {
    async function comprobarSesion() {
      const {
        data: { session },
      } = await supabase.auth.getSession();

      if (!session) {
        router.replace("/admin/login");
        return;
      }

      const { data: perfil, error } = await supabase
        .from("profiles")
        .select("role")
        .eq("id", session.user.id)
        .maybeSingle();

      if (error || !perfil || perfil.role !== "admin") {
        await supabase.auth.signOut();
        router.replace("/admin/login");
        return;
      }

      await cargarEstadisticas();
      setCargando(false);
    }

    comprobarSesion();
  }, [router]);

  async function cargarEstadisticas() {
    const [cursos, alumnos, matriculas] = await Promise.all([
      supabase.from("courses").select("id", {
        count: "exact",
        head: true,
      }),

      supabase.from("profiles").select("id", {
        count: "exact",
        head: true,
      }).eq("role", "alumno"),

      supabase.from("enrollments").select("id", {
        count: "exact",
        head: true,
      }),
    ]);

    setEstadisticas({
      cursos: cursos.error ? null : cursos.count,
      alumnos: alumnos.error ? null : alumnos.count,
      matriculas: matriculas.error ? null : matriculas.count,
    });
  }

  async function cerrarSesion() {
    const { error } = await supabase.auth.signOut();

    if (error) {
      console.error(error);
      alert(error.message);
      return;
    }

    router.replace("/admin/login");
  }

  if (cargando) {
    return <main className="cargando">Comprobando acceso...</main>;
  }

  return (
    <main className="admin">
      <header className="cabecera">
        <div>
          <span className="etiqueta">MENTE ABIERTA</span>
          <h1>Panel de administración</h1>
          <p>Gestiona la academia y todos sus servicios.</p>
        </div>

        <button className="boton-salir" onClick={cerrarSesion}>
          🚪 Cerrar sesión
        </button>
      </header>

      <section className="resumen">
        <div className="dato">
          <span>📚</span>
          <div>
            <p>Cursos</p>
            <strong>{estadisticas.cursos ?? "—"}</strong>
          </div>
        </div>

        <div className="dato">
          <span>👥</span>
          <div>
            <p>Alumnos</p>
            <strong>{estadisticas.alumnos ?? "—"}</strong>
          </div>
        </div>

        <div className="dato">
          <span>🎓</span>
          <div>
            <p>Matrículas</p>
            <strong>{estadisticas.matriculas ?? "—"}</strong>
          </div>
        </div>
      </section>

      <section className="seccion">
        <div className="titulo-seccion">
          <h2>Gestión de la academia</h2>
          <p>Accesos principales de administración.</p>
        </div>

        <div className="tarjetas">
          <div className="tarjeta" onClick={() => router.push("/admin/cursos")}>
            <span className="icono">📚</span>
            <h3>Cursos</h3>
            <p>Crea, modifica y administra los cursos de la academia.</p>
            <span className="enlace">Gestionar cursos →</span>
          </div>

          <div
            className="tarjeta tarjeta-aula"
            onClick={() => router.push("/admin/aula-virtual")}
          >
            <span className="icono">🎓</span>
            <h3>Aula Virtual</h3>
            <p>Gestiona módulos, lecciones, vídeos, documentos y contenidos.</p>
            <span className="enlace">Entrar al aula virtual →</span>
          </div>

          <div
            className="tarjeta"
            onClick={() => router.push("/admin/reservas")}
          >
            <span className="icono">📅</span>
            <h3>Reservas</h3>
            <p>Consulta solicitudes y gestiona la disponibilidad.</p>
            <span className="enlace">Gestionar reservas →</span>
          </div>

          <div
            className="tarjeta"
            onClick={() => router.push("/admin/colaboraciones")}
          >
            <span className="icono">🤝</span>
            <h3>Colaboraciones</h3>
            <p>Gestiona contactos, entidades y oportunidades de colaboración.</p>
            <span className="enlace">Abrir CRM →</span>
          </div>

          <div
            className="tarjeta"
            onClick={() => router.push("/admin/configuracion")}
          >
            <span className="icono">⚙️</span>
            <h3>Configuración</h3>
            <p>Configura los diferentes apartados de la web.</p>
            <span className="enlace">Configuración →</span>
          </div>
        </div>
      </section>

      <section className="seccion fundae">
        <div className="titulo-seccion">
          <span className="etiqueta">ÁREA DE GESTIÓN</span>
          <h2>Formación y seguimiento FUNDAE</h2>
          <p>
            Accede al control de formación, matrículas, participantes,
            evaluaciones y seguimiento académico.
          </p>
        </div>

        <div className="fundae-destacado">
          <div className="fundae-texto">
            <span className="icono-grande">🏛️</span>
            <div>
              <h3>Gestión integral de formación</h3>
              <p>
                Consulta los expedientes de los alumnos, el progreso
                formativo, las evaluaciones, los tiempos de actividad
                y los datos de las matrículas bonificadas.
              </p>
            </div>
          </div>

          <div className="fundae-modulos">
            <div>👤 Alumnos y expedientes</div>
            <div>📝 Matrículas y participantes</div>
            <div>⏱️ Seguimiento y tiempos de conexión</div>
            <div>📖 Contenidos y progreso</div>
            <div>✅ Evaluaciones y asistencia</div>
            <div>📁 Datos y evidencias formativas</div>
            <div>📊 Informes y resultados</div>
          </div>

          <button
            className="boton-fundae"
            onClick={() => router.push("/admin/seguimiento")}
          >
            Abrir seguimiento académico →
          </button>

          <p className="aviso-fundae">
            Los registros de actividad y conexión son datos de seguimiento
            académico. Su consulta no sustituye los controles documentales
            exigibles para justificar la formación bonificada.
          </p>
        </div>
      </section>

      <footer>Mente Abierta · Administración</footer>

      <style jsx>{`
        .admin {
          min-height: 100vh;
          padding: 40px;
          background: #f5f7fb;
          color: #202b3c;
        }

        .cargando { padding: 40px; }

        .cabecera {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 20px;
          flex-wrap: wrap;
        }

        .etiqueta {
          color: #64748b;
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 2px;
        }

        h1 { margin: 8px 0; font-size: 30px; }

        .cabecera p, .titulo-seccion p {
          color: #64748b;
          margin: 5px 0;
        }

        .boton-salir {
          padding: 12px 18px;
          background: #263449;
          color: white;
          border: 0;
          border-radius: 9px;
          cursor: pointer;
        }

        .resumen {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
          gap: 18px;
          margin: 35px 0;
        }

        .dato {
          display: flex;
          align-items: center;
          gap: 15px;
          background: white;
          padding: 20px;
          border-radius: 13px;
          border: 1px solid #e5eaf1;
        }

        .dato > span { font-size: 27px; }
        .dato p { margin: 0 0 5px; color: #64748b; font-size: 13px; }
        .dato strong { font-size: 25px; }
        .seccion { margin-top: 40px; }
        .titulo-seccion { margin-bottom: 20px; }
        .titulo-seccion h2 { margin: 8px 0; font-size: 22px; }

        .tarjetas {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(230px, 1fr));
          gap: 20px;
        }

        .tarjeta {
          padding: 24px;
          border: 1px solid #e2e8f0;
          border-radius: 13px;
          background: white;
          cursor: pointer;
          transition: 0.2s;
        }

        .tarjeta:hover {
          transform: translateY(-3px);
          box-shadow: 0 8px 22px rgba(0,0,0,.08);
        }

        .icono { font-size: 28px; }
        .tarjeta h3 { margin: 14px 0 8px; }

        .tarjeta p {
          color: #64748b;
          font-size: 14px;
          line-height: 1.6;
          min-height: 44px;
        }

        .enlace {
          display: inline-block;
          margin-top: 10px;
          color: #3156a3;
          font-size: 13px;
          font-weight: 700;
        }

        .tarjeta-aula {
          border: 2px solid #2563eb;
          background: #eff6ff;
        }

        .fundae { margin-top: 55px; }

        .fundae-destacado {
          padding: 28px;
          border: 1px solid #dbe4f0;
          border-radius: 16px;
          background: white;
        }

        .fundae-texto {
          display: flex;
          align-items: flex-start;
          gap: 18px;
        }

        .icono-grande { font-size: 38px; }
        .fundae-texto h3 { margin: 0 0 8px; }

        .fundae-texto p {
          color: #64748b;
          line-height: 1.6;
          margin: 0;
        }

        .fundae-modulos {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
          gap: 12px;
          margin-top: 25px;
        }

        .fundae-modulos div {
          padding: 15px;
          border-radius: 9px;
          background: #f4f7fb;
          color: #334155;
          font-size: 14px;
        }

        .boton-fundae {
          width: 100%;
          margin-top: 25px;
          padding: 16px 22px;
          border: 0;
          border-radius: 11px;
          background: #3156a3;
          color: white;
          font-size: 15px;
          font-weight: 700;
          cursor: pointer;
          transition: .2s;
        }

        .boton-fundae:hover {
          background: #244580;
          transform: translateY(-2px);
        }

        .aviso-fundae {
          margin: 22px 0 0;
          padding-top: 18px;
          border-top: 1px solid #e2e8f0;
          color: #64748b;
          font-size: 13px;
          line-height: 1.6;
        }

        footer {
          margin-top: 55px;
          padding-top: 20px;
          border-top: 1px solid #e2e8f0;
          color: #94a3b8;
          font-size: 12px;
        }

        @media (max-width: 600px) {
          .admin { padding: 22px 16px; }
          h1 { font-size: 25px; }
          .fundae-destacado { padding: 20px; }
        }
      `}</style>
    </main>
  );
}
