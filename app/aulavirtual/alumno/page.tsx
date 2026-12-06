

"use client";

import { useEffect, useState, useRef } from "react";
import { supabase } from "@/lib/supabase";

// ==========================================
// TIPOS
// ==========================================

type CursoComprado = {
  id: string;
  user_id: string;
  curso: string;
  modalidad: string | null;
  classroom_url: string | null;
  fecha_compra?: string | null;
  fecha_inicio: string | null;
  fecha_expiracion: string | null;
  estado?: string | null;
};

type Reserva = {
  id: string;
  servicio: string;
  profesional: string;
  fecha: string;
  hora: string;
  estado: string;
  estado_pago: string;
  enlace_meet: string | null;
};

type Leccion = {
  id: string;
  module_id: string;
  title: string;
  description: string | null;
  content: string | null;
  video_url: string | null;
  duration_minutes: number;
  is_published: boolean;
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

type Modulo = {
  id: string;
  course_id: string;
  title: string;
  description: string | null;
  position: number;
  lessons: Leccion[];
  quizzes: Cuestionario[];
};

type Curso = {
  id: string;
  title: string;
  slug: string;
  description: string | null;
  image_url: string | null;
  objectives: string | null;
  duration_hours: number | null;
  classroom_url: string | null;
  status: string;
  category: string | null;
  compra: CursoComprado | null;
  modules: Modulo[];
  quizzes: Cuestionario[];
};

type Matricula = {
  id: string;
  course_id: string | null;
  purchase_id: string | null;
  enrollment_type: string;
};

type ProgresoLeccion = {
  id: string;
  enrollment_id: string;
  lesson_id: string;
  status: string;
  progress_percent: number;
  started_at: string | null;
  completed_at: string | null;
};

type EstadoActividad = "active" | "paused" | "completed";

type SesionActividad = {
  id: string;
  user_id: string;
  enrollment_id: string | null;
  course_id: string | null;
  lesson_id: string | null;
  started_at: string;
  last_seen_at: string;
  ended_at: string | null;
  active_seconds: number;
  status: EstadoActividad;
};

// ==========================================
// UTILIDADES
// ==========================================

function normalizarNombreCurso(
  nombre: string | null | undefined
) {
  return (nombre || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "");
}

function formatearTiempo(segundos: number) {
  const horas = Math.floor(segundos / 3600);
  const minutos = Math.floor((segundos % 3600) / 60);
  const segundosRestantes = segundos % 60;

  return [
    String(horas).padStart(2, "0"),
    String(minutos).padStart(2, "0"),
    String(segundosRestantes).padStart(2, "0"),
  ].join(":");
}

// ==========================================
// COMPONENTE
// ==========================================

export default function Alumno() {
  const [nombre, setNombre] = useState("");
  const [classroom, setClassroom] = useState("");

  const [reservas, setReservas] = useState<Reserva[]>([]);
  const [cursosOnline, setCursosOnline] = useState<Curso[]>([]);

  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");
  const [esAdmin, setEsAdmin] = useState(false);

  const [leccionActiva, setLeccionActiva] =
    useState<Leccion | null>(null);

  const [enrollmentPorCurso, setEnrollmentPorCurso] =
    useState<Record<string, string>>({});

  const [progresoLecciones, setProgresoLecciones] =
    useState<ProgresoLeccion[]>([]);

  const [enrollmentLeccionActiva, setEnrollmentLeccionActiva] =
    useState<string | null>(null);

  const [registrandoProgreso, setRegistrandoProgreso] =
    useState(false);

  const [errorProgreso, setErrorProgreso] = useState("");

  // SEGUIMIENTO

  const [tiempoLeccion, setTiempoLeccion] = useState(0);
  const [sesionEnCurso, setSesionEnCurso] = useState(false);

  const [estadoActividad, setEstadoActividad] = useState<
    "activa" | "pausada" | "finalizada"
  >("finalizada");

  // REFERENCIAS

  const userIdRef = useRef<string | null>(null);

  const sesionActividadRef = useRef<string | null>(null);
  const sesionCursoRef = useRef<string | null>(null);

  const ultimaInteraccionRef = useRef(Date.now());
  const ultimaActualizacionRef = useRef(Date.now());

  const actividadActivaRef = useRef(false);
  const guardandoSesionRef = useRef(false);

  const tiempoAcumuladoRef = useRef(0);

  const intervaloRef =
    useRef<ReturnType<typeof setInterval> | null>(null);

  // Promesa para evitar escrituras simultáneas del cronómetro.
  const operacionSesionRef = useRef<Promise<void> | null>(null);

  // Evita reanudaciones y pausas simultáneas.
  const cambiandoEstadoRef = useRef(false);

  // Evita operaciones después de desmontar el componente.
  const montadoRef = useRef(true);

  // ==========================================
  // CARGAR AULA
  // ==========================================

  useEffect(() => {
    montadoRef.current = true;

    void cargarAula();

    return () => {
      montadoRef.current = false;

      if (intervaloRef.current) {
        clearInterval(intervaloRef.current);
      }
    };
  }, []);

  // ==========================================
  // SEGUIMIENTO AUTOMÁTICO
  // ==========================================

  useEffect(() => {
    function registrarInteraccion() {
      ultimaInteraccionRef.current = Date.now();

      if (
        sesionActividadRef.current &&
        !document.hidden &&
        !actividadActivaRef.current
      ) {
        void reanudarSesionActividad();
      }
    }

    async function controlarVisibilidad() {
      if (document.hidden) {
        await pausarSesionActividad();
      } else {
        ultimaInteraccionRef.current = Date.now();
        await reanudarSesionActividad();
      }
    }

    const eventos = [
      "mousemove",
      "mousedown",
      "keydown",
      "touchstart",
      "scroll",
      "click",
    ];

    eventos.forEach((evento) => {
      document.addEventListener(
        evento,
        registrarInteraccion
      );
    });

    document.addEventListener(
      "visibilitychange",
      controlarVisibilidad
    );

    intervaloRef.current = setInterval(() => {
      void actualizarActividad();
    }, 15000);

    return () => {
      eventos.forEach((evento) => {
        document.removeEventListener(
          evento,
          registrarInteraccion
        );
      });

      document.removeEventListener(
        "visibilitychange",
        controlarVisibilidad
      );

      if (intervaloRef.current) {
        clearInterval(intervaloRef.current);
      }
    };
  }, []);

  // ==========================================
  // CARGAR DATOS DEL AULA
  // ==========================================

  async function cargarAula() {
    setCargando(true);
    setError("");

    try {
      const {
        data: { user },
        error: authError,
      } = await supabase.auth.getUser();

      if (authError || !user) {
        throw new Error(
          "Debes iniciar sesión para acceder al aula."
        );
      }

      userIdRef.current = user.id;

      // 1. PERFIL

      const { data: perfil, error: perfilError } =
        await supabase
          .from("profiles")
          .select("nombre, role, classroom_url")
          .eq("id", user.id)
          .maybeSingle();

      if (perfilError) throw perfilError;

      if (!perfil) {
        throw new Error(
          "No encontramos tu perfil de usuario."
        );
      }

      const admin = perfil.role === "admin";

      setEsAdmin(admin);
      setNombre(
        perfil.nombre || user.email || "Alumno"
      );
      setClassroom(perfil.classroom_url || "");

      // 2. COMPRAS

      let comprasData: CursoComprado[] = [];

      if (!admin) {
        const { data, error: comprasError } =
          await supabase
            .from("cursos_comprados")
            .select(`
              id,
              user_id,
              curso,
              modalidad,
              classroom_url,
              fecha_compra,
              fecha_inicio,
              fecha_expiracion,
              estado
            `)
            .eq("user_id", user.id);

        if (comprasError) throw comprasError;

        comprasData = (data || []) as CursoComprado[];

        comprasData.sort((a, b) => {
          return (
            new Date(
              b.fecha_compra || b.fecha_inicio || 0
            ).getTime() -
            new Date(
              a.fecha_compra || a.fecha_inicio || 0
            ).getTime()
          );
        });
      }

      // 3. RESERVAS

      if (user.email) {
        const { data, error: reservasError } =
          await supabase
            .from("reservas")
            .select(`
              id,
              servicio,
              profesional,
              fecha,
              hora,
              estado,
              estado_pago,
              enlace_meet
            `)
            .eq("email", user.email)
            .order("fecha", { ascending: true });

        if (reservasError) {
          console.error(
            "Error cargando reservas:",
            reservasError
          );
        } else {
          setReservas(data || []);
        }
      } else {
        setReservas([]);
      }

      // 4. MATRÍCULAS ACTIVAS

      let matriculasData: Matricula[] = [];

      if (!admin) {
        const { data, error: matriculasError } =
          await supabase
            .from("enrollments")
            .select(`
              id,
              course_id,
              purchase_id,
              enrollment_type
            `)
            .eq("user_id", user.id)
            .eq("status", "active")
            .order("created_at", { ascending: false });

        if (matriculasError) throw matriculasError;

        matriculasData = (data || []) as Matricula[];
      }

      // 5. CURSOS

      const { data: cursosEncontrados, error: cursosError } =
        await supabase
          .from("courses")
          .select(`
            id,
            title,
            slug,
            description,
            image_url,
            objectives,
            duration_hours,
            status,
            classroom_url,
            category
          `)
          .order("created_at", { ascending: false });

      if (cursosError) throw cursosError;

      const todosLosCursos = cursosEncontrados || [];

      const idsCursosMatriculados = new Set(
        matriculasData
          .map((m) => m.course_id)
          .filter(
            (id): id is string =>
              typeof id === "string" &&
              id.trim().length > 0
          )
      );

      // 6. RELACIONAR COMPRAS Y MATRÍCULAS

      const compraPorId = new Map<string, CursoComprado>(
        comprasData.map((compra) => [
          compra.id,
          compra,
        ])
      );

      const cursoPorNombre = new Map<string, any>();

      todosLosCursos.forEach((curso) => {
        const nombreNormalizado =
          normalizarNombreCurso(curso.title);

        if (
          nombreNormalizado &&
          !cursoPorNombre.has(nombreNormalizado)
        ) {
          cursoPorNombre.set(
            nombreNormalizado,
            curso
          );
        }
      });

      const compraPorCurso: Record<
        string,
        CursoComprado
      > = {};

      const enrollmentPorCursoNuevo: Record<
        string,
        string
      > = {};

      matriculasData.forEach((matricula) => {
        const compra = matricula.purchase_id
          ? compraPorId.get(matricula.purchase_id) || null
          : null;

        let cursoId =
          matricula.course_id &&
          matricula.course_id.trim()
            ? matricula.course_id
            : null;

        if (!cursoId && compra) {
          const cursoRelacionado = cursoPorNombre.get(
            normalizarNombreCurso(compra.curso)
          );

          cursoId = cursoRelacionado?.id || null;
        }

        if (cursoId) {
          if (!enrollmentPorCursoNuevo[cursoId]) {
            enrollmentPorCursoNuevo[cursoId] =
              matricula.id;
          }

          if (compra && !compraPorCurso[cursoId]) {
            compraPorCurso[cursoId] = compra;
          }
        }
      });

      comprasData.forEach((compra) => {
        const cursoRelacionado = cursoPorNombre.get(
          normalizarNombreCurso(compra.curso)
        );

        if (!cursoRelacionado?.id) return;

        if (!compraPorCurso[cursoRelacionado.id]) {
          compraPorCurso[cursoRelacionado.id] = compra;
        }

        const matriculaRelacionada =
          matriculasData.find(
            (m) => m.purchase_id === compra.id
          );

        if (
          matriculaRelacionada &&
          !enrollmentPorCursoNuevo[
            cursoRelacionado.id
          ]
        ) {
          enrollmentPorCursoNuevo[
            cursoRelacionado.id
          ] = matriculaRelacionada.id;
        }
      });

      // 7. CURSOS VISIBLES

      let cursosVisibles: any[];

      if (admin) {
        cursosVisibles = todosLosCursos;
      } else {
        cursosVisibles = todosLosCursos.filter(
          (curso) => {
            const tieneMatricula =
              idsCursosMatriculados.has(curso.id);

            const tieneCompra = Boolean(
              compraPorCurso[curso.id]
            );

            return tieneMatricula || tieneCompra;
          }
        );
      }

      // 8. PROGRESO DE LECCIONES

      let progresoData: ProgresoLeccion[] = [];

      const idsMatriculas = [
        ...new Set(
          matriculasData
            .map((m) => m.id)
            .filter(Boolean)
        ),
      ];

      if (!admin && idsMatriculas.length > 0) {
        const { data, error: progresoError } =
          await supabase
            .from("lesson_progress")
            .select(`
              id,
              enrollment_id,
              lesson_id,
              status,
              progress_percent,
              started_at,
              completed_at
            `)
            .in("enrollment_id", idsMatriculas);

        if (progresoError) throw progresoError;

        progresoData =
          (data || []) as ProgresoLeccion[];
      }

      setProgresoLecciones(progresoData);

      // 9. MÓDULOS

      const idsCursosValidos = [
        ...new Set(
          cursosVisibles
            .map((curso) => curso.id)
            .filter(
              (id): id is string =>
                typeof id === "string" &&
                id.trim().length > 0
            )
        ),
      ];

      let modulosData: any[] = [];

      if (idsCursosValidos.length > 0) {
        const { data, error: modulosError } =
          await supabase
            .from("course_modules")
            .select("*")
            .in("course_id", idsCursosValidos)
            .order("position", { ascending: true });

        if (modulosError) throw modulosError;

        modulosData = data || [];
      }

      // 10. LECCIONES

      let leccionesData: Leccion[] = [];

      const idsModulos = [
        ...new Set(
          modulosData
            .map((m) => m.id)
            .filter(
              (id): id is string =>
                typeof id === "string" &&
                id.trim().length > 0
            )
        ),
      ];

      if (idsModulos.length > 0) {
        const { data, error: leccionesError } =
          await supabase
            .from("lessons")
            .select("*")
            .in("module_id", idsModulos)
            .order("position", { ascending: true });

        if (leccionesError) throw leccionesError;

        leccionesData =
          (data || []) as Leccion[];
      }

      // 11. CONSTRUIR CURSOS

      const resultado: Curso[] = cursosVisibles.map(
        (curso) => {
          const modulos: Modulo[] = modulosData
            .filter(
              (m) => m.course_id === curso.id
            )
            .map((modulo) => ({
              ...modulo,
              lessons: leccionesData.filter(
                (l) => l.module_id === modulo.id
              ),
              quizzes: [],
            }));

          return {
            ...curso,
            category: curso.category || null,
            classroom_url:
              curso.classroom_url || null,
            compra: compraPorCurso[curso.id] || null,
            modules: modulos,
            quizzes: [],
          };
        }
      );

      // 12. COMPRAS SIN COINCIDENCIA

      if (!admin) {
        const comprasSinCurso = comprasData.filter(
          (compra) => {
            const nombreNormalizado =
              normalizarNombreCurso(compra.curso);

            return !resultado.some(
              (curso) =>
                normalizarNombreCurso(curso.title) ===
                nombreNormalizado
            );
          }
        );

        comprasSinCurso.forEach((compra) => {
          const matricula = matriculasData.find(
            (m) => m.purchase_id === compra.id
          );

          const idTemporal =
            `compra-${compra.id}`;

          resultado.push({
            id: idTemporal,
            title: compra.curso,
            slug: idTemporal,
            description: null,
            image_url: null,
            objectives: null,
            duration_hours: null,
            classroom_url:
              compra.classroom_url || null,
            status: "purchased",
            category: null,
            compra,
            modules: [],
            quizzes: [],
          });

          if (matricula) {
            enrollmentPorCursoNuevo[idTemporal] =
              matricula.id;
          }
        });
      }

      if (!montadoRef.current) return;

      setEnrollmentPorCurso(enrollmentPorCursoNuevo);
      setCursosOnline(resultado);

    } catch (e: unknown) {
      console.error("Error cargando aula:", e);

      if (montadoRef.current) {
        setError(
          e instanceof Error
            ? e.message
            : "No se pudo cargar el aula."
        );
      }
    } finally {
      if (montadoRef.current) {
        setCargando(false);
      }
    }
  }

  // ==========================================
  // FUNCIONES AUXILIARES
  // ==========================================

  function cursoActivo(
    compra: CursoComprado | null
  ) {
    if (!compra) return true;

    if (
      compra.estado &&
      compra.estado !== "active"
    ) {
      return false;
    }

    if (compra.modalidad === "premium") {
      return true;
    }

    if (!compra.modalidad) return true;

    if (compra.modalidad === "estandar") {
      if (!compra.fecha_expiracion) return false;

      return (
        new Date(compra.fecha_expiracion) >
        new Date()
      );
    }

    return true;
  }

  function obtenerClassroom(curso: Curso) {
    return (
      curso.compra?.classroom_url ||
      curso.classroom_url ||
      ""
    );
  }

  function normalizarUrl(url: string) {
    if (!url) return "";

    return /^https?:\/\//i.test(url)
      ? url
      : `https://${url}`;
  }

  function formatearFecha(
    fecha: string | null
  ) {
    if (!fecha) return "";

    return new Date(fecha).toLocaleDateString(
      "es-ES",
      {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
      }
    );
  }

  // ==========================================
  // PROGRESO DEL CURSO
  // ==========================================

  function calcularProgresoCurso(
    curso: Curso
  ) {
    const enrollmentId =
      enrollmentPorCurso[curso.id];

    const leccionesPublicadas =
      curso.modules.flatMap((modulo) =>
        modulo.lessons.filter(
          (leccion) => leccion.is_published
        )
      );

    const total = leccionesPublicadas.length;

    if (!total || !enrollmentId) {
      return {
        total,
        completadas: 0,
        porcentaje: 0,
      };
    }

    const completadas =
      leccionesPublicadas.filter((leccion) =>
        progresoLecciones.some(
          (p) =>
            p.enrollment_id === enrollmentId &&
            p.lesson_id === leccion.id &&
            (
              p.status === "completed" ||
              p.progress_percent >= 100
            )
        )
      ).length;

    return {
      total,
      completadas,
      porcentaje: Math.round(
        (completadas / total) * 100
      ),
    };
  }

  // ==========================================
  // REGISTRAR INICIO DE LECCIÓN
  // ==========================================

  async function registrarInicioLeccion(
    enrollmentId: string,
    lessonId: string
  ) {
    const existente = progresoLecciones.find(
      (p) =>
        p.enrollment_id === enrollmentId &&
        p.lesson_id === lessonId
    );

    const ahora = new Date().toISOString();

    if (existente) {
      if (
        existente.status === "completed" ||
        existente.progress_percent >= 100
      ) {
        return;
      }

      const { data, error } = await supabase
        .from("lesson_progress")
        .update({
          status: "in_progress",
          progress_percent: Math.max(
            existente.progress_percent || 0,
            1
          ),
          started_at:
            existente.started_at || ahora,
          updated_at: ahora,
        })
        .eq("id", existente.id)
        .select(`
          id,
          enrollment_id,
          lesson_id,
          status,
          progress_percent,
          started_at,
          completed_at
        `)
        .single();

      if (error) throw error;

      setProgresoLecciones((actual) =>
        actual.map((p) =>
          p.id === existente.id ? data : p
        )
      );

      return;
    }

    const { data, error } = await supabase
      .from("lesson_progress")
      .insert({
        enrollment_id: enrollmentId,
        lesson_id: lessonId,
        status: "in_progress",
        progress_percent: 1,
        started_at: ahora,
      })
      .select(`
        id,
        enrollment_id,
        lesson_id,
        status,
        progress_percent,
        started_at,
        completed_at
      `)
      .single();

    if (error) throw error;

    setProgresoLecciones((actual) => [
      ...actual,
      data as ProgresoLeccion,
    ]);
  }

  // ==========================================
  // GUARDAR SEGUNDOS PENDIENTES
  // ==========================================

  async function guardarTiempoPendiente() {
    // Si hay otra escritura en curso, esperamos.
    if (operacionSesionRef.current) {
      await operacionSesionRef.current;
    }

    if (
      !sesionActividadRef.current ||
      !sesionCursoRef.current ||
      guardandoSesionRef.current
    ) {
      return;
    }

    const segundos = Math.floor(
      (Date.now() -
        ultimaActualizacionRef.current) /
        1000
    );

    if (segundos <= 0) return;

    const idLeccion = sesionActividadRef.current;
    const idCurso = sesionCursoRef.current;

    const operacion = async () => {
      const fecha = new Date().toISOString();

      // LECCIÓN

      const { data: leccion, error: errorLeccion } =
        await supabase
          .from("lesson_activity_sessions")
          .select("active_seconds")
          .eq("id", idLeccion)
          .single();

      if (errorLeccion) throw errorLeccion;

      const { error: actualizarLeccion } =
        await supabase
          .from("lesson_activity_sessions")
          .update({
            active_seconds:
              (leccion.active_seconds || 0) +
              segundos,
            last_seen_at: fecha,
          })
          .eq("id", idLeccion);

      if (actualizarLeccion) {
        throw actualizarLeccion;
      }

      // CURSO

      const { data: curso, error: errorCurso } =
        await supabase
          .from("course_sessions")
          .select("duration_seconds")
          .eq("id", idCurso)
          .single();

      if (errorCurso) throw errorCurso;

      const { error: actualizarCurso } =
        await supabase
          .from("course_sessions")
          .update({
            duration_seconds:
              (curso.duration_seconds || 0) +
              segundos,
            last_activity_at: fecha,
          })
          .eq("id", idCurso);

      if (actualizarCurso) {
        throw actualizarCurso;
      }

      tiempoAcumuladoRef.current += segundos;

      ultimaActualizacionRef.current +=
        segundos * 1000;

      if (montadoRef.current) {
        setTiempoLeccion(
          tiempoAcumuladoRef.current
        );
      }
    };

    const promesa = operacion();

    operacionSesionRef.current = promesa;
    guardandoSesionRef.current = true;

    try {
      await promesa;
    } catch (error) {
      console.error(
        "Error guardando tiempo pendiente:",
        error
      );
    } finally {
      if (operacionSesionRef.current === promesa) {
        operacionSesionRef.current = null;
      }

      guardandoSesionRef.current = false;
    }
  }

  // ==========================================
  // INICIAR SESIÓN DE ACTIVIDAD
  // ==========================================

  async function iniciarSesionActividad(
    enrollmentId: string,
    courseId: string,
    lessonId: string
  ) {
    const userId = userIdRef.current;

    if (!userId || esAdmin) return;

    await finalizarSesionActividad();

    const ahora = new Date().toISOString();

    try {
      // SESIÓN DE LECCIÓN

      const {
        data: sesionLeccion,
        error: errorLeccion,
      } = await supabase
        .from("lesson_activity_sessions")
        .insert({
          user_id: userId,
          enrollment_id: enrollmentId,
          course_id: courseId,
          lesson_id: lessonId,
          started_at: ahora,
          last_seen_at: ahora,
          active_seconds: 0,
          status: "active",
        })
        .select("id")
        .single();

      if (errorLeccion) throw errorLeccion;

      sesionActividadRef.current =
        sesionLeccion.id;

      // SESIÓN DE CURSO

      const {
        data: sesionCurso,
        error: errorCurso,
      } = await supabase
        .from("course_sessions")
        .insert({
          enrollment_id: enrollmentId,
          user_id: userId,
          course_id: courseId,
          started_at: ahora,
          last_activity_at: ahora,
          duration_seconds: 0,
          status: "active",
        })
        .select("id")
        .single();

      if (errorCurso) {
        await supabase
          .from("lesson_activity_sessions")
          .update({
            status: "completed",
            ended_at: ahora,
            last_seen_at: ahora,
          })
          .eq("id", sesionLeccion.id);

        sesionActividadRef.current = null;

        throw errorCurso;
      }

      sesionCursoRef.current = sesionCurso.id;

      tiempoAcumuladoRef.current = 0;

      ultimaInteraccionRef.current = Date.now();
      ultimaActualizacionRef.current = Date.now();

      actividadActivaRef.current = true;

      setTiempoLeccion(0);
      setSesionEnCurso(true);
      setEstadoActividad("activa");

      if (document.hidden) {
        await pausarSesionActividad();
      }

    } catch (error: unknown) {
      console.error(
        "ERROR AL INICIAR SEGUIMIENTO:",
        error
      );

      setErrorProgreso(
        error instanceof Error
          ? error.message
          : "No se pudo iniciar el seguimiento de la actividad."
      );
    }
  }

  // ==========================================
  // ACTUALIZAR TIEMPO DE ACTIVIDAD
  // ==========================================

  async function actualizarActividad() {
    if (
      !sesionActividadRef.current ||
      !sesionCursoRef.current ||
      !actividadActivaRef.current ||
      guardandoSesionRef.current
    ) {
      return;
    }

    if (document.hidden) {
      await pausarSesionActividad();
      return;
    }

    const ahora = Date.now();

    // INACTIVIDAD DE 60 SEGUNDOS

    if (
      ahora - ultimaInteraccionRef.current >=
      60000
    ) {
      await pausarSesionActividad();
      return;
    }

    await guardarTiempoPendiente();
  }

  // ==========================================
  // ACTUALIZACIÓN FORZADA
  // ==========================================

  async function actualizarActividadForzado() {
    await guardarTiempoPendiente();
  }

  // ==========================================
  // PAUSAR SESIÓN
  // ==========================================

  async function pausarSesionActividad() {
    if (
      !sesionActividadRef.current ||
      !sesionCursoRef.current ||
      !actividadActivaRef.current ||
      cambiandoEstadoRef.current
    ) {
      return;
    }

    cambiandoEstadoRef.current = true;

    // Evitamos que el intervalo siga contando.
    actividadActivaRef.current = false;

    try {
      // Guardamos los segundos antes de pausar.
      await actualizarActividadForzado();

      const ahora = new Date().toISOString();

      const idLeccion =
        sesionActividadRef.current;

      const idCurso = sesionCursoRef.current;

      const { error: errorLeccion } =
        await supabase
          .from("lesson_activity_sessions")
          .update({
            status: "paused",
            last_seen_at: ahora,
          })
          .eq("id", idLeccion);

      if (errorLeccion) throw errorLeccion;

      const { error: errorCurso } =
        await supabase
          .from("course_sessions")
          .update({
            status: "interrupted",
            last_activity_at: ahora,
          })
          .eq("id", idCurso);

      if (errorCurso) throw errorCurso;

      if (montadoRef.current) {
        setEstadoActividad("pausada");
      }

    } catch (error) {
      console.error(
        "Error pausando sesión:",
        error
      );

      // Si falla la pausa, no continuamos contando
      // hasta que se pueda reanudar correctamente.

    } finally {
      cambiandoEstadoRef.current = false;
    }
  }

  // ==========================================
  // REANUDAR SESIÓN
  // ==========================================

  async function reanudarSesionActividad() {
    if (
      !sesionActividadRef.current ||
      !sesionCursoRef.current ||
      document.hidden ||
      actividadActivaRef.current ||
      cambiandoEstadoRef.current
    ) {
      return;
    }

    cambiandoEstadoRef.current = true;

    const idLeccion = sesionActividadRef.current;
    const idCurso = sesionCursoRef.current;

    const ahora = new Date().toISOString();

    try {
      const { error: errorLeccion } =
        await supabase
          .from("lesson_activity_sessions")
          .update({
            status: "active",
            last_seen_at: ahora,
          })
          .eq("id", idLeccion);

      if (errorLeccion) throw errorLeccion;

      const { error: errorCurso } =
        await supabase
          .from("course_sessions")
          .update({
            status: "active",
            last_activity_at: ahora,
          })
          .eq("id", idCurso);

      if (errorCurso) throw errorCurso;

      ultimaInteraccionRef.current = Date.now();
      ultimaActualizacionRef.current = Date.now();

      actividadActivaRef.current = true;

      if (montadoRef.current) {
        setEstadoActividad("activa");
      }

    } catch (error) {
      console.error(
        "Error reanudando sesión:",
        error
      );
    } finally {
      cambiandoEstadoRef.current = false;
    }
  }

  // ==========================================
  // FINALIZAR SESIÓN
  // ==========================================

  async function finalizarSesionActividad() {
    if (cambiandoEstadoRef.current) {
      // Esperamos a que termine una pausa o reanudación.
      while (cambiandoEstadoRef.current) {
        await new Promise<void>((resolve) =>
          setTimeout(resolve, 50)
        );
      }
    }

    const idLeccion = sesionActividadRef.current;
    const idCurso = sesionCursoRef.current;

    if (!idLeccion && !idCurso) return;

    cambiandoEstadoRef.current = true;

    actividadActivaRef.current = false;

    try {
      // Guardar primero los segundos pendientes.
      await actualizarActividadForzado();

      const ahora = new Date().toISOString();

      if (idLeccion) {
        const { error } = await supabase
          .from("lesson_activity_sessions")
          .update({
            status: "completed",
            ended_at: ahora,
            last_seen_at: ahora,
          })
          .eq("id", idLeccion);

        if (error) throw error;
      }

      if (idCurso) {
        const { error } = await supabase
          .from("course_sessions")
          .update({
            status: "completed",
            ended_at: ahora,
            last_activity_at: ahora,
          })
          .eq("id", idCurso);

        if (error) throw error;
      }

      sesionActividadRef.current = null;
      sesionCursoRef.current = null;

      tiempoAcumuladoRef.current = 0;

      if (montadoRef.current) {
        setEstadoActividad("finalizada");
        setSesionEnCurso(false);
      }

    } catch (error) {
      console.error(
        "Error finalizando sesión:",
        error
      );

      if (montadoRef.current) {
        setErrorProgreso(
          "No se pudo finalizar correctamente la sesión. Inténtalo de nuevo."
        );
      }

    } finally {
      cambiandoEstadoRef.current = false;
    }
  }

  // ==========================================
  // ABRIR LECCIÓN
  // ==========================================

  async function abrirLeccion(
    leccion: Leccion,
    cursoId: string
  ) {
    setLeccionActiva(leccion);
    setErrorProgreso("");

    const enrollmentId =
      enrollmentPorCurso[cursoId];

    setEnrollmentLeccionActiva(
      enrollmentId || null
    );

    setTiempoLeccion(0);
    setEstadoActividad("finalizada");

    if (esAdmin || !enrollmentId) return;

    try {
      await registrarInicioLeccion(
        enrollmentId,
        leccion.id
      );

      await iniciarSesionActividad(
        enrollmentId,
        cursoId,
        leccion.id
      );

    } catch (error: unknown) {
      console.error(error);

      setErrorProgreso(
        error instanceof Error
          ? error.message
          : "No se pudo registrar el inicio de la lección."
      );
    }
  }

  // ==========================================
  // COMPLETAR LECCIÓN
  // ==========================================

  async function completarLeccion() {
    if (
      !leccionActiva ||
      !enrollmentLeccionActiva ||
      registrandoProgreso
    ) {
      return;
    }

    setRegistrandoProgreso(true);
    setErrorProgreso("");

    try {
      const enrollmentId =
        enrollmentLeccionActiva;

      const lessonId = leccionActiva.id;

      const existente = progresoLecciones.find(
        (p) =>
          p.enrollment_id === enrollmentId &&
          p.lesson_id === lessonId
      );

      const ahora = new Date().toISOString();

      if (existente) {
        const { data, error } = await supabase
          .from("lesson_progress")
          .update({
            status: "completed",
            progress_percent: 100,
            completed_at: ahora,
            started_at:
              existente.started_at || ahora,
            updated_at: ahora,
          })
          .eq("id", existente.id)
          .select(`
            id,
            enrollment_id,
            lesson_id,
            status,
            progress_percent,
            started_at,
            completed_at
          `)
          .single();

        if (error) throw error;

        setProgresoLecciones((actual) =>
          actual.map((p) =>
            p.id === existente.id ? data : p
          )
        );

      } else {
        const { data, error } = await supabase
          .from("lesson_progress")
          .insert({
            enrollment_id: enrollmentId,
            lesson_id: lessonId,
            status: "completed",
            progress_percent: 100,
            started_at: ahora,
            completed_at: ahora,
          })
          .select(`
            id,
            enrollment_id,
            lesson_id,
            status,
            progress_percent,
            started_at,
            completed_at
          `)
          .single();

        if (error) throw error;

        setProgresoLecciones((actual) => [
          ...actual,
          data as ProgresoLeccion,
        ]);
      }

    } catch (error: unknown) {
      console.error(error);

      setErrorProgreso(
        error instanceof Error
          ? error.message
          : "No se pudo guardar el progreso."
      );

    } finally {
      setRegistrandoProgreso(false);
    }
  }

  // ==========================================
  // ESTADO DE LECCIÓN ACTIVA
  // ==========================================

  const progresoLeccionActiva =
    leccionActiva && enrollmentLeccionActiva
      ? progresoLecciones.find(
          (p) =>
            p.enrollment_id ===
              enrollmentLeccionActiva &&
            p.lesson_id === leccionActiva.id
        )
      : undefined;

  const leccionEstaCompletada =
    progresoLeccionActiva?.status ===
      "completed" ||
    (progresoLeccionActiva?.progress_percent ||
      0) >= 100;

  // ==========================================
  // ESTILOS
  // ==========================================

  const seccion: React.CSSProperties = {
    marginTop: 35,
    padding: 25,
    border: "1px solid #e2e8f0",
    borderRadius: 14,
    background: "white",
  };

  const boton: React.CSSProperties = {
    padding: "11px 18px",
    border: 0,
    borderRadius: 8,
    background: "#2563eb",
    color: "white",
    cursor: "pointer",
    fontWeight: 600,
    textDecoration: "none",
    display: "inline-block",
  };

  // ==========================================
  // INTERFAZ
  // ==========================================

  return (
    <main
      style={{
        maxWidth: 1100,
        margin: "0 auto",
        padding: "35px 20px",
        color: "#1e293b",
      }}
    >
      <header
        style={{
          marginBottom: 30,
          padding: 30,
          borderRadius: 16,
          background: "#eff6ff",
        }}
      >
        <h1>🎓 Aula Virtual Mente Abierta</h1>

        <p>Bienvenido/a, {nombre}</p>

        <p>
          Aquí encontrarás tus reservas, cursos y
          contenidos formativos.
        </p>
      </header>

      {cargando && (
        <p>Cargando tu aula virtual...</p>
      )}

      {error && (
        <div
          style={{
            padding: 18,
            background: "#fee2e2",
            color: "#991b1b",
            borderRadius: 10,
          }}
        >
          {error}
        </div>
      )}

      {!cargando && !error && (
        <>
          {/* MIS RESERVAS */}

          <section style={seccion}>
            <h2>📅 Mis reservas y clases particulares</h2>

            {reservas.length === 0 ? (
              <p>
                No tienes clases reservadas actualmente.
              </p>
            ) : (
              reservas.map((r) => (
                <div
                  key={r.id}
                  style={{
                    padding: 18,
                    marginTop: 15,
                    border: "1px solid #e2e8f0",
                    borderRadius: 10,
                    background: "#f8fafc",
                  }}
                >
                  <h3>{r.servicio}</h3>

                  <p>
                    <strong>Profesor:</strong>{" "}
                    {r.profesional}
                  </p>

                  <p>
                    <strong>Fecha:</strong>{" "}
                    {formatearFecha(r.fecha)}
                  </p>

                  <p>
                    <strong>Hora:</strong> {r.hora}
                  </p>

                  <p>
                    <strong>Estado:</strong> {r.estado}
                  </p>

                  <p>
                    <strong>Pago:</strong>{" "}
                    {r.estado_pago}
                  </p>

                  {r.estado_pago === "Pagado" &&
                  r.enlace_meet ? (
                    <a
                      href={r.enlace_meet}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        ...boton,
                        background: "#16a34a",
                      }}
                    >
                      🎥 Entrar a Google Meet
                    </a>
                  ) : (
                    <p
                      style={{ color: "#64748b" }}
                    >
                      El enlace aparecerá cuando el
                      pago esté confirmado.
                    </p>
                  )}
                </div>
              ))
            )}
          </section>

          {/* MIS CURSOS */}

          <section style={seccion}>
            <h2>📚 Mis cursos</h2>

            <p style={{ color: "#64748b" }}>
              Aquí encontrarás todos tus cursos,
              tanto los adquiridos como los cursos
              online asignados.
            </p>

            {cursosOnline.length === 0 ? (
              <p>
                Todavía no tienes cursos matriculados.
                Cuando adquieras o te asignen uno,
                aparecerá aquí.
              </p>
            ) : (
              cursosOnline.map((curso) => {
                const progreso =
                  calcularProgresoCurso(curso);

                const compra = curso.compra;
                const activo = cursoActivo(compra);

                const classroomUrl =
                  obtenerClassroom(curso);

                const categoria =
                  curso.category === "academia"
                    ? "ACADEMIA"
                    : curso.category === "terapia"
                      ? "TERAPIA"
                      : "CURSO";

                return (
                  <article
                    key={curso.id}
                    style={{
                      marginTop: 25,
                      border: "1px solid #e2e8f0",
                      borderRadius: 14,
                      overflow: "hidden",
                      background: "white",
                    }}
                  >
                    {curso.image_url && (
                      <img
                        src={curso.image_url}
                        alt={curso.title}
                        style={{
                          width: "100%",
                          maxHeight: 250,
                          objectFit: "cover",
                        }}
                      />
                    )}

                    <div style={{ padding: 22 }}>
                      <div
                        style={{
                          display: "flex",
                          flexWrap: "wrap",
                          gap: 8,
                          alignItems: "center",
                        }}
                      >
                        <span
                          style={{
                            padding: "5px 10px",
                            borderRadius: 20,
                            background: compra
                              ? "#dcfce7"
                              : "#dbeafe",
                            color: compra
                              ? "#166534"
                              : "#1d4ed8",
                            fontSize: 12,
                            fontWeight: "bold",
                          }}
                        >
                          {compra
                            ? "CURSO ADQUIRIDO"
                            : "CURSO ONLINE"}
                        </span>

                        <span
                          style={{
                            padding: "5px 10px",
                            borderRadius: 20,
                            background: "#f1f5f9",
                            color: "#334155",
                            fontSize: 12,
                            fontWeight: "bold",
                          }}
                        >
                          {categoria}
                        </span>

                        <span
                          style={{
                            padding: "5px 10px",
                            borderRadius: 20,
                            background: activo
                              ? "#dcfce7"
                              : "#fee2e2",
                            color: activo
                              ? "#166534"
                              : "#991b1b",
                            fontSize: 12,
                            fontWeight: "bold",
                          }}
                        >
                          {activo
                            ? "ACCESO ACTIVO"
                            : "ACCESO CADUCADO"}
                        </span>
                      </div>

                      <h2 style={{ marginTop: 15 }}>
                        {curso.title}
                      </h2>

                      {curso.description && (
                        <p>{curso.description}</p>
                      )}

                      {curso.duration_hours && (
                        <p>
                          ⏱️ {curso.duration_hours} horas
                        </p>
                      )}

                      {/* MODALIDAD */}

                      {compra && (
                        <div
                          style={{
                            padding: 15,
                            marginTop: 15,
                            borderRadius: 10,
                            background: "#f8fafc",
                          }}
                        >
                          <p style={{ marginTop: 0 }}>
                            <strong>Modalidad:</strong>{" "}
                            {compra.modalidad === "premium"
                              ? "⭐ Premium · Acceso permanente"
                              : compra.modalidad ===
                                  "estandar"
                                ? "Estándar · Acceso limitado"
                                : compra.modalidad ||
                                  "Adquirido"}
                          </p>

                          {compra.fecha_inicio && (
                            <p>
                              <strong>
                                Fecha de inicio:
                              </strong>{" "}
                              {formatearFecha(
                                compra.fecha_inicio
                              )}
                            </p>
                          )}

                          {compra.fecha_expiracion && (
                            <p
                              style={{
                                marginBottom: 0,
                              }}
                            >
                              <strong>
                                {activo
                                  ? "Acceso hasta:"
                                  : "Finalizado el:"}
                              </strong>{" "}
                              {formatearFecha(
                                compra.fecha_expiracion
                              )}
                            </p>
                          )}
                        </div>
                      )}

                      {/* CLASSROOM */}

                      <div
                        style={{
                          marginTop: 20,
                          padding: 16,
                          background: "#f0fdf4",
                          border: "1px solid #bbf7d0",
                          borderRadius: 10,
                        }}
                      >
                        <h3 style={{ marginTop: 0 }}>
                          🏫 Google Classroom
                        </h3>

                        {classroomUrl && activo ? (
                          <>
                            <p>
                              Accede al aula externa de
                              este curso.
                            </p>

                            <a
                              href={normalizarUrl(
                                classroomUrl
                              )}
                              target="_blank"
                              rel="noopener noreferrer"
                              style={{
                                ...boton,
                                background: "#16a34a",
                              }}
                            >
                              Entrar a Google Classroom ↗
                            </a>
                          </>
                        ) : !activo ? (
                          <p
                            style={{
                              color: "#991b1b",
                            }}
                          >
                            Tu acceso a este curso ha
                            finalizado.
                          </p>
                        ) : (
                          <p
                            style={{
                              color: "#64748b",
                            }}
                          >
                            Este curso todavía no tiene
                            un enlace de Classroom
                            asignado.
                          </p>
                        )}
                      </div>

                      {/* OBJETIVOS */}

                      {curso.objectives && (
                        <div style={{ marginTop: 20 }}>
                          <strong>
                            Objetivos del curso
                          </strong>
                          <p>{curso.objectives}</p>
                        </div>
                      )}

                      {/* PROGRESO */}

                      {!esAdmin && activo && (
                        <div
                          style={{
                            marginTop: 22,
                            marginBottom: 25,
                            padding: 18,
                            background: "#f8fafc",
                            borderRadius: 10,
                            border:
                              "1px solid #e2e8f0",
                          }}
                        >
                          <div
                            style={{
                              display: "flex",
                              justifyContent:
                                "space-between",
                              gap: 10,
                              marginBottom: 10,
                            }}
                          >
                            <strong>
                              Tu progreso
                            </strong>

                            <strong
                              style={{
                                color: "#2563eb",
                              }}
                            >
                              {progreso.porcentaje}%
                            </strong>
                          </div>

                          <div
                            style={{
                              width: "100%",
                              height: 12,
                              background: "#e2e8f0",
                              borderRadius: 20,
                              overflow: "hidden",
                            }}
                          >
                            <div
                              style={{
                                width: `${progreso.porcentaje}%`,
                                height: "100%",
                                background: "#2563eb",
                                borderRadius: 20,
                                transition:
                                  "width 0.3s ease",
                              }}
                            />
                          </div>

                          <p
                            style={{
                              fontSize: 13,
                              color: "#64748b",
                              marginBottom: 0,
                            }}
                          >
                            {progreso.completadas} de{" "}
                            {progreso.total} lecciones
                            completadas
                          </p>
                        </div>
                      )}

                      {/* MÓDULOS Y LECCIONES */}

                      <div style={{ marginTop: 25 }}>
                        <h3>
                          📖 Contenido del curso
                        </h3>

                        {!activo ? (
                          <p
                            style={{
                              color: "#dc2626",
                            }}
                          >
                            El contenido está bloqueado
                            porque tu acceso ha finalizado.
                          </p>
                        ) : curso.modules.length === 0 ? (
                          <p>
                            {compra
                              ? "Tu compra está registrada. El contenido del curso todavía no está vinculado a esta compra."
                              : "Este curso todavía no tiene módulos."}
                          </p>
                        ) : (
                          curso.modules.map((modulo) => (
                            <div
                              key={modulo.id}
                              style={{
                                padding: 18,
                                marginTop: 15,
                                borderRadius: 10,
                                background: "#f8fafc",
                                border:
                                  "1px solid #e2e8f0",
                              }}
                            >
                              <h3>{modulo.title}</h3>

                              {modulo.description && (
                                <p>
                                  {modulo.description}
                                </p>
                              )}

                              {modulo.lessons
                                .filter(
                                  (l) =>
                                    esAdmin ||
                                    l.is_published
                                )
                                .map((leccion) => {
                                  const enrollmentId =
                                    enrollmentPorCurso[
                                      curso.id
                                    ];

                                  const progresoLeccion =
                                    enrollmentId
                                      ? progresoLecciones.find(
                                          (p) =>
                                            p.enrollment_id ===
                                              enrollmentId &&
                                            p.lesson_id ===
                                              leccion.id
                                        )
                                      : undefined;

                                  const completada =
                                    progresoLeccion?.status ===
                                      "completed" ||
                                    (progresoLeccion?.progress_percent ||
                                      0) >= 100;

                                  return (
                                    <div
                                      key={leccion.id}
                                      style={{
                                        display: "flex",
                                        justifyContent:
                                          "space-between",
                                        alignItems:
                                          "center",
                                        flexWrap: "wrap",
                                        gap: 12,
                                        padding: 12,
                                        marginTop: 8,
                                        background: "white",
                                        borderRadius: 8,
                                        border:
                                          "1px solid #e2e8f0",
                                      }}
                                    >
                                      <div>
                                        <strong>
                                          {completada
                                            ? "✅ "
                                            : "📄 "}
                                          {leccion.title}
                                        </strong>

                                        <p
                                          style={{
                                            margin:
                                              "5px 0",
                                            fontSize: 13,
                                            color:
                                              "#64748b",
                                          }}
                                        >
                                          {
                                            leccion.duration_minutes
                                          }{" "}
                                          minutos
                                          {completada &&
                                            " · Completada"}
                                          {!completada &&
                                            progresoLeccion &&
                                            " · En curso"}
                                        </p>
                                      </div>

                                      <button
                                        type="button"
                                        onClick={() =>
                                          void abrirLeccion(
                                            leccion,
                                            curso.id
                                          )
                                        }
                                        style={boton}
                                      >
                                        {completada
                                          ? "Repasar lección"
                                          : "Abrir lección"}
                                      </button>
                                    </div>
                                  );
                                })}
                            </div>
                          ))
                        )}
                      </div>
                    </div>
                  </article>
                );
              })
            )}
          </section>

          {/* CLASSROOM GENERAL */}

          <section style={seccion}>
            <h2>🏫 Mi Classroom general</h2>

            {classroom ? (
              <>
                <p>
                  Accede a tu aula general de Google
                  Classroom.
                </p>

                <a
                  href={normalizarUrl(classroom)}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={boton}
                >
                  Entrar a mi Classroom
                </a>
              </>
            ) : (
              <p>
                Tu Classroom general todavía no ha
                sido asignado.
              </p>
            )}
          </section>

          {esAdmin && (
            <p
              style={{
                marginTop: 20,
                color: "#64748b",
                fontSize: 13,
              }}
            >
              Vista de administrador: puedes visualizar
              los cursos y contenidos. El progreso se
              registra desde las cuentas de los alumnos.
            </p>
          )}
        </>
      )}

      {/* ====================================== */}
      {/* VENTANA DE LECCIÓN */}
      {/* ====================================== */}

      {leccionActiva && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,0.65)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            padding: 20,
            zIndex: 1000,
          }}
        >
          <div
            style={{
              background: "white",
              padding: 25,
              borderRadius: 15,
              width: "100%",
              maxWidth: 800,
              maxHeight: "90vh",
              overflowY: "auto",
            }}
          >
            <button
              type="button"
              onClick={async () => {
                await finalizarSesionActividad();

                setLeccionActiva(null);
                setEnrollmentLeccionActiva(null);
                setErrorProgreso("");
                setTiempoLeccion(0);
                setEstadoActividad("finalizada");
              }}
              style={{
                float: "right",
                padding: 8,
                cursor: "pointer",
              }}
            >
              ✕ Cerrar
            </button>

            <h2>{leccionActiva.title}</h2>

            {leccionActiva.description && (
              <p>{leccionActiva.description}</p>
            )}

            {leccionActiva.video_url && (
              <video
                src={leccionActiva.video_url}
                controls
                onPlay={() => {
                  ultimaInteraccionRef.current =
                    Date.now();
                }}
                onPause={() => {
                  ultimaInteraccionRef.current =
                    Date.now();
                }}
                style={{
                  width: "100%",
                  borderRadius: 10,
                  marginTop: 15,
                }}
              />
            )}

            <div
              style={{
                whiteSpace: "pre-wrap",
                lineHeight: 1.8,
                marginTop: 20,
              }}
            >
              {leccionActiva.content}
            </div>

            {/* TIEMPO DE ESTUDIO */}

            {!esAdmin &&
              enrollmentLeccionActiva && (
                <div
                  style={{
                    marginTop: 20,
                    padding: 18,
                    borderRadius: 10,
                    background: "#eff6ff",
                    border:
                      "1px solid #bfdbfe",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent:
                        "space-between",
                      alignItems: "center",
                      flexWrap: "wrap",
                      gap: 10,
                    }}
                  >
                    <strong>
                      ⏱️ Tiempo de estudio
                    </strong>

                    <strong
                      style={{
                        fontSize: 24,
                        color: "#2563eb",
                        fontVariantNumeric:
                          "tabular-nums",
                      }}
                    >
                      {formatearTiempo(tiempoLeccion)}
                    </strong>
                  </div>

                  <p
                    style={{
                      marginBottom: 0,
                      fontSize: 13,
                      color: "#64748b",
                    }}
                  >
                    {estadoActividad === "activa"
                      ? "🟢 Actividad de estudio registrada"
                      : estadoActividad === "pausada"
                        ? "🟡 Sesión pausada por inactividad o cambio de pestaña"
                        : "⚪ Sesión finalizada"}
                  </p>
                </div>
              )}

            {/* PROGRESO DE LA LECCIÓN */}

            {!esAdmin &&
              enrollmentLeccionActiva && (
                <div
                  style={{
                    marginTop: 30,
                    padding: 18,
                    background: "#f8fafc",
                    border:
                      "1px solid #e2e8f0",
                    borderRadius: 10,
                  }}
                >
                  {leccionEstaCompletada ? (
                    <p
                      style={{
                        color: "#15803d",
                        fontWeight: "bold",
                        margin: 0,
                      }}
                    >
                      ✅ Esta lección está completada.
                    </p>
                  ) : (
                    <>
                      <p style={{ marginTop: 0 }}>
                        Cuando hayas terminado de
                        estudiar el contenido, marca
                        la lección como completada.
                      </p>

                      <button
                        type="button"
                        onClick={() =>
                          void completarLeccion()
                        }
                        disabled={registrandoProgreso}
                        style={{
                          ...boton,
                          background:
                            registrandoProgreso
                              ? "#94a3b8"
                              : "#16a34a",
                          cursor:
                            registrandoProgreso
                              ? "not-allowed"
                              : "pointer",
                        }}
                      >
                        {registrandoProgreso
                          ? "Guardando progreso..."
                          : "✓ Marcar como completada"}
                      </button>
                    </>
                  )}

                  {errorProgreso && (
                    <p
                      style={{
                        marginBottom: 0,
                        marginTop: 12,
                        color: "#dc2626",
                        fontSize: 13,
                      }}
                    >
                      {errorProgreso}
                    </p>
                  )}
                </div>
              )}

            {esAdmin && (
              <p
                style={{
                  marginTop: 25,
                  color: "#64748b",
                  fontSize: 13,
                }}
              >
                Vista de administrador: el progreso
                no se modifica desde esta cuenta.
              </p>
            )}
          </div>
        </div>
      )}
    </main>
  );
}
