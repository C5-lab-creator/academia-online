
"use client";

import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

// ==========================================
// TIPOS
// ==========================================

type Curso = {
  id: string;
  title: string;
  status: string;
  classroom_url: string | null;
};

type Modulo = {
  id: string;
  course_id: string;
  title: string;
  description: string | null;
  position: number;
};

type Leccion = {
  id: string;
  module_id: string;
  title: string;
  description: string | null;
  content: string | null;
  video_url: string | null;
  duration_minutes: number;
  position: number;
  is_published: boolean;
  pdf_path: string | null;
};

type Cuestionario = {
  id: string;
  course_id: string;
  module_id: string | null;
  title: string;
  description: string | null;
  passing_score: number;
  max_attempts: number | null;
  is_published: boolean;
};

type Pregunta = {
  id: string;
  quiz_id: string;
  question: string;
  question_type: string;
  options: string[];
  explanation: string | null;
  points: number;
  position: number;
};

const boton = {
  padding: "10px 15px",
  border: 0,
  borderRadius: 8,
  background: "#2563eb",
  color: "white",
  cursor: "pointer",
  fontWeight: 600,
} as const;

const campo = {
  width: "100%",
  padding: 12,
  border: "1px solid #cbd5e1",
  borderRadius: 8,
  boxSizing: "border-box" as const,
  font: "inherit",
};

const panel = {
  background: "white",
  padding: 25,
  marginTop: 25,
  border: "1px solid #e2e8f0",
  borderRadius: 12,
} as const;

const tarjeta = {
  padding: 18,
  marginTop: 12,
  border: "1px solid #e2e8f0",
  borderRadius: 10,
  background: "#f8fafc",
} as const;

const acciones = {
  display: "flex",
  flexWrap: "wrap" as const,
  gap: 8,
  marginTop: 12,
} as const;

// ==========================================
// COMPONENTE PRINCIPAL
// ==========================================

export default function AdminAulaVirtual() {
  const router = useRouter();

  const [cargando, setCargando] = useState(true);
  const [guardando, setGuardando] = useState(false);
  const [error, setError] = useState("");
  const [mensaje, setMensaje] = useState("");

  const [cursos, setCursos] = useState<Curso[]>([]);
  const [cursoId, setCursoId] = useState("");
  const [classroomUrl, setClassroomUrl] = useState("");

  const [modulos, setModulos] = useState<Modulo[]>([]);
  const [moduloId, setModuloId] = useState("");

  const [lecciones, setLecciones] = useState<Leccion[]>([]);

  const [tituloModulo, setTituloModulo] = useState("");
  const [descripcionModulo, setDescripcionModulo] = useState("");
  const [editandoModulo, setEditandoModulo] = useState<string | null>(null);

  const [tituloLeccion, setTituloLeccion] = useState("");
  const [descripcionLeccion, setDescripcionLeccion] = useState("");
  const [contenidoLeccion, setContenidoLeccion] = useState("");
  const [videoLeccion, setVideoLeccion] = useState("");
  const [duracionLeccion, setDuracionLeccion] = useState("15");
  const [editandoLeccion, setEditandoLeccion] = useState<string | null>(null);

  // PDF DE LAS LECCIONES
  const [pdfLeccion, setPdfLeccion] = useState<File | null>(null);
  const [quitarPdfLeccion, setQuitarPdfLeccion] = useState(false);
  const [pdfActual, setPdfActual] = useState<string | null>(null);

  // ==========================================
  // CUESTIONARIOS
  // ==========================================

  const [cuestionarios, setCuestionarios] = useState<Cuestionario[]>([]);
  const [cuestionarioId, setCuestionarioId] = useState("");
  const [cuestionariosAprobados, setCuestionariosAprobados] =
  useState<string[]>([]);

  const [tituloCuestionario, setTituloCuestionario] = useState("");
  const [descripcionCuestionario, setDescripcionCuestionario] = useState("");
  const [notaMinima, setNotaMinima] = useState("5");
  const [maxIntentos, setMaxIntentos] = useState("3");
  const [editandoCuestionario, setEditandoCuestionario] =
    useState<string | null>(null);

  const [preguntas, setPreguntas] = useState<Pregunta[]>([]);

  const [textoPregunta, setTextoPregunta] = useState("");
  const [tipoPregunta, setTipoPregunta] = useState("multiple_choice");
  const [opcionesPregunta, setOpcionesPregunta] = useState([
    "",
    "",
    "",
    "",
  ]);
  const [respuestaCorrecta, setRespuestaCorrecta] = useState("0");
  const [explicacionPregunta, setExplicacionPregunta] = useState("");
  const [puntosPregunta, setPuntosPregunta] = useState("1");
  const [editandoPregunta, setEditandoPregunta] = useState<string | null>(null);

  // ==========================================
  // COMPROBAR ADMINISTRADOR
  // ==========================================

  useEffect(() => {
    comprobarAdmin();
  }, []);

  async function comprobarAdmin() {
    setCargando(true);

    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      router.replace("/admin/login");
      return;
    }

    const { data: perfil, error: perfilError } = await supabase
      .from("profiles")
      .select("role")
      .eq("id", user.id)
      .maybeSingle();

    if (perfilError || perfil?.role !== "admin") {
      router.replace("/admin/login");
      return;
    }

    await cargarCursos();
    setCargando(false);
  }

  async function cargarCursos() {
    const { data, error } = await supabase
      .from("courses")
      .select("id, title, status, classroom_url")
      .order("created_at", { ascending: false });

    if (error) {
      setError("Error cargando cursos: " + error.message);
      return;
    }

    setCursos((data || []) as Curso[]);
  }

  // ==========================================
  // SELECCIONAR CURSO
  // ==========================================

  async function seleccionarCurso(id: string) {
    setCursoId(id);
    setModuloId("");
    setModulos([]);
    setLecciones([]);
    setCuestionarios([]);
    setCuestionarioId("");
    setPreguntas([]);
    setClassroomUrl("");

    limpiarModulo();
    limpiarLeccion();
    limpiarCuestionario();
    limpiarPregunta();

    if (!id) return;

    const cursoSeleccionado = cursos.find((c) => c.id === id);
    setClassroomUrl(cursoSeleccionado?.classroom_url || "");

    const { data, error } = await supabase
      .from("course_modules")
      .select("*")
      .eq("course_id", id)
      .order("position", { ascending: true });

    if (error) {
      setError("Error cargando módulos: " + error.message);
      return;
    }

    setError("");
    setModulos((data || []) as Modulo[]);
  }

  // ==========================================
  // GOOGLE CLASSROOM
  // ==========================================

  async function guardarClassroom() {
    if (!cursoId) return;

    const url = classroomUrl.trim();

    if (url) {
      try {
        const parsed = new URL(url);

        if (
          parsed.protocol !== "https:" ||
          parsed.hostname !== "classroom.google.com"
        ) {
          setError("Introduce un enlace válido de Google Classroom.");
          return;
        }
      } catch {
        setError("La dirección de Classroom no es válida.");
        return;
      }
    }

    setGuardando(true);
    setError("");

    const { error } = await supabase
      .from("courses")
      .update({ classroom_url: url || null })
      .eq("id", cursoId);

    setGuardando(false);

    if (error) {
      setError("Error guardando Classroom: " + error.message);
      return;
    }

    setCursos((actuales) =>
      actuales.map((c) =>
        c.id === cursoId ? { ...c, classroom_url: url || null } : c
      )
    );

    setMensaje("Enlace de Google Classroom guardado correctamente.");
  }

  // ==========================================
  // SELECCIONAR MÓDULO
  // ==========================================

  
