

"use client";

import { useEffect, useMemo, useState } from "react";
import type { FormEvent } from "react";
import { supabase } from "@/lib/supabase";

// ==========================================
// TIPOS
// ==========================================

type Alumno = {
  id: string;
  nombre: string | null;
  email: string | null;
};

type Curso = {
  id: string;
  title: string;
};

type Empresa = {
  id: string;
  razon_social: string;
  cif: string;
};

type Matricula = {
  id: string;
  user_id: string;
  course_id: string;
  status: string | null;
  tipo_cliente: string | null;
  empresa_id: string | null;
  fundae_enabled: boolean | null;
  fundae_status: string | null;
  fundae_start_date: string | null;
  fundae_end_date: string | null;
  fundae_planned_hours: number | null;
};

type MatriculaVista = Matricula & {
  alumnoNombre: string;
  alumnoEmail: string;
  cursoNombre: string;
  empresaNombre: string;
  empresaCif: string;
};

export default function AdminCursosComprados() {
  const [alumnos, setAlumnos] = useState<Alumno[]>([]);
  const [listaCursos, setListaCursos] = useState<Curso[]>([]);
  const [empresas, setEmpresas] = useState<Empresa[]>([]);
  const [matriculas, setMatriculas] = useState<MatriculaVista[]>([]);

  // Datos de matrícula
  const [alumnoSeleccionado, setAlumnoSeleccionado] = useState("");
  const [cursoSeleccionado, setCursoSeleccionado] = useState("");
  const [classroomUrl, setClassroomUrl] = useState("");

  // Cliente
  const [tipoCliente, setTipoCliente] = useState<"particular" | "empresa">(
    "particular"
  );

  // Empresa
  const [razonSocial, setRazonSocial] = useState("");
  const [cif, setCif] = useState("");
  const [contactoNombre, setContactoNombre] = useState("");
  const [contactoEmail, setContactoEmail] = useState("");
  const [contactoTelefono, setContactoTelefono] = useState("");

  // FUNDAE
  const [fundaeEnabled, setFundaeEnabled] = useState(false);
  const [fundaeFechaInicio, setFundaeFechaInicio] = useState("");
  const [fundaeFechaFin, setFundaeFechaFin] = useState("");
  const [fundaeHoras, setFundaeHoras] = useState("");
  const [fundaeObservaciones, setFundaeObservaciones] = useState("");

  // Listado
  const [busqueda, setBusqueda] = useState("");
  const [filtroCliente, setFiltroCliente] = useState("todos");
  const [filtroFundae, setFiltroFundae] = useState("todos");

  // Estados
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
        empresasResultado,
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
          .from("empresas")
          .select("id, razon_social, cif")
          .order("razon_social"),

        supabase
          .from("enrollments")
          .select(`
            id,
            user_id,
            course_id,
            status,
            tipo_cliente,
            empresa_id,
            fundae_enabled,
            fundae_status,
            fundae_start_date,
            fundae_end_date,
            fundae_planned_hours
          `)
          .order("created_at", { ascending: false }),
      ]);

      if (alumnosResultado.error) throw alumnosResultado.error;
      if (cursosResultado.error) throw cursosResultado.error;
      if (empresasResultado.error) throw empresasResultado.error;
      if (matriculasResultado.error) throw matriculasResultado.error;

      const alumnosLista = (alumnosResultado.data || []) as Alumno[];
      const cursosLista = (cursosResultado.data || []) as Curso[];
      const empresasLista = (empresasResultado.data || []) as Empresa[];
      const matriculasLista = (matriculasResultado.data || []) as Matricula[];

      setAlumnos(alumnosLista);
      setListaCursos(cursosLista);
      setEmpresas(empresasLista);

      const matriculasConDatos: MatriculaVista[] =
        matriculasLista.map((matricula) => {
          const alumno = alumnosLista.find(
            (a) => a.id === matricula.user_id
          );

          const curso = cursosLista.find(
            (c) => c.id === matricula.course_id
          );

          const empresa = empresasLista.find(
            (e) => e.id === matricula.empresa_id
          );

          return {
            ...matricula,
            alumnoNombre: alumno?.nombre || "Alumno no encontrado",
            alumnoEmail: alumno?.email || "",
            cursoNombre: curso?.title || "Curso no encontrado",
            empresaNombre: empresa?.razon_social || "",
            empresaCif: empresa?.cif || "",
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
  // LIMPIAR FORMULARIO
  // ==========================================

  function limpiarFormulario() {
    setAlumnoSeleccionado("");
    setCursoSeleccionado("");
    setClassroomUrl("");

    setTipoCliente("particular");

    setRazonSocial("");
    setCif("");
    setContactoNombre("");
    setContactoEmail("");
    setContactoTelefono("");

    setFundaeEnabled(false);
    setFundaeFechaInicio("");
    setFundaeFechaFin("");
    setFundaeHoras("");
    setFundaeObservaciones("");
  }

  // ==========================================
  // ASIGNAR CURSO
  // ==========================================

  async function asignarCurso(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setMensaje("");
    setError("");

    const userId = alumnoSeleccionado.trim();
    const courseId = cursoSeleccionado.trim();
    const enlace = classroomUrl.trim();

    if (!userId || !courseId) {
      setError("Debes seleccionar un alumno y un curso.");
      return;
    }

    if (tipoCliente === "empresa" && (!razonSocial.trim() || !cif.trim())) {
      setError("Debes indicar la razón social y el CIF de la empresa.");
      return;
    }

    if (fundaeEnabled && tipoCliente !== "empresa") {
      setError("FUNDAE requiere una matrícula asociada a una empresa.");
      return;
    }

    if (
      fundaeEnabled &&
      fundaeFechaInicio &&
      fundaeFechaFin &&
      fundaeFechaFin < fundaeFechaInicio
    ) {
      setError("La fecha de finalización no puede ser anterior a la fecha de inicio.");
      return;
    }

    if (
      fundaeEnabled &&
      fundaeHoras.trim() &&
      (!Number.isFinite(Number(fundaeHoras)) || Number(fundaeHoras) <= 0)
    ) {
      setError("Introduce un número de horas válido.");
      return;
    }

    const alumno = alumnos.find((a) => a.id === userId);
    const curso = listaCursos.find((c) => c.id === courseId);

    if (!alumno || !curso) {
      setError("No se ha encontrado el alumno o el curso seleccionado.");
      return;
    }

    // Validar Classroom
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
          setError("El enlace debe pertenecer a Google Classroom.");
          return;
        }
      } catch {
        setError("El enlace de Google Classroom no es válido.");
        return;
      }
    }

    setEnviando(true);

    try {
      const {
        data: { session },
        error: sessionError,
      } = await supabase.auth.getSession();

      if (sessionError || !session?.access_token) {
        throw new Error("Tu sesión ha caducado. Inicia sesión de nuevo.");
      }

      // Datos que recibe la API
      const datosEnvio = {
        user_id: userId,
        curso: curso.title,
        classroom_url: enlace,

        tipo_cliente: tipoCliente,

        razon_social:
          tipoCliente === "empresa" ? razonSocial.trim() : "",
        cif:
          tipoCliente === "empresa" ? cif.trim() : "",
        contacto_nombre:
          tipoCliente === "empresa" ? contactoNombre.trim() : "",
        contacto_email:
          tipoCliente === "empresa" ? contactoEmail.trim() : "",
        contacto_telefono:
          tipoCliente === "empresa" ? contactoTelefono.trim() : "",

        fundae_enabled: fundaeEnabled,

        fundae_start_date:
          fundaeEnabled ? fundaeFechaInicio || null : null,
        fundae_end_date:
          fundaeEnabled ? fundaeFechaFin || null : null,
        fundae_planned_hours:
          fundaeEnabled && fundaeHoras
            ? Number(fundaeHoras)
            : null,
        fundae_tutor_observations:
          fundaeEnabled ? fundaeObservaciones.trim() : "",
          fundae_status: fundaeEnabled ? "pendiente" : "pendiente",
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

      const textoRespuesta = await response.text();

      let resultado: any;

      try {
        resultado = textoRespuesta ? JSON.parse(textoRespuesta) : {};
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
          ]
            .filter(Boolean)
            .join(" | ")
        );
      }

      setMensaje(resultado.message || "Curso asignado correctamente.");

      limpiarFormulario();
      await cargarDatos();
    } catch (err: any) {
      console.error("ERROR COMPLETO DE ASIGNACIÓN:", err);
      setError(err.message || "Ha ocurrido un error al asignar el curso.");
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
      setError(err.message || "No se pudo eliminar la matrícula.");
    } finally {
      setEliminandoId("");
    }
  }

  // ==========================================
  // FILTRAR MATRÍCULAS
  // ==========================================

  const matriculasFiltradas = useMemo(() => {
    const termino = busqueda.toLowerCase().trim();

    return matriculas.filter((matricula) => {
      const coincideBusqueda =
        !termino ||
        [
          matricula.alumnoNombre,
          matricula.alumnoEmail,
          matricula.cursoNombre,
          matricula.empresaNombre,
          matricula.empresaCif,
          matricula.status || "",
          matricula.tipo_cliente || "",
          matricula.fundae_status || "",
        ]
          .join(" ")
          .toLowerCase()
          .includes(termino);

      const coincideCliente =
        filtroCliente === "todos" ||
        (matricula.tipo_cliente || "particular") === filtroCliente;

      const coincideFundae =
        filtroFundae === "todos" ||
        (filtroFundae === "si" && matricula.fundae_enabled === true) ||
        (filtroFundae === "no" && matricula.fundae_enabled !== true);

      return coincideBusqueda && coincideCliente && coincideFundae;
    });
  }, [matriculas, busqueda, filtroCliente, filtroFundae]);

  // ==========================================
  // NOMBRES DE ESTADOS
  // ==========================================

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

  function nombreEstadoFundae(estado: string | null) {
    if (!estado) return "Pendiente";

    const estados: Record<string, string> = {
      pendiente: "Pendiente",
      en_preparacion: "En preparación",
      comunicada: "Comunicada",
      finalizada: "Finalizada",
      bonificada: "Bonificada",
    };

    return estados[estado.toLowerCase()] || estado;
  }

  // ==========================================
  // INTERFAZ
  // ==========================================

  return (
    <div className="space-y-8">

      {/* CABECERA */}

      <div>
        <h2 className="text-2xl font-bold text-gray-900">
          Gestión de cursos y matrículas
        </h2>

        <p className="mt-1 text-sm text-gray-500">
          Gestiona matrículas particulares, empresas y formación FUNDAE.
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

      <section className="max-w-3xl space-y-6 rounded-xl border border-gray-200 bg-white p-6 shadow-sm">

        <div>
          <h3 className="text-lg font-bold text-gray-900">
            Nueva matrícula
          </h3>
          <p className="mt-1 text-sm text-gray-500">
            Selecciona el alumno, el curso y las condiciones de contratación.
          </p>
        </div>

        <form onSubmit={asignarCurso} className="space-y-6">

          {/* ALUMNO */}

          <div>
            <label className="mb-2 block text-sm font-semibold text-gray-700">
              Alumno / Trabajador
            </label>

            <select
              value={alumnoSeleccionado}
              onChange={(e) => setAlumnoSeleccionado(e.target.value)}
              className="w-full rounded-lg border border-gray-300 p-3 text-gray-800"
              required
              disabled={enviando}
            >
              <option value="">Selecciona un alumno</option>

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

          {/* CURSO */}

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
              <option value="">Selecciona un curso</option>

              {listaCursos.map((curso) => (
                <option key={curso.id} value={curso.id}>
                  {curso.title}
                </option>
              ))}
            </select>
          </div>

          {/* TIPO DE CLIENTE */}

          <div className="space-y-3">
            <label className="block text-sm font-semibold text-gray-700">
              ¿Quién contrata la formación?
            </label>

            <div className="grid grid-cols-2 gap-3">

              <button
                type="button"
                disabled={enviando}
                onClick={() => {
                  setTipoCliente("particular");
                  setFundaeEnabled(false);
                }}
                className={`rounded-xl border-2 p-4 text-left transition ${
                  tipoCliente === "particular"
                    ? "border-blue-600 bg-blue-50"
                    : "border-gray-200 hover:border-gray-400"
                }`}
              >
                <span className="text-2xl">👤</span>
                <span className="mt-2 block font-bold text-gray-900">
                  Particular
                </span>
                <span className="text-xs text-gray-500">
                  Formación individual
                </span>
              </button>

              <button
                type="button"
                disabled={enviando}
                onClick={() => setTipoCliente("empresa")}
                className={`rounded-xl border-2 p-4 text-left transition ${
                  tipoCliente === "empresa"
                    ? "border-blue-600 bg-blue-50"
                    : "border-gray-200 hover:border-gray-400"
                }`}
              >
                <span className="text-2xl">🏢</span>
                <span className="mt-2 block font-bold text-gray-900">
                  Empresa
                </span>
                <span className="text-xs text-gray-500">
                  Formación para trabajadores
                </span>
              </button>

            </div>
          </div>

          {/* DATOS EMPRESA */}

          {tipoCliente === "empresa" && (
            <div className="space-y-4 rounded-xl border border-blue-200 bg-blue-50/50 p-5">

              <div>
                <h4 className="font-bold text-gray-900">
                  Datos de la empresa
                </h4>
                <p className="text-xs text-gray-500">
                  Si la empresa ya existe, utiliza el mismo CIF para vincular
                  nuevos trabajadores.
                </p>
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Razón social *
                </label>

                <input
                  type="text"
                  value={razonSocial}
                  onChange={(e) => setRazonSocial(e.target.value)}
                  placeholder="Nombre de la empresa"
                  required
                  disabled={enviando}
                  className="w-full rounded-lg border border-gray-300 bg-white p-3 text-gray-800"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  CIF *
                </label>

                <input
                  type="text"
                  value={cif}
                  onChange={(e) => setCif(e.target.value.toUpperCase())}
                  placeholder="B12345678"
                  required
                  disabled={enviando}
                  className="w-full rounded-lg border border-gray-300 bg-white p-3 text-gray-800"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Persona de contacto
                </label>

                <input
                  type="text"
                  value={contactoNombre}
                  onChange={(e) => setContactoNombre(e.target.value)}
                  placeholder="Nombre y apellidos"
                  disabled={enviando}
                  className="w-full rounded-lg border border-gray-300 bg-white p-3 text-gray-800"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">

                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Email de contacto
                  </label>

                  <input
                    type="email"
                    value={contactoEmail}
                    onChange={(e) => setContactoEmail(e.target.value)}
                    placeholder="empresa@correo.com"
                    disabled={enviando}
                    className="w-full rounded-lg border border-gray-300 bg-white p-3 text-gray-800"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Teléfono de contacto
                  </label>

                  <input
                    type="tel"
                    value={contactoTelefono}
                    onChange={(e) => setContactoTelefono(e.target.value)}
                    placeholder="Teléfono"
                    disabled={enviando}
                    className="w-full rounded-lg border border-gray-300 bg-white p-3 text-gray-800"
                  />
                </div>

              </div>

              <p className="text-xs text-gray-500">
                Los trabajadores se matriculan individualmente y quedan
                vinculados a esta empresa.
              </p>

            </div>
          )}

          {/* FUNDAE */}

          {tipoCliente === "empresa" && (
            <div className="space-y-4 rounded-xl border border-gray-200 p-5">

              <div>
                <h4 className="font-bold text-gray-900">
                  Formación bonificada FUNDAE
                </h4>
                <p className="text-xs text-gray-500">
                  Indica si esta formación se gestiona mediante bonificación.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3">

                <button
                  type="button"
                  disabled={enviando}
                  onClick={() => setFundaeEnabled(false)}
                  className={`rounded-lg border-2 p-3 font-semibold transition ${
                    !fundaeEnabled
                      ? "border-gray-700 bg-gray-100 text-gray-900"
                      : "border-gray-200 text-gray-600 hover:border-gray-400"
                  }`}
                >
                  No FUNDAE
                </button>

                <button
                  type="button"
                  disabled={enviando}
                  onClick={() => setFundaeEnabled(true)}
                  className={`rounded-lg border-2 p-3 font-semibold transition ${
                    fundaeEnabled
                      ? "border-green-600 bg-green-50 text-green-800"
                      : "border-gray-200 text-gray-600 hover:border-gray-400"
                  }`}
                >
                  Sí FUNDAE
                </button>

              </div>

              {fundaeEnabled && (
                <div className="space-y-4 rounded-lg bg-green-50 p-4">

                  <div className="flex items-start gap-2 text-sm text-green-800">
                    <span>✓</span>
                    <p>
                      Esta matrícula se incorporará al seguimiento FUNDAE.
                    </p>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">

                    <div>
                      <label className="mb-2 block text-sm font-semibold text-gray-700">
                        Fecha de inicio
                      </label>

                      <input
                        type="date"
                        value={fundaeFechaInicio}
                        onChange={(e) => setFundaeFechaInicio(e.target.value)}
                        disabled={enviando}
                        className="w-full rounded-lg border border-gray-300 bg-white p-3 text-gray-800"
                      />
                    </div>

                    <div>
                      <label className="mb-2 block text-sm font-semibold text-gray-700">
                        Fecha de finalización
                      </label>

                      <input
                        type="date"
                        value={fundaeFechaFin}
                        min={fundaeFechaInicio || undefined}
                        onChange={(e) => setFundaeFechaFin(e.target.value)}
                        disabled={enviando}
                        className="w-full rounded-lg border border-gray-300 bg-white p-3 text-gray-800"
                      />
                    </div>

                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-semibold text-gray-700">
                      Horas previstas de formación
                    </label>

                    <input
                      type="number"
                      min="0.5"
                      step="0.5"
                      value={fundaeHoras}
                      onChange={(e) => setFundaeHoras(e.target.value)}
                      placeholder="Ej. 30"
                      disabled={enviando}
                      className="w-full rounded-lg border border-gray-300 bg-white p-3 text-gray-800"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-semibold text-gray-700">
                      Observaciones del tutor
                    </label>

                    <textarea
                      value={fundaeObservaciones}
                      onChange={(e) => setFundaeObservaciones(e.target.value)}
                      rows={3}
                      placeholder="Observaciones sobre la formación..."
                      disabled={enviando}
                      className="w-full rounded-lg border border-gray-300 bg-white p-3 text-gray-800"
                    />
                  </div>

                </div>
              )}

            </div>
          )}

          {/* CLASSROOM */}

          <div>
            <label className="mb-2 block text-sm font-semibold text-gray-700">
              Enlace de Google Classroom
            </label>

            <input
              type="url"
              value={classroomUrl}
              onChange={(e) => setClassroomUrl(e.target.value)}
              placeholder="https://classroom.google.com/..."
              disabled={enviando}
              className="w-full rounded-lg border border-gray-300 p-3 text-gray-800"
            />

            <p className="mt-1 text-xs text-gray-500">
              Opcional. Puedes añadirlo más adelante.
            </p>
          </div>

          {/* RESUMEN */}

          <div className="rounded-lg bg-gray-50 p-4 text-sm">
            <p className="font-semibold text-gray-900">
              Resumen de matrícula
            </p>

            <div className="mt-2 space-y-1 text-gray-600">
              <p>
                Cliente:{" "}
                <strong>
                  {tipoCliente === "empresa" ? "Empresa" : "Particular"}
                </strong>
              </p>

              <p>
                FUNDAE:{" "}
                <strong>
                  {fundaeEnabled ? "Sí" : "No"}
                </strong>
              </p>

              {tipoCliente === "empresa" && razonSocial && (
                <p>
                  Empresa: <strong>{razonSocial}</strong>
                </p>
              )}
            </div>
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
            {enviando ? "Asignando matrícula..." : "Asignar curso"}
          </button>

        </form>
      </section>

      {/* ======================================
          LISTADO DE MATRÍCULAS
      ====================================== */}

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

        {/* BUSCADOR Y FILTROS */}

        <div className="grid gap-3 md:grid-cols-3">

          <input
            type="search"
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
            placeholder="Buscar alumno, empresa, CIF o curso..."
            className="rounded-lg border border-gray-300 bg-white p-3 text-gray-800 md:col-span-1"
          />

          <select
            value={filtroCliente}
            onChange={(e) => setFiltroCliente(e.target.value)}
            className="rounded-lg border border-gray-300 bg-white p-3 text-gray-800"
          >
            <option value="todos">Todos los clientes</option>
            <option value="particular">Particulares</option>
            <option value="empresa">Empresas</option>
          </select>

          <select
            value={filtroFundae}
            onChange={(e) => setFiltroFundae(e.target.value)}
            className="rounded-lg border border-gray-300 bg-white p-3 text-gray-800"
          >
            <option value="todos">Todas las modalidades</option>
            <option value="si">Solo FUNDAE</option>
            <option value="no">Sin FUNDAE</option>
          </select>

        </div>

        <div className="flex flex-wrap gap-2 text-xs">
          <span className="rounded-full bg-blue-50 px-3 py-1 font-medium text-blue-800">
            {matriculas.filter(m => (m.tipo_cliente || "particular") === "particular").length} particulares
          </span>

          <span className="rounded-full bg-purple-50 px-3 py-1 font-medium text-purple-800">
            {matriculas.filter(m => m.tipo_cliente === "empresa").length} empresas
          </span>

          <span className="rounded-full bg-green-50 px-3 py-1 font-medium text-green-800">
            {matriculas.filter(m => m.fundae_enabled === true).length} FUNDAE
          </span>
        </div>

        {/* TABLA */}

        <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white shadow-sm">

          <table className="w-full min-w-[1050px] text-left text-sm">

            <thead className="bg-gray-50 text-gray-600">
              <tr>
                <th className="px-4 py-3 font-semibold">Alumno</th>
                <th className="px-4 py-3 font-semibold">Curso</th>
                <th className="px-4 py-3 font-semibold">Cliente</th>
                <th className="px-4 py-3 font-semibold">Empresa</th>
                <th className="px-4 py-3 font-semibold">FUNDAE</th>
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
                    <span className={`rounded-full px-3 py-1 text-xs font-medium ${
                      matricula.tipo_cliente === "empresa"
                        ? "bg-purple-100 text-purple-800"
                        : "bg-blue-100 text-blue-800"
                    }`}>
                      {matricula.tipo_cliente === "empresa" ? "Empresa" : "Particular"}
                    </span>
                  </td>

                  <td className="px-4 py-4">
                    {matricula.empresaNombre ? (
                      <>
                        <div className="font-medium text-gray-800">
                          {matricula.empresaNombre}
                        </div>
                        <div className="text-xs text-gray-500">
                          {matricula.empresaCif}
                        </div>
                      </>
                    ) : (
                      <span className="text-gray-400">—</span>
                    )}
                  </td>

                  <td className="px-4 py-4">
                    {matricula.fundae_enabled ? (
                      <div className="space-y-1">
                        <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-800">
                          FUNDAE
                        </span>
                        <div className="text-xs text-gray-500">
                          {matricula.fundae_planned_hours
                            ? `${matricula.fundae_planned_hours} horas`
                            : ""}
                        </div>
                        <div className="text-xs text-gray-500">
                          {nombreEstadoFundae(matricula.fundae_status)}
                        </div>
                      </div>
                    ) : (
                      <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-600">
                        No FUNDAE
                      </span>
                    )}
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
                        : "Eliminar"}
                    </button>
                  </td>

                </tr>
              ))}

              {matriculasFiltradas.length === 0 && (
                <tr>
                  <td
                    colSpan={7}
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
          No elimina el curso ni el registro de cursos_comprados.
        </p>

      </section>
    </div>
  );
}
