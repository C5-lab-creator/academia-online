
"use client";

import { useEffect, useMemo, useState } from "react";
import { supabase } from "@/lib/supabase";

type Alumno = {
  id: string;
  nombre: string | null;
  email: string | null;
};

type Curso = {
  id: string;
  title: string;
};

type Matricula = {
  id: string;
  user_id: string;
  course_id: string;
  status: string | null;
};

type MatriculaVista = Matricula & {
  alumnoNombre: string;
  alumnoEmail: string;
  cursoNombre: string;
};

export default function AdminCursosComprados() {
  const [alumnos, setAlumnos] = useState<Alumno[]>([]);
  const [listaCursos, setListaCursos] = useState<Curso[]>([]);
  const [matriculas, setMatriculas] = useState<MatriculaVista[]>([]);

  const [alumnoSeleccionado, setAlumnoSeleccionado] = useState("");
  const [cursoSeleccionado, setCursoSeleccionado] = useState("");
  const [classroomUrl, setClassroomUrl] = useState("");

  const [busqueda, setBusqueda] = useState("");

  const [cargando, setCargando] = useState(false);
  const [enviando, setEnviando] = useState(false);
  const [eliminandoId, setEliminandoId] = useState("");

  const [mensaje, setMensaje] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    cargarDatos();
  }, []);

  // ==========================================
  // CARGAR DATOS
  // ==========================================

  async function cargarDatos() {
    setCargando(true);
    setError("");

    try {
      const [
        alumnosResultado,
        cursosResultado,
        matriculasResultado,
      ] = await Promise.all([
        supabase
          .from("profiles")
          .select("id, nombre, email")
          .eq("role", "alumno")
          .order("nombre"),

        supabase
          .from("courses")
          .select("id, title")
          .order("title"),

        supabase
          .from("enrollments")
          .select("id, user_id, course_id, status")
          .order("created_at", { ascending: false }),
      ]);

      if (alumnosResultado.error) throw alumnosResultado.error;
      if (cursosResultado.error) throw cursosResultado.error;
      if (matriculasResultado.error) throw matriculasResultado.error;

      const alumnosLista = (alumnosResultado.data || []) as Alumno[];
      const cursosLista = (cursosResultado.data || []) as Curso[];
      const matriculasLista = (matriculasResultado.data || []) as Matricula[];

      setAlumnos(alumnosLista);
      setListaCursos(cursosLista);

      const matriculasConDatos: MatriculaVista[] =
        matriculasLista.map((matricula) => {
          const alumno = alumnosLista.find(
            (a) => a.id === matricula.user_id
          );

          const curso = cursosLista.find(
            (c) => c.id === matricula.course_id
          );

          return {
            ...matricula,
            alumnoNombre: alumno?.nombre || "Alumno no encontrado",
            alumnoEmail: alumno?.email || "",
            cursoNombre: curso?.title || "Curso no encontrado",
          };
        });

      setMatriculas(matriculasConDatos);
    } catch (err: any) {
      console.error("ERROR CARGANDO DATOS:", err);
      setError(err.message || "No se pudieron cargar los datos.");
    } finally {
      setCargando(false);
    }
  }

  // ==========================================
  // ASIGNAR CURSO
  // ==========================================

  async function asignarCurso(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setMensaje("");
    setError("");

    // Obtener siempre los valores actuales de los selectores.
    const userId = String(alumnoSeleccionado || "").trim();
    const courseId = String(cursoSeleccionado || "").trim();
    const enlace = classroomUrl.trim();

    if (!userId || !courseId) {
      setError("Debes seleccionar un alumno y un curso.");
      return;
    }

    const alumno = alumnos.find((a) => a.id === userId);
    const curso = listaCursos.find((c) => c.id === courseId);

    if (!alumno) {
      setError("No se ha encontrado el alumno seleccionado.");
      return;
    }

    if (!curso) {
      setError("No se ha encontrado el curso seleccionado.");
      return;
    }

    // Validación del enlace opcional.
    if (enlace) {
      try {
        const url = new URL(enlace);

        if (
          url.protocol !== "https:" ||
          !(
            url.hostname === "classroom.google.com" ||
            url.hostname.endsWith(".classroom.google.com")
          )
        ) {
          setError(
            "El enlace debe pertenecer a Google Classroom. Puedes dejarlo vacío si todavía no lo tienes."
          );
          return;
        }
      } catch {
        setError("El enlace de Google Classroom no es válido.");
        return;
      }
    }

    setEnviando(true);

    try {
      // Comprobar sesión.
      const {
        data: { session },
        error: sessionError,
      } = await supabase.auth.getSession();

      if (sessionError || !session?.access_token) {
        throw new Error(
          "Tu sesión ha caducado. Inicia sesión de nuevo."
        );
      }

      // Enviar los datos a la API.
      const datosEnvio = {
        user_id: userId,
        curso: curso.title,
        classroom_url: enlace || "",
      };

      console.log("DATOS ENVIADOS A LA API:", datosEnvio);

      const response = await fetch("/api/admin/cursos-comprados", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${session.access_token}`,
        },
        body: JSON.stringify(datosEnvio),
      });

      // Leer respuesta incluso si el servidor devuelve un error.
      const textoRespuesta = await response.text();

      let resultado: any;

      try {
        resultado = textoRespuesta
          ? JSON.parse(textoRespuesta)
          : {};
      } catch {
        throw new Error(
          `El servidor devolvió una respuesta no válida: ${textoRespuesta}`
        );
      }

      console.log("RESPUESTA DE ASIGNACIÓN:", {
        status: response.status,
        resultado,
      });

      if (!response.ok || resultado.success === false) {
        throw new Error(
          [
            resultado.error || "No se ha podido asignar el curso.",
            resultado.detalle || "",
            resultado.codigo ? `Código: ${resultado.codigo}` : "",
          ]
            .filter(Boolean)
            .join(" | ")
        );
      }

      setMensaje(
        resultado.message ||
        "Curso asignado correctamente."
      );

      setAlumnoSeleccionado("");
      setCursoSeleccionado("");
      setClassroomUrl("");

      await cargarDatos();
    } catch (err: any) {
      console.error("ERROR COMPLETO DE ASIGNACIÓN:", err);

      setError(
        err.message ||
        "Ha ocurrido un error al asignar el curso."
      );
    } finally {
      setEnviando(false);
    }
  }

  // ==========================================
  // ELIMINAR MATRÍCULA
  // ==========================================

  async function eliminarMatricula(matricula: MatriculaVista) {
    const confirmar = window.confirm(
      `¿Quieres eliminar la matrícula de ${matricula.alumnoNombre} en "${matricula.cursoNombre}"?\n\nSe eliminará únicamente el registro de enrollments. No se eliminará el registro de cursos_comprados.`
    );

    if (!confirmar) return;

    setMensaje("");
    setError("");
    setEliminandoId(matricula.id);

    try {
      const {
        data: { session },
        error: sessionError,
      } = await supabase.auth.getSession();

      if (sessionError || !session?.access_token) {
        throw new Error("Tu sesión ha caducado.");
      }

      const response = await fetch(
        `/api/admin/matriculas?id=${encodeURIComponent(matricula.id)}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${session.access_token}`,
          },
        }
      );

      const resultado = await response.json();

      if (!response.ok) {
        throw new Error(
          resultado.detalle
            ? `${resultado.error}: ${resultado.detalle}`
            : resultado.error || "No se pudo eliminar la matrícula."
        );
      }

      setMensaje("Matrícula eliminada correctamente.");

      await cargarDatos();
    } catch (err: any) {
      console.error("ERROR ELIMINANDO MATRÍCULA:", err);

      setError(
        err.message || "No se pudo eliminar la matrícula."
      );
    } finally {
      setEliminandoId("");
    }
  }

  // ==========================================
  // BÚSQUEDA
  // ==========================================

  const matriculasFiltradas = useMemo(() => {
    const termino = busqueda.toLowerCase().trim();

    if (!termino) return matriculas;

    return matriculas.filter((matricula) =>
      [
        matricula.alumnoNombre,
        matricula.alumnoEmail,
        matricula.cursoNombre,
        matricula.status || "",
      ]
        .join(" ")
        .toLowerCase()
        .includes(termino)
    );
  }, [matriculas, busqueda]);

  function nombreEstado(estado: string | null) {
    if (!estado) return "Sin estado";

    const estados: Record<string, string> = {
      active: "Activa",
      cancelled: "Cancelada",
      canceled: "Cancelada",
      inactive: "Inactiva",
      completed: "Completada",
      pending: "Pendiente",
    };

    return estados[estado.toLowerCase()] || estado;
  }

  // ==========================================
  // INTERFAZ
  // ==========================================

  return (
    <div className="space-y-8">

      <div>
        <h2 className="text-2xl font-bold text-gray-900">
          Gestión de cursos y matrículas
        </h2>

        <p className="mt-1 text-sm text-gray-500">
          Asigna cursos a alumnos y consulta las matrículas del aula virtual.
        </p>
      </div>

      {mensaje && (
        <div className="rounded-lg border border-green-200 bg-green-50 p-4 text-sm text-green-800">
          {mensaje}
        </div>
      )}

      {error && (
        <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          <strong>Error:</strong> {error}
        </div>
      )}

      {/* FORMULARIO */}

      <section className="max-w-2xl space-y-5 rounded-xl border border-gray-200 bg-white p-6 shadow-sm">

        <h3 className="text-lg font-bold text-gray-900">
          Asignar curso a alumno
        </h3>

        <form onSubmit={asignarCurso} className="space-y-5">

          <div>
            <label className="mb-2 block text-sm font-semibold text-gray-700">
              Alumno
            </label>

            <select
              value={alumnoSeleccionado}
              onChange={(e) => setAlumnoSeleccionado(e.target.value)}
              className="w-full rounded-lg border border-gray-300 p-3 text-gray-800"
              required
              disabled={enviando}
            >
              <option value="">
                Selecciona un alumno
              </option>

              {alumnos.map((alumno) => (
                <option key={alumno.id} value={alumno.id}>
                  {alumno.nombre || "Sin nombre"}
                  {alumno.email ? ` — ${alumno.email}` : ""}
                </option>
              ))}
            </select>

            <p className="mt-1 text-xs text-gray-500">
              {alumnos.length} alumnos disponibles.
            </p>
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-gray-700">
              Curso
            </label>

            <select
              value={cursoSeleccionado}
              onChange={(e) => setCursoSeleccionado(e.target.value)}
              className="w-full rounded-lg border border-gray-300 p-3 text-gray-800"
              required
              disabled={enviando}
            >
              <option value="">
                Selecciona un curso
              </option>

              {listaCursos.map((curso) => (
                <option key={curso.id} value={curso.id}>
                  {curso.title}
                </option>
              ))}
            </select>

            <p className="mt-1 text-xs text-gray-500">
              {listaCursos.length} cursos disponibles.
            </p>
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-gray-700">
              Enlace de Google Classroom
            </label>

            <input
              type="url"
              value={classroomUrl}
              onChange={(e) => setClassroomUrl(e.target.value)}
              placeholder="https://classroom.google.com/..."
              className="w-full rounded-lg border border-gray-300 p-3 text-gray-800"
              disabled={enviando}
            />

            <p className="mt-1 text-xs text-gray-500">
              Opcional. Puedes asignar el curso sin añadir todavía el enlace.
            </p>
          </div>

          <button
            type="submit"
            disabled={
              enviando ||
              cargando ||
              !alumnoSeleccionado ||
              !cursoSeleccionado
            }
            className="w-full rounded-lg bg-blue-700 px-5 py-3 font-semibold text-white transition hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {enviando
              ? "Asignando curso..."
              : "Asignar curso"}
          </button>

        </form>
      </section>

      {/* LISTADO DE MATRÍCULAS */}

      <section className="space-y-4">

        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">

          <div>
            <h3 className="text-xl font-bold text-gray-900">
              Matrículas del aula virtual
            </h3>

            <p className="text-sm text-gray-500">
              {matriculas.length} matrículas registradas
            </p>
          </div>

          <button
            type="button"
            onClick={cargarDatos}
            disabled={cargando || enviando}
            className="rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-50 disabled:opacity-50"
          >
            {cargando ? "Actualizando..." : "Actualizar listado"}
          </button>

        </div>

        <input
          type="search"
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
          placeholder="Buscar por alumno, email, curso o estado..."
          className="w-full rounded-lg border border-gray-300 bg-white p-3 text-gray-800"
        />

        <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white shadow-sm">

          <table className="w-full min-w-[750px] text-left text-sm">

            <thead className="bg-gray-50 text-gray-600">
              <tr>
                <th className="px-4 py-3 font-semibold">Alumno</th>
                <th className="px-4 py-3 font-semibold">Curso</th>
                <th className="px-4 py-3 font-semibold">Estado</th>
                <th className="px-4 py-3 text-right font-semibold">Acciones</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">

              {matriculasFiltradas.map((matricula) => (
                <tr key={matricula.id} className="hover:bg-gray-50">

                  <td className="px-4 py-4">
                    <div className="font-semibold text-gray-900">
                      {matricula.alumnoNombre}
                    </div>

                    <div className="text-xs text-gray-500">
                      {matricula.alumnoEmail}
                    </div>
                  </td>

                  <td className="px-4 py-4 text-gray-700">
                    {matricula.cursoNombre}
                  </td>

                  <td className="px-4 py-4">
                    <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-700">
                      {nombreEstado(matricula.status)}
                    </span>
                  </td>

                  <td className="px-4 py-4 text-right">
                    <button
                      type="button"
                      onClick={() => eliminarMatricula(matricula)}
                      disabled={eliminandoId === matricula.id}
                      className="rounded-lg border border-red-200 px-3 py-2 text-xs font-semibold text-red-700 hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      {eliminandoId === matricula.id
                        ? "Eliminando..."
                        : "Eliminar matrícula"}
                    </button>
                  </td>

                </tr>
              ))}

              {matriculasFiltradas.length === 0 && (
                <tr>
                  <td
                    colSpan={4}
                    className="px-4 py-10 text-center text-gray-500"
                  >
                    {cargando
                      ? "Cargando matrículas..."
                      : "No se han encontrado matrículas."}
                  </td>
                </tr>
              )}

            </tbody>
          </table>
        </div>

        <p className="text-xs text-gray-500">
          La eliminación afecta únicamente al registro de enrollments.
          No elimina el curso de courses ni el registro de cursos_comprados.
        </p>

      </section>
    </div>
  );
}