async function seleccionarModulo(id: string) {
  setModuloId(id);
  setLecciones([]);
  setCuestionarios([]);
  setCuestionarioId("");
  setPreguntas([]);

  limpiarLeccion();
  limpiarCuestionario();
  limpiarPregunta();

  if (!id) return;

  const [resultadoLecciones, resultadoCuestionarios] = await Promise.all([
    supabase
      .from("lessons")
      .select(`
        *,
        pdf_path
      `)
      .eq("module_id", id)
      .order("position", { ascending: true }),

    supabase
      .from("course_quizzes")
      .select("*")
      .eq("module_id", id)
      .order("created_at", { ascending: true }),
  ]);

  if (resultadoLecciones.error) {
    setError(
      "Error cargando lecciones: " + resultadoLecciones.error.message
    );
    return;
  }

  if (resultadoCuestionarios.error) {
    setError(
      "Error cargando cuestionarios: " +
        resultadoCuestionarios.error.message
    );
    return;
  }

  const leccionesCargadas = (resultadoLecciones.data || []).map((leccion) => ({
    ...leccion,
    pdf_path: leccion.pdf_path || null,
  }));

  setError("");
  setLecciones(leccionesCargadas as Leccion[]);
  setCuestionarios(
    (resultadoCuestionarios.data || []) as Cuestionario[]
  );
}


  // ==========================================
  // LIMPIAR FORMULARIOS
  // ==========================================

  function limpiarModulo() {
    setTituloModulo("");
    setDescripcionModulo("");
    setEditandoModulo(null);
  }

  function limpiarLeccion() {
    setTituloLeccion("");
    setDescripcionLeccion("");
    setContenidoLeccion("");
    setVideoLeccion("");
    setDuracionLeccion("15");
    setEditandoLeccion(null);

    setPdfLeccion(null);
    setQuitarPdfLeccion(false);
    setPdfActual(null);
  }

  function limpiarCuestionario() {
    setTituloCuestionario("");
    setDescripcionCuestionario("");
    setNotaMinima("5");
    setMaxIntentos("3");
    setEditandoCuestionario(null);
  }

  function limpiarPregunta() {
    setTextoPregunta("");
    setTipoPregunta("multiple_choice");
    setOpcionesPregunta(["", "", "", ""]);
    setRespuestaCorrecta("0");
    setExplicacionPregunta("");
    setPuntosPregunta("1");
    setEditandoPregunta(null);
  }

  // ==========================================
  // GESTIÓN DE MÓDULOS
  // ==========================================

  async function guardarModulo(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!cursoId || !tituloModulo.trim()) {
      setError("Selecciona un curso e introduce el título del módulo.");
      return;
    }

    setGuardando(true);
    setError("");

    const datos = {
      title: tituloModulo.trim(),
      description: descripcionModulo,
    };

    const resultado = editandoModulo
      ? await supabase
          .from("course_modules")
          .update(datos)
          .eq("id", editandoModulo)
      : await supabase.from("course_modules").insert({
          ...datos,
          course_id: cursoId,
          position: modulos.length + 1,
        });

    setGuardando(false);

    if (resultado.error) {
      setError(resultado.error.message);
      return;
    }

    limpiarModulo();
    await seleccionarCurso(cursoId);
  }

  function editarModulo(m: Modulo) {
    setTituloModulo(m.title);
    setDescripcionModulo(m.description || "");
    setEditandoModulo(m.id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function borrarModulo(m: Modulo) {
    const { count, error: errorCuestionarios } = await supabase
      .from("course_quizzes")
      .select("id", { count: "exact", head: true })
      .eq("module_id", m.id);

    if (errorCuestionarios) {
      setError(errorCuestionarios.message);
      return;
    }

    if ((count || 0) > 0) {
      setError(
        "Este módulo tiene cuestionarios asociados. Elimina primero sus cuestionarios."
      );
      return;
    }

    if (!confirm(`¿Eliminar el módulo "${m.title}" y todas sus lecciones?`)) {
      return;
    }

    setError("");
    setGuardando(true);

    // Recuperar rutas PDF antes de eliminar las lecciones.
    const { data: leccionesDelModulo, error: errorConsulta } = await supabase
      .from("lessons")
      .select("pdf_path")
      .eq("module_id", m.id);

    if (errorConsulta) {
      setError(errorConsulta.message);
      setGuardando(false);
      return;
    }

    const { error: errorLecciones } = await supabase
      .from("lessons")
      .delete()
      .eq("module_id", m.id);

    if (errorLecciones) {
      setError(errorLecciones.message);
      setGuardando(false);
      return;
    }

    // Eliminar los PDF del almacenamiento.
    const rutasPdf = (leccionesDelModulo || [])
      .map((l) => l.pdf_path)
      .filter((ruta): ruta is string => Boolean(ruta));

    if (rutasPdf.length > 0) {
      const { error: errorPdf } = await supabase.storage
        .from("lecciones-pdf")
        .remove(rutasPdf);

      if (errorPdf) {
        console.error("Error eliminando algunos PDF:", errorPdf.message);
      }
    }

    const { error } = await supabase
      .from("course_modules")
      .delete()
      .eq("id", m.id);

    setGuardando(false);

    if (error) {
      setError(error.message);
      return;
    }

    if (moduloId === m.id) {
      setModuloId("");
      setLecciones([]);
      setCuestionarios([]);
      setPreguntas([]);
      limpiarLeccion();
      limpiarCuestionario();
      limpiarPregunta();
    }

    await seleccionarCurso(cursoId);
  }

  // ==========================================
  // GESTIÓN DE LECCIONES Y PDF
  // ==========================================

  async function guardarLeccion(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!moduloId || !tituloLeccion.trim()) {
      setError("Selecciona un módulo e introduce el título de la lección.");
      return;
    }

    const duracion = Number(duracionLeccion);

    if (!Number.isInteger(duracion) || duracion < 0) {
      setError("Introduce una duración válida en minutos.");
      return;
    }

    if (pdfLeccion) {
      if (pdfLeccion.type !== "application/pdf") {
        setError("El archivo seleccionado debe ser un PDF.");
        return;
      }

      if (pdfLeccion.size > 20 * 1024 * 1024) {
        setError("El PDF no puede superar los 20 MB.");
        return;
      }
    }

    setGuardando(true);
    setError("");
    setMensaje("");

    const datos = {
      title: tituloLeccion.trim(),
      description: descripcionLeccion,
      content: contenidoLeccion,
      video_url: videoLeccion,
      duration_minutes: duracion,
    };

    let lessonId = editandoLeccion;
    const rutaAnterior = pdfActual;

    // Crear o actualizar la lección.
    if (editandoLeccion) {
      const { error } = await supabase
        .from("lessons")
        .update(datos)
        .eq("id", editandoLeccion);

      if (error) {
        setError("Error actualizando la lección: " + error.message);
        setGuardando(false);
        return;
      }
    } else {
      const { data, error } = await supabase
        .from("lessons")
        .insert({
          ...datos,
          module_id: moduloId,
          position: lecciones.length + 1,
          is_published: false,
        })
        .select("id")
        .single();

      if (error || !data) {
        setError(
          "Error creando la lección: " +
            (error?.message || "No se obtuvo el identificador.")
        );
        setGuardando(false);
        return;
      }

      lessonId = data.id;
    }

    if (!lessonId) {
      setError("No se pudo obtener el identificador de la lección.");
      setGuardando(false);
      return;
    }

    // Subir PDF nuevo.
    if (pdfLeccion) {
      const nombreSeguro = pdfLeccion.name
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/[^a-zA-Z0-9._-]/g, "_");

      const nuevaRuta =
        `${moduloId}/${lessonId}/${Date.now()}-${nombreSeguro}`;

      const { error: errorSubida } = await supabase.storage
        .from("lecciones-pdf")
        .upload(nuevaRuta, pdfLeccion, {
          contentType: "application/pdf",
          upsert: false,
        });

      if (errorSubida) {
        setError(
          "La lección se guardó, pero no se pudo subir el PDF: " +
            errorSubida.message
        );
        setGuardando(false);
        await seleccionarModulo(moduloId);
        return;
      }

      // Guardar ruta del PDF.
      const { error: errorRuta } = await supabase
        .from("lessons")
        .update({ pdf_path: nuevaRuta })
        .eq("id", lessonId);

      if (errorRuta) {
        await supabase.storage
          .from("lecciones-pdf")
          .remove([nuevaRuta]);

        setError(
          "El PDF se subió, pero no se pudo guardar su ruta: " +
            errorRuta.message
        );
        setGuardando(false);
        return;
      }

      // Borrar el PDF anterior una vez guardado el nuevo.
      if (rutaAnterior) {
        const { error: errorEliminarAnterior } = await supabase.storage
          .from("lecciones-pdf")
          .remove([rutaAnterior]);

        if (errorEliminarAnterior) {
          console.error(
            "No se pudo eliminar el PDF anterior:",
            errorEliminarAnterior.message
          );
        }
      }
    }

    // Quitar el PDF existente.
    else if (quitarPdfLeccion && rutaAnterior) {
      const { error: errorRuta } = await supabase
        .from("lessons")
        .update({ pdf_path: null })
        .eq("id", lessonId);

      if (errorRuta) {
        setError("No se pudo quitar el PDF: " + errorRuta.message);
        setGuardando(false);
        return;
      }

      const { error: errorEliminar } = await supabase.storage
        .from("lecciones-pdf")
        .remove([rutaAnterior]);

      if (errorEliminar) {
        console.error(
          "No se pudo eliminar el archivo PDF:",
          errorEliminar.message
        );
      }
    }

    setGuardando(false);
    limpiarLeccion();
    setMensaje("Lección guardada correctamente.");
    await seleccionarModulo(moduloId);
  }

  function editarLeccion(l: Leccion) {
    setTituloLeccion(l.title);
    setDescripcionLeccion(l.description || "");
    setContenidoLeccion(l.content || "");
    setVideoLeccion(l.video_url || "");
    setDuracionLeccion(String(l.duration_minutes));

    setEditandoLeccion(l.id);
    setPdfActual(l.pdf_path || null);
    setPdfLeccion(null);
    setQuitarPdfLeccion(false);

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function cambiarPublicacion(l: Leccion) {
    const { error } = await supabase
      .from("lessons")
      .update({ is_published: !l.is_published })
      .eq("id", l.id);

    if (error) {
      setError(error.message);
      return;
    }

    await seleccionarModulo(moduloId);
  }

  async function borrarLeccion(l: Leccion) {
    if (!confirm(`¿Eliminar la lección "${l.title}"?`)) return;

    setGuardando(true);
    setError("");

    const { error } = await supabase
      .from("lessons")
      .delete()
      .eq("id", l.id);

    if (error) {
      setError(error.message);
      setGuardando(false);
      return;
    }

    if (l.pdf_path) {
      const { error: errorPdf } = await supabase.storage
        .from("lecciones-pdf")
        .remove([l.pdf_path]);

      if (errorPdf) {
        console.error("No se pudo eliminar el PDF:", errorPdf.message);
      }
    }

    setGuardando(false);
    setMensaje("Lección eliminada correctamente.");
    await seleccionarModulo(moduloId);
  }

  // ==========================================
  // GESTIÓN DE CUESTIONARIOS
  // ==========================================

  async function guardarCuestionario(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!cursoId || !moduloId || !tituloCuestionario.trim()) {
      setError("Introduce el título del cuestionario.");
      return;
    }

    const nota = Number(notaMinima);
    const intentos = maxIntentos.trim() === "" ? null : Number(maxIntentos);

    if (!Number.isFinite(nota) || nota < 0 || nota > 10) {
      setError("La nota mínima debe estar entre 0 y 10.");
      return;
    }

    if (
      intentos !== null &&
      (!Number.isInteger(intentos) || intentos < 1)
    ) {
      setError("El número máximo de intentos debe ser al menos 1.");
      return;
    }

    setGuardando(true);
    setError("");

    const datos = {
      course_id: cursoId,
      module_id: moduloId,
      title: tituloCuestionario.trim(),
      description: descripcionCuestionario.trim() || null,
      passing_score: nota,
      max_attempts: intentos,
    };

    const resultado = editandoCuestionario
      ? await supabase
          .from("course_quizzes")
          .update(datos)
          .eq("id", editandoCuestionario)
      : await supabase.from("course_quizzes").insert(datos);

    setGuardando(false);

    if (resultado.error) {
      setError("Error guardando cuestionario: " + resultado.error.message);
      return;
    }

    limpiarCuestionario();
    await seleccionarModulo(moduloId);
  }

  function editarCuestionario(q: Cuestionario) {
    setCuestionarioId(q.id);
    setTituloCuestionario(q.title);
    setDescripcionCuestionario(q.description || "");
    setNotaMinima(String(q.passing_score));
    setMaxIntentos(q.max_attempts === null ? "" : String(q.max_attempts));
    setEditandoCuestionario(q.id);
    setPreguntas([]);
    limpiarPregunta();
    cargarPreguntas(q.id);
  }

  // ==========================================
  // CARGAR PREGUNTAS
  // ==========================================

  async function cargarPreguntas(id: string) {
    const { data, error } = await supabase
      .from("quiz_questions")
      .select("*")
      .eq("quiz_id", id)
      .order("position", { ascending: true });

    if (error) {
      setError("Error cargando preguntas: " + error.message);
      return;
    }

    setPreguntas(
      (data || []).map((p) => ({
        ...p,
        options: Array.isArray(p.options) ? p.options : [],
      })) as Pregunta[]
    );
  }

  async function seleccionarCuestionario(id: string) {
    setCuestionarioId(id);
    limpiarPregunta();
    setPreguntas([]);

    if (!id) return;

    await cargarPreguntas(id);
  }

  async function cambiarPublicacionCuestionario(q: Cuestionario) {
    const { error } = await supabase
      .from("course_quizzes")
      .update({ is_published: !q.is_published })
      .eq("id", q.id);

    if (error) {
      setError(error.message);
      return;
    }

    await seleccionarModulo(moduloId);
  }

  // ==========================================
  // ELIMINAR CUESTIONARIO
  // ==========================================

  async function borrarCuestionario(q: Cuestionario) {
    if (
      !confirm(
        `¿Eliminar el cuestionario "${q.title}" y todas sus preguntas?`
      )
    ) {
      return;
    }

    setGuardando(true);
    setError("");

    const { count, error: errorIntentos } = await supabase
      .from("quiz_attempts")
      .select("id", { count: "exact", head: true })
      .eq("quiz_id", q.id);

    if (errorIntentos) {
      setError(errorIntentos.message);
      setGuardando(false);
      return;
    }

    if ((count || 0) > 0) {
      setError(
        "Este cuestionario ya tiene intentos de alumnos. No se puede eliminar para conservar su historial. Puedes despublicarlo."
      );
      setGuardando(false);
      return;
    }

    const { data: preguntasActuales, error: errorPreguntas } =
      await supabase
        .from("quiz_questions")
        .select("id")
        .eq("quiz_id", q.id);

    if (errorPreguntas) {
      setError(errorPreguntas.message);
      setGuardando(false);
      return;
    }

    const ids = (preguntasActuales || []).map((p) => p.id);

    if (ids.length > 0) {
      const { error: errorRespuestas } = await supabase
        .from("quiz_answer_keys")
        .delete()
        .in("question_id", ids);

      if (errorRespuestas) {
        setError(
          "Error eliminando las respuestas correctas: " +
            errorRespuestas.message
        );
        setGuardando(false);
        return;
      }

      const { error: errorBorrarPreguntas } = await supabase
        .from("quiz_questions")
        .delete()
        .eq("quiz_id", q.id);

      if (errorBorrarPreguntas) {
        setError(errorBorrarPreguntas.message);
        setGuardando(false);
        return;
      }
    }

    const { error } = await supabase
      .from("course_quizzes")
      .delete()
      .eq("id", q.id);

    setGuardando(false);

    if (error) {
      setError(error.message);
      return;
    }

    if (cuestionarioId === q.id) {
      setCuestionarioId("");
      setPreguntas([]);
      limpiarPregunta();
      limpiarCuestionario();
    }

    await seleccionarModulo(moduloId);
  }

  // ==========================================
  // CAMBIAR TIPO DE PREGUNTA
  // ==========================================

  function cambiarTipoPregunta(tipo: string) {
    setTipoPregunta(tipo);
    setRespuestaCorrecta("0");

    if (tipo === "true_false") {
      setOpcionesPregunta(["Verdadero", "Falso", "", ""]);
    } else {
      setOpcionesPregunta(["", "", "", ""]);
    }
  }

  function actualizarOpcion(indice: number, valor: string) {
    setOpcionesPregunta((actuales) =>
      actuales.map((opcion, i) => (i === indice ? valor : opcion))
    );

    setRespuestaCorrecta("0");
  }

  // ==========================================
  // GUARDAR RESPUESTA CORRECTA
  // ==========================================

  async function guardarRespuestaCorrecta(
    preguntaId: string,
    respuesta: string
  ) {
    if (!preguntaId || !respuesta) {
      return new Error(
        "Falta el identificador de la pregunta o la respuesta correcta."
      );
    }

    const { data: existente, error: errorConsulta } = await supabase
      .from("quiz_answer_keys")
      .select("question_id")
      .eq("question_id", preguntaId)
      .maybeSingle();

    if (errorConsulta) {
      console.error("Error consultando la respuesta correcta:", errorConsulta);
      return errorConsulta;
    }

    if (existente) {
      const { error } = await supabase
        .from("quiz_answer_keys")
        .update({
          correct_answer: respuesta,
        })
        .eq("question_id", preguntaId);

      if (error) {
        console.error("Error actualizando la respuesta correcta:", error);
      }

      return error;
    }

    const { error } = await supabase
      .from("quiz_answer_keys")
      .insert({
        question_id: preguntaId,
        correct_answer: respuesta,
      });

    if (error) {
      console.error("Error insertando la respuesta correcta:", error);
    }

    return error;
  }

  // ==========================================
  // GUARDAR PREGUNTA
  // ==========================================

  async function guardarPregunta(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!cuestionarioId) {
      setError("Selecciona primero un cuestionario.");
      return;
    }

    if (!textoPregunta.trim()) {
      setError("Escribe el enunciado de la pregunta.");
      return;
    }

    const opciones =
      tipoPregunta === "true_false"
        ? ["Verdadero", "Falso"]
        : opcionesPregunta.map((o) => o.trim()).filter(Boolean);

    if (opciones.length < 2) {
      setError("Añade al menos dos opciones de respuesta.");
      return;
    }

    const indiceCorrecto = Number(respuestaCorrecta);

    if (
      !Number.isInteger(indiceCorrecto) ||
      indiceCorrecto < 0 ||
      indiceCorrecto >= opciones.length
    ) {
      setError("Selecciona una respuesta correcta válida.");
      return;
    }

    const puntos = Number(puntosPregunta);

    if (!Number.isFinite(puntos) || puntos <= 0) {
      setError("Los puntos deben ser superiores a cero.");
      return;
    }

    setGuardando(true);
    setError("");
    setMensaje("");

    const datos = {
      quiz_id: cuestionarioId,
      question: textoPregunta.trim(),
      question_type: tipoPregunta,
      options: opciones,
      explanation: explicacionPregunta.trim() || null,
      points: puntos,
      position: editandoPregunta
        ? preguntas.find((p) => p.id === editandoPregunta)?.position ??
          preguntas.length + 1
        : preguntas.length + 1,
    };

    let preguntaId = editandoPregunta;

    if (editandoPregunta) {
      const { error } = await supabase
        .from("quiz_questions")
        .update(datos)
        .eq("id", editandoPregunta);

      if (error) {
        setError("Error actualizando pregunta: " + error.message);
        setGuardando(false);
        return;
      }
    } else {
      const { data, error } = await supabase
        .from("quiz_questions")
        .insert(datos)
        .select("id")
        .single();

      if (error || !data) {
        setError(
          "Error creando pregunta: " +
            (error?.message || "No se obtuvo el ID.")
        );
        setGuardando(false);
        return;
      }

      preguntaId = data.id;
    }

    if (!preguntaId) {
      setError("No se ha podido obtener el identificador de la pregunta.");
      setGuardando(false);
      return;
    }

    const errorRespuesta = await guardarRespuestaCorrecta(
      preguntaId,
      opciones[indiceCorrecto]
    );

    setGuardando(false);

    if (errorRespuesta) {
      setError(
        "La pregunta se guardó, pero hubo un problema guardando la respuesta correcta: " +
          errorRespuesta.message
      );
      return;
    }

    limpiarPregunta();
    setMensaje("Pregunta y respuesta correcta guardadas correctamente.");

    await cargarPreguntas(cuestionarioId);
  }

  // ==========================================
  // EDITAR PREGUNTA
  // ==========================================

  async function editarPregunta(p: Pregunta) {
    setError("");
    setMensaje("");

    setTextoPregunta(p.question);
    setTipoPregunta(p.question_type);
    setOpcionesPregunta([
      p.options?.[0] || "",
      p.options?.[1] || "",
      p.options?.[2] || "",
      p.options?.[3] || "",
    ]);
    setExplicacionPregunta(p.explanation || "");
    setPuntosPregunta(String(p.points));
    setEditandoPregunta(p.id);

    const { data, error } = await supabase
      .from("quiz_answer_keys")
      .select("correct_answer")
      .eq("question_id", p.id)
      .limit(1)
      .maybeSingle();

    if (error) {
      setError(
        "No se pudo recuperar la respuesta correcta: " + error.message
      );
      return;
    }

    const respuesta = data?.correct_answer;

    const respuestaTexto =
      typeof respuesta === "string"
        ? respuesta
        : respuesta == null
          ? ""
          : String(respuesta);

    const indice = p.options.findIndex(
      (opcion) => opcion === respuestaTexto
    );

    setRespuestaCorrecta(String(indice >= 0 ? indice : 0));

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // ==========================================
  // ELIMINAR PREGUNTA
  // ==========================================

  async function borrarPregunta(p: Pregunta) {
    if (!confirm("¿Eliminar esta pregunta?")) return;

    setGuardando(true);
    setError("");
    setMensaje("");

    const { error: errorRespuesta } = await supabase
      .from("quiz_answer_keys")
      .delete()
      .eq("question_id", p.id);

    if (errorRespuesta) {
      setError(
        "Error eliminando la respuesta correcta: " +
          errorRespuesta.message
      );
      setGuardando(false);
      return;
    }

    const { error } = await supabase
      .from("quiz_questions")
      .delete()
      .eq("id", p.id);

    setGuardando(false);

    if (error) {
      setError(error.message);
      return;
    }

    if (editandoPregunta === p.id) {
      limpiarPregunta();
    }

    setMensaje("Pregunta eliminada correctamente.");
    await cargarPreguntas(cuestionarioId);
  }

  // ==========================================
  // INTERFAZ
  // ==========================================

  if (cargando) {
    return <p style={{ padding: 40 }}>Comprobando acceso...</p>;
  }

  return (
    <main
      style={{
        maxWidth: 1100,
        margin: "0 auto",
        padding: 25,
        color: "#1e293b",
      }}
    >
      <button
        style={{ ...boton, background: "#64748b" }}
        onClick={() => router.push("/admin")}
      >
        ← Volver al panel
      </button>

      <h1>🎓 Gestor del Aula Virtual</h1>
      <p>Administra cursos, módulos, lecciones y cuestionarios.</p>

      {error && (
        <div
          style={{
            padding: 15,
            margin: "20px 0",
            background: "#fee2e2",
            color: "#991b1b",
            borderRadius: 8,
          }}
        >
          {error}
        </div>
      )}

      {mensaje && (
        <div
          style={{
            padding: 15,
            margin: "20px 0",
            background: "#dcfce7",
            color: "#166534",
            borderRadius: 8,
          }}
        >
          {mensaje}
        </div>
      )}

      {/* ======================================
          1. CURSOS
      ====================================== */}

      <section style={panel}>
        <h2>1. Seleccionar curso</h2>

        <select
          value={cursoId}
          onChange={(e) => seleccionarCurso(e.target.value)}
          style={campo}
        >
          <option value="">Selecciona un curso...</option>
          {cursos.map((c) => (
            <option key={c.id} value={c.id}>
              {c.title} ({c.status})
            </option>
          ))}
        </select>

        {cursos.length === 0 && (
          <p>No hay cursos en la tabla courses.</p>
        )}
      </section>

      {cursoId && (
        <>
          {/* ==================================
              GOOGLE CLASSROOM
          ================================== */}

          <section style={panel}>
            <h2>🏫 Google Classroom del curso</h2>

            <p style={{ color: "#64748b" }}>
              Introduce el enlace del aula de Google Classroom correspondiente
              a este curso.
            </p>

            <label>Enlace de Google Classroom</label>

            <input
              type="url"
              style={campo}
              value={classroomUrl}
              onChange={(e) => setClassroomUrl(e.target.value)}
              placeholder="https://classroom.google.com/..."
            />

            <div style={acciones}>
              <button
                type="button"
                style={{ ...boton, background: "#16a34a" }}
                onClick={guardarClassroom}
                disabled={guardando}
              >
                {guardando ? "Guardando..." : "Guardar Classroom"}
              </button>

              {classroomUrl && (
                <a
                  href={classroomUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    ...boton,
                    background: "#64748b",
                    textDecoration: "none",
                  }}
                >
                  Abrir Classroom
                </a>
              )}
            </div>
          </section>

          {/* ==================================
              2. MÓDULOS
          ================================== */}

          <section style={panel}>
            <h2>2. Gestionar módulos</h2>

            <form onSubmit={guardarModulo}>
              <label>Título del módulo</label>
              <input
                style={campo}
                value={tituloModulo}
                onChange={(e) => setTituloModulo(e.target.value)}
                placeholder="Ej. Módulo 1: Introducción"
                required
              />

              <label style={{ display: "block", marginTop: 15 }}>
                Descripción
              </label>

              <textarea
                style={campo}
                value={descripcionModulo}
                onChange={(e) => setDescripcionModulo(e.target.value)}
                rows={3}
              />

              <div style={acciones}>
                <button style={boton} disabled={guardando}>
                  {guardando
                    ? "Guardando..."
                    : editandoModulo
                      ? "Guardar cambios"
                      : "+ Crear módulo"}
                </button>

                {editandoModulo && (
                  <button
                    type="button"
                    style={{ ...boton, background: "#64748b" }}
                    onClick={limpiarModulo}
                  >
                    Cancelar
                  </button>
                )}
              </div>
            </form>

            <hr style={{ margin: "25px 0", borderColor: "#e2e8f0" }} />

            {modulos.map((m) => (
              <article key={m.id} style={tarjeta}>
                <h3>{m.title}</h3>
                <p>{m.description}</p>
                <small>Posición: {m.position}</small>

                <div style={acciones}>
                  <button
                    style={boton}
                    onClick={() => seleccionarModulo(m.id)}
                  >
                    Gestionar módulo
                  </button>

                  <button
                    style={{ ...boton, background: "#64748b" }}
                    onClick={() => editarModulo(m)}
                  >
                    Editar
                  </button>

                  <button
                    style={{ ...boton, background: "#dc2626" }}
                    onClick={() => borrarModulo(m)}
                    disabled={guardando}
                  >
                    Eliminar
                  </button>
                </div>
              </article>
            ))}

            {modulos.length === 0 && (
              <p>Este curso todavía no tiene módulos.</p>
            )}
          </section>

          {moduloId && (
            <>
              {/* ==================================
                  3. LECCIONES
              ================================== */}

              <section style={panel}>
                <h2>3. Gestionar lecciones</h2>

                <form onSubmit={guardarLeccion}>
                  <label>Título de la lección</label>

                  <input
                    style={campo}
                    value={tituloLeccion}
                    onChange={(e) => setTituloLeccion(e.target.value)}
                    placeholder="Ej. Bienvenida al curso"
                    required
                  />

                  <label style={{ display: "block", marginTop: 15 }}>
                    Descripción
                  </label>

                  <textarea
                    style={campo}
                    rows={2}
                    value={descripcionLeccion}
                    onChange={(e) => setDescripcionLeccion(e.target.value)}
                  />

                  <label style={{ display: "block", marginTop: 15 }}>
                    Contenido de la lección
                  </label>

                  <textarea
                    style={campo}
                    rows={7}
                    value={contenidoLeccion}
                    onChange={(e) => setContenidoLeccion(e.target.value)}
                    placeholder="Escribe aquí el contenido..."
                  />

                  <label style={{ display: "block", marginTop: 15 }}>
                    URL del vídeo
                  </label>

                  <input
                    style={campo}
                    value={videoLeccion}
                    onChange={(e) => setVideoLeccion(e.target.value)}
                    placeholder="https://..."
                  />

                  <label style={{ display: "block", marginTop: 15 }}>
                    Duración en minutos
                  </label>

                  <input
                    style={campo}
                    type="number"
                    min="0"
                    value={duracionLeccion}
                    onChange={(e) => setDuracionLeccion(e.target.value)}
                  />

                  {/* PDF DE LA LECCIÓN */}

                  <label style={{ display: "block", marginTop: 20 }}>
                    Documento PDF de la lección
                  </label>

                  <input
                    type="file"
                    accept=".pdf,application/pdf"
                    style={{
                      ...campo,
                      background: "#f8fafc",
                    }}
                    onChange={(e) => {
                      const archivo = e.target.files?.[0] || null;

                      if (!archivo) {
                        setPdfLeccion(null);
                        return;
                      }

                      if (
                        archivo.type !== "application/pdf" &&
                        !archivo.name.toLowerCase().endsWith(".pdf")
                      ) {
                        setError("Selecciona un archivo PDF válido.");
                        setPdfLeccion(null);
                        e.target.value = "";
                        return;
                      }

                      if (archivo.size > 20 * 1024 * 1024) {
                        setError("El PDF no puede superar los 20 MB.");
                        setPdfLeccion(null);
                        e.target.value = "";
                        return;
                      }

                      setError("");
                      setPdfLeccion(archivo);
                      setQuitarPdfLeccion(false);
                    }}
                  />

                  <p style={{ fontSize: 13, color: "#64748b" }}>
                    Formato permitido: PDF. Tamaño máximo: 20 MB.
                  </p>

                  {pdfLeccion && (
                    <div
                      style={{
                        marginTop: 10,
                        padding: 12,
                        background: "#eff6ff",
                        borderRadius: 8,
                      }}
                    >
                      <strong>Nuevo PDF seleccionado:</strong>
                      <p>{pdfLeccion.name}</p>

                      <button
                        type="button"
                        style={{ ...boton, background: "#64748b" }}
                        onClick={() => setPdfLeccion(null)}
                      >
                        Quitar selección
                      </button>
                    </div>
                  )}

                  {pdfActual && !quitarPdfLeccion && (
                    <div
                      style={{
                        marginTop: 10,
                        padding: 12,
                        background: "#f0fdf4",
                        borderRadius: 8,
                      }}
                    >
                      <strong>PDF actualmente adjunto</strong>

                      <p style={{ overflowWrap: "anywhere" }}>
                        {pdfActual.split("/").pop()}
                      </p>

                      <button
                        type="button"
                        style={{ ...boton, background: "#dc2626" }}
                        onClick={() => {
                          setQuitarPdfLeccion(true);
                          setPdfLeccion(null);
                        }}
                      >
                        Eliminar PDF adjunto
                      </button>
                    </div>
                  )}

                  {quitarPdfLeccion && (
                    <div
                      style={{
                        marginTop: 10,
                        padding: 12,
                        background: "#fef2f2",
                        borderRadius: 8,
                      }}
                    >
                      <p>El PDF se eliminará al guardar los cambios.</p>

                      <button
                        type="button"
                        style={{ ...boton, background: "#64748b" }}
                        onClick={() => setQuitarPdfLeccion(false)}
                      >
                        Deshacer
                      </button>
                    </div>
                  )}

                  <div style={acciones}>
                    <button style={boton} disabled={guardando}>
                      {guardando
                        ? "Guardando..."
                        : editandoLeccion
                          ? "Guardar cambios"
                          : "+ Crear lección"}
                    </button>

                    {editandoLeccion && (
                      <button
                        type="button"
                        style={{ ...boton, background: "#64748b" }}
                        onClick={limpiarLeccion}
                      >
                        Cancelar
                      </button>
                    )}
                  </div>
                </form>

                <hr style={{ margin: "25px 0", borderColor: "#e2e8f0" }} />

                {lecciones.map((l) => (
                  <article key={l.id} style={tarjeta}>
                    <h3>{l.title}</h3>
                    <p>{l.duration_minutes} minutos</p>

                    {l.pdf_path && (
                      <p style={{ color: "#2563eb" }}>
                        <strong>📄 Tiene un PDF adjunto</strong>
                      </p>
                    )}

                    <span
                      style={{
                        color: l.is_published ? "#15803d" : "#b45309",
                        fontWeight: "bold",
                      }}
                    >
                      {l.is_published ? "PUBLICADA" : "BORRADOR"}
                    </span>

                    <div style={acciones}>
                      <button
                        style={{ ...boton, background: "#64748b" }}
                        onClick={() => editarLeccion(l)}
                      >
                        Editar
                      </button>

                      <button
                        style={{ ...boton, background: "#16a34a" }}
                        onClick={() => cambiarPublicacion(l)}
                      >
                        {l.is_published ? "Ocultar" : "Publicar"}
                      </button>

                      <button
                        style={{ ...boton, background: "#dc2626" }}
                        onClick={() => borrarLeccion(l)}
                        disabled={guardando}
                      >
                        Eliminar
                      </button>
                    </div>
                  </article>
                ))}

                {lecciones.length === 0 && (
                  <p>Este módulo todavía no tiene lecciones.</p>
                )}
              </section>

              {/* ==================================
                  4. CUESTIONARIOS
              ================================== */}

              <section style={panel}>
                <h2>4. Cuestionario final del módulo</h2>

                <p style={{ color: "#64748b" }}>
                  Crea una evaluación para que el alumno pueda comprobar lo
                  aprendido al finalizar este módulo.
                </p>

                <form onSubmit={guardarCuestionario}>
                  <label>Nombre del cuestionario</label>

                  <input
                    style={campo}
                    value={tituloCuestionario}
                    onChange={(e) => setTituloCuestionario(e.target.value)}
                    placeholder="Ej. Evaluación del módulo 1"
                    required
                  />

                  <label style={{ display: "block", marginTop: 15 }}>
                    Descripción
                  </label>

                  <textarea
                    style={campo}
                    rows={3}
                    value={descripcionCuestionario}
                    onChange={(e) =>
                      setDescripcionCuestionario(e.target.value)
                    }
                    placeholder="Instrucciones para el alumno..."
                  />

                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns:
                        "repeat(auto-fit, minmax(180px, 1fr))",
                      gap: 15,
                      marginTop: 15,
                    }}
                  >
                    <div>
                      <label>Nota mínima para aprobar (0-10)</label>
                      <input
                        style={campo}
                        type="number"
                        min="0"
                        max="10"
                        step="0.1"
                        value={notaMinima}
                        onChange={(e) => setNotaMinima(e.target.value)}
                      />
                    </div>

                    <div>
                      <label>Máximo de intentos</label>
                      <input
                        style={campo}
                        type="number"
                        min="1"
                        value={maxIntentos}
                        onChange={(e) => setMaxIntentos(e.target.value)}
                        placeholder="Sin límite"
                      />
                      <small style={{ color: "#64748b" }}>
                        Déjalo vacío para permitir intentos ilimitados.
                      </small>
                    </div>
                  </div>

                  <div style={acciones}>
                    <button style={boton} disabled={guardando}>
                      {guardando
                        ? "Guardando..."
                        : editandoCuestionario
                          ? "Guardar cambios del cuestionario"
                          : "+ Crear cuestionario"}
                    </button>

                    {editandoCuestionario && (
                      <button
                        type="button"
                        style={{ ...boton, background: "#64748b" }}
                        onClick={() => {
                          limpiarCuestionario();
                          setCuestionarioId("");
                          setPreguntas([]);
                          limpiarPregunta();
                        }}
                      >
                        Cancelar edición
                      </button>
                    )}
                  </div>
                </form>

                <hr style={{ margin: "25px 0", borderColor: "#e2e8f0" }} />

                <h3>Cuestionarios de este módulo</h3>

                {cuestionarios.map((q) => (
                  <article key={q.id} style={tarjeta}>
                    <h3>{q.title}</h3>
                    <p>{q.description}</p>

                    <p>
                      Nota mínima: <strong>{q.passing_score}</strong> / 10
                    </p>

                    <p>
                      Máximo de intentos:{" "}
                      <strong>{q.max_attempts ?? "Ilimitados"}</strong>
                    </p>

                    <span
                      style={{
                        color: q.is_published ? "#15803d" : "#b45309",
                        fontWeight: "bold",
                      }}
                    >
                      {q.is_published ? "PUBLICADO" : "BORRADOR"}
                    </span>

                    <div style={acciones}>
                      <button
                        style={boton}
                        onClick={() => editarCuestionario(q)}
                      >
                        Gestionar preguntas
                      </button>

                      <button
                        style={{ ...boton, background: "#64748b" }}
                        onClick={() => cambiarPublicacionCuestionario(q)}
                      >
                        {q.is_published ? "Despublicar" : "Publicar"}
                      </button>

                      <button
                        style={{ ...boton, background: "#dc2626" }}
                        onClick={() => borrarCuestionario(q)}
                        disabled={guardando}
                      >
                        Eliminar
                      </button>
                    </div>
                  </article>
                ))}

                {cuestionarios.length === 0 && (
                  <p>
                    Este módulo todavía no tiene cuestionarios. Crea el
                    primero utilizando el formulario anterior.
                  </p>
                )}
              </section>

              {/* ==================================
                  5. PREGUNTAS
              ================================== */}

              {cuestionarioId && (
                <section style={panel}>
                  <h2>5. Preguntas del cuestionario</h2>

                  <p style={{ color: "#64748b" }}>
                    Añade las preguntas y marca la respuesta correcta. La
                    solución se guarda en una tabla independiente.
                  </p>

                  <form onSubmit={guardarPregunta}>
                    <label>Enunciado de la pregunta</label>

                    <textarea
                      style={campo}
                      rows={3}
                      value={textoPregunta}
                      onChange={(e) => setTextoPregunta(e.target.value)}
                      placeholder="Escribe aquí la pregunta..."
                      required
                    />

                    <label style={{ display: "block", marginTop: 15 }}>
                      Tipo de pregunta
                    </label>

                    <select
                      style={campo}
                      value={tipoPregunta}
                      onChange={(e) => cambiarTipoPregunta(e.target.value)}
                    >
                      <option value="multiple_choice">Opción múltiple</option>
                      <option value="true_false">Verdadero o falso</option>
                    </select>

                    <h3 style={{ marginTop: 20 }}>Opciones de respuesta</h3>

                    {tipoPregunta === "multiple_choice" ? (
                      opcionesPregunta.map((opcion, i) => (
                        <div key={i} style={{ marginTop: 12 }}>
                          <label>Opción {i + 1}</label>

                          <input
                            style={campo}
                            value={opcion}
                            onChange={(e) =>
                              actualizarOpcion(i, e.target.value)
                            }
                            placeholder={`Escribe la opción ${i + 1}`}
                          />
                        </div>
                      ))
                    ) : (
                      <div style={{ ...tarjeta, marginTop: 10 }}>
                        Verdadero
                        <br />
                        Falso
                      </div>
                    )}

                    <label style={{ display: "block", marginTop: 18 }}>
                      Marca la respuesta correcta:
                    </label>

                    <div style={{ display: "grid", gap: 10, marginTop: 10 }}>
                      {(tipoPregunta === "true_false"
                        ? ["Verdadero", "Falso"]
                        : opcionesPregunta
                            .map((o) => o.trim())
                            .filter(Boolean)
                      ).map((opcion, i) => (
                        <label
                          key={i}
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: 12,
                            padding: 14,
                            borderRadius: 9,
                            border:
                              respuestaCorrecta === String(i)
                                ? "2px solid #16a34a"
                                : "1px solid #cbd5e1",
                            background:
                              respuestaCorrecta === String(i)
                                ? "#f0fdf4"
                                : "white",
                            cursor: "pointer",
                          }}
                        >
                          <input
                            type="radio"
                            name="respuestaCorrecta"
                            value={String(i)}
                            checked={respuestaCorrecta === String(i)}
                            onChange={(e) =>
                              setRespuestaCorrecta(e.target.value)
                            }
                          />

                          <span>{opcion}</span>

                          {respuestaCorrecta === String(i) && (
                            <strong
                              style={{
                                color: "#15803d",
                                marginLeft: "auto",
                              }}
                            >
                              ✓ Correcta
                            </strong>
                          )}
                        </label>
                      ))}
                    </div>

                    <label style={{ display: "block", marginTop: 15 }}>
                      Explicación de la respuesta (opcional)
                    </label>

                    <textarea
                      style={campo}
                      rows={2}
                      value={explicacionPregunta}
                      onChange={(e) =>
                        setExplicacionPregunta(e.target.value)
                      }
                      placeholder="Explicación que podrá mostrarse al alumno..."
                    />

                    <label style={{ display: "block", marginTop: 15 }}>
                      Puntos de la pregunta
                    </label>

                    <input
                      style={campo}
                      type="number"
                      min="0.1"
                      step="0.1"
                      value={puntosPregunta}
                      onChange={(e) => setPuntosPregunta(e.target.value)}
                    />

                    <div style={acciones}>
                      <button style={boton} disabled={guardando}>
                        {guardando
                          ? "Guardando..."
                          : editandoPregunta
                            ? "Guardar cambios de pregunta"
                            : "+ Añadir pregunta"}
                      </button>

                      {editandoPregunta && (
                        <button
                          type="button"
                          style={{ ...boton, background: "#64748b" }}
                          onClick={limpiarPregunta}
                        >
                          Cancelar edición
                        </button>
                      )}
                    </div>
                  </form>

                  <hr style={{ margin: "25px 0", borderColor: "#e2e8f0" }} />

                  <h3>Preguntas añadidas ({preguntas.length})</h3>

                  {preguntas.map((p, i) => (
                    <article key={p.id} style={tarjeta}>
                      <strong>
                        Pregunta {i + 1}: {p.question}
                      </strong>

                      <p>
                        Tipo:{" "}
                        {p.question_type === "true_false"
                          ? "Verdadero o falso"
                          : "Opción múltiple"}
                      </p>

                      <ul>
                        {p.options.map((opcion, index) => (
                          <li key={index}>{opcion}</li>
                        ))}
                      </ul>

                      <p>
                        Puntuación: <strong>{p.points}</strong> puntos
                      </p>

                      {p.explanation && (
                        <p>
                          <strong>Explicación:</strong> {p.explanation}
                        </p>
                      )}

                      <div style={acciones}>
                        <button
                          style={{ ...boton, background: "#64748b" }}
                          onClick={() => editarPregunta(p)}
                        >
                          Editar
                        </button>

                        <button
                          style={{ ...boton, background: "#dc2626" }}
                          onClick={() => borrarPregunta(p)}
                          disabled={guardando}
                        >
                          Eliminar
                        </button>
                      </div>
                    </article>
                  ))}

                  {preguntas.length === 0 && (
                    <p>
                      Todavía no has añadido preguntas a este cuestionario.
                    </p>
                  )}
                </section>
              )}
            </>
          )}
        </>
      )}
    </main>
  );
}
