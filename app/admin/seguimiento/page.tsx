
"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { supabase } from "@/lib/supabase";

// ======================================================
// TIPOS
// ======================================================

type AnyRow = Record<string, any>;

type Student = {
  id: string;
  nombre: string | null;
  email: string | null;
  telefono: string | null;
};

type Enrollment = {
  id: string;
  user_id: string;
  course_id: string;
  status: string;
  enrollment_type: string | null;
  start_date: string | null;
  end_date: string | null;
  created_at: string | null;
  fundae_enabled: boolean;
  fundae_start_date: string | null;
  fundae_end_date: string | null;
  fundae_planned_hours: number | null;
  fundae_tutor_observations: string | null;
  fundae_status: string | null;
};

type Course = {
  id: string;
  title: string;
  duration_hours: number | null;
  status: string | null;
};

type Progress = {
  id: string;
  enrollment_id: string;
  lesson_id: string;
  status: string | null;
  progress_percent: number | null;
  completed_at: string | null;
};

type CourseSession = {
  id: string;
  enrollment_id: string;
  user_id: string;
  course_id: string;
  started_at: string;
  ended_at: string | null;
  duration_seconds: number | null;
  status: string | null;
};

type ActivitySession = {
  id: string;
  user_id: string;
  enrollment_id: string | null;
  course_id: string | null;
  lesson_id: string | null;
  started_at: string;
  ended_at: string | null;
  active_seconds: number | null;
  status: string | null;
};

type Quiz = {
  id: string;
  course_id: string;
  module_id: string | null;
  title: string;
  passing_score: number | null;
  max_attempts: number | null;
  is_published: boolean;
};

type QuizAttempt = {
  id: string;
  quiz_id: string;
  user_id: string;
  score: number | null;
  passed: boolean | null;
  started_at: string | null;
  completed_at: string | null;
};

type Module = {
  id: string;
  course_id: string;
  title: string;
  position: number | null;
};

type Lesson = {
  id: string;
  module_id: string;
  title: string;
  position: number | null;
  duration_minutes: number | null;
};

type FundaeTutoria = {
  id: string;
  enrollment_id: string;
  tutor_id: string | null;
  created_by: string | null;
  fecha: string;
  duracion_minutos: number | null;
  modalidad: string;
  motivo: string | null;
  contenido: string;
  acuerdos: string | null;
  resultado: string | null;
  created_at: string;
};

type FundaeObservacion = {
  id: string;
  enrollment_id: string;
  created_by: string | null;
  fecha: string;
  tipo: string;
  observacion: string;
  privada: boolean;
  created_at: string;
};

type FundaeDocumento = {
  id: string;
  enrollment_id: string;
  created_by: string | null;
  tipo: "informe" | "certificado";
  titulo: string;
  numero_documento: string | null;
  fecha_emision: string;
  storage_path: string | null;
  observaciones: string | null;
  datos_documento: Record<string, any> | null;
  estado: string;
  created_at: string;
};

type DashboardData = {
  students: Student[];
  enrollments: Enrollment[];
  courses: Course[];
  progress: Progress[];
  courseSessions: CourseSession[];
  activitySessions: ActivitySession[];
  quizzes: Quiz[];
  attempts: QuizAttempt[];
  modules: Module[];
  lessons: Lesson[];
  questionCounts: Record<string, number>;
  tutorias: FundaeTutoria[];
  observaciones: FundaeObservacion[];
  documentos: FundaeDocumento[];
};

const EMPTY_DATA: DashboardData = {
  students: [],
  enrollments: [],
  courses: [],
  progress: [],
  courseSessions: [],
  activitySessions: [],
  quizzes: [],
  attempts: [],
  modules: [],
  lessons: [],
  questionCounts: {},
  tutorias: [],
  observaciones: [],
  documentos: [],
};

// ======================================================
// UTILIDADES
// ======================================================

const formatDate = (value?: string | null) => {
  if (!value) return "—";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return "—";

  return date.toLocaleDateString("es-ES", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
};

const formatDateTime = (value?: string | null) => {
  if (!value) return "—";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return "—";

  return date.toLocaleString("es-ES", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

const formatDuration = (seconds?: number | null) => {
  const total = Math.max(0, Math.floor(Number(seconds) || 0));

  const hours = Math.floor(total / 3600);
  const minutes = Math.floor((total % 3600) / 60);

  if (hours === 0) return `${minutes} min`;

  return `${hours} h ${minutes} min`;
};

const numberValue = (value: any) => {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : 0;
};

const statusLabel = (status?: string | null) => {
  const labels: Record<string, string> = {
    active: "Activa",
    completed: "Completada",
    expired: "Caducada",
    cancelled: "Cancelada",
    purchase: "Compra",
    subscription: "Suscripción",
    company: "Empresa",
    manual: "Manual",
    bonified: "Bonificada",
    no_aplica: "No aplica",
    pendiente: "Pendiente",
    en_curso: "En curso",
    finalizado: "Finalizado",
    incidencia: "Incidencia",
    paused: "Pausada",
    interrupted: "Interrumpida",
  };

  return status ? labels[status] || status : "—";
};

const downloadCSV = (filename: string, rows: any[][]) => {
  const content = rows
    .map((row) =>
      row
        .map((cell) => {
          const value = String(cell ?? "").replace(/"/g, '""');
          return `"${value}"`;
        })
        .join(";")
    )
    .join("\n");

  const blob = new Blob(["\uFEFF" + content], {
    type: "text/csv;charset=utf-8;",
  });

  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = filename;
  link.click();

  URL.revokeObjectURL(url);
};

// ======================================================
// COMPONENTE PRINCIPAL
// ======================================================

export default function SeguimientoPage() {
  const [data, setData] = useState<DashboardData>(EMPTY_DATA);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");
  const [authorized, setAuthorized] = useState(false);

  const [search, setSearch] = useState("");
  const [courseFilter, setCourseFilter] = useState("todos");
  const [statusFilter, setStatusFilter] = useState("todos");
  const [fundaeFilter, setFundaeFilter] = useState("todos");
  const [selectedStudentId, setSelectedStudentId] = useState("");
  const [selectedEnrollmentId, setSelectedEnrollmentId] = useState("");
  const [tutoriaForm, setTutoriaForm] = useState({
    fecha: new Date().toISOString().slice(0, 16),
    duracion_minutos: "30",
    modalidad: "online",
    motivo: "",
    contenido: "",
    acuerdos: "",
    resultado: "",
  });
  const [observacionForm, setObservacionForm] = useState({
    tipo: "seguimiento",
    observacion: "",
    privada: true,
  });
  const [savingRecord, setSavingRecord] = useState(false);
  const [documentTitle, setDocumentTitle] = useState("");

const [activeTab, setActiveTab] = useState<
  "general" | "alumnos" | "matriculas" | "fundae" | "tutorias"
>("general");

  // ------------------------------------------------------
  // CARGA DE DATOS
  // ------------------------------------------------------

  const loadData = useCallback(async (isRefresh = false) => {
    if (isRefresh) {
      setRefreshing(true);
    } else {
      setLoading(true);
    }

    setError("");

    try {
      const {
        data: { user },
        error: authError,
      } = await supabase.auth.getUser();

      if (authError || !user) {
        throw new Error("No se ha podido identificar la sesión.");
      }

      // Comprobamos el rol de administrador.
      const { data: profile, error: profileError } = await supabase
        .from("profiles")
        .select("id, role")
        .eq("id", user.id)
        .maybeSingle();

      if (profileError) {
        throw new Error(
          "No se ha podido comprobar el perfil: " + profileError.message
        );
      }

      let isAdmin = profile?.role === "admin";

      // Compatibilidad con proyectos que autorizan administradores
      // mediante la tabla admins.
      if (!isAdmin) {
        const { data: adminRow, error: adminError } = await supabase
          .from("admins")
          .select("user_id")
          .eq("user_id", user.id)
          .maybeSingle();

        if (!adminError && adminRow) {
          isAdmin = true;
        }
      }

      if (!isAdmin) {
        setAuthorized(false);
        throw new Error("No tienes permisos para acceder a este panel.");
      }

      setAuthorized(true);

      // 1. Matrículas, cursos y perfiles.
      const [
        studentsResult,
        enrollmentsResult,
        coursesResult,
      ] = await Promise.all([
        supabase
          .from("profiles")
          .select("id, nombre, email, telefono")
          .limit(5000),

        supabase
          .from("enrollments")
          .select(`
            id,
            user_id,
            course_id,
            status,
            enrollment_type,
            start_date,
            end_date,
            created_at,
            fundae_enabled,
            fundae_start_date,
            fundae_end_date,
            fundae_planned_hours,
            fundae_tutor_observations,
            fundae_status
          `)
          .order("created_at", { ascending: false })
          .limit(5000),

        supabase
          .from("courses")
          .select("id, title, duration_hours, status")
          .limit(2000),
      ]);

      if (studentsResult.error) throw studentsResult.error;
      if (enrollmentsResult.error) throw enrollmentsResult.error;
      if (coursesResult.error) throw coursesResult.error;

      const students = (studentsResult.data || []) as Student[];
      const enrollments = (enrollmentsResult.data || []) as Enrollment[];
      const courses = (coursesResult.data || []) as Course[];

      const enrollmentIds = enrollments.map((item) => item.id);
      const [tutoriasResult, observacionesResult, documentosResult] =
        enrollmentIds.length
          ? await Promise.all([
              supabase.from("fundae_tutorias").select("*").in("enrollment_id", enrollmentIds).order("fecha", { ascending: false }).limit(10000),
              supabase.from("fundae_observaciones").select("*").in("enrollment_id", enrollmentIds).order("fecha", { ascending: false }).limit(10000),
              supabase.from("fundae_documentos").select("*").in("enrollment_id", enrollmentIds).order("fecha_emision", { ascending: false }).limit(10000),
            ])
          : [
              { data: [], error: null },
              { data: [], error: null },
              { data: [], error: null },
            ];

      if (tutoriasResult.error) throw tutoriasResult.error;
      if (observacionesResult.error) throw observacionesResult.error;
      if (documentosResult.error) throw documentosResult.error;

      const tutorias = (tutoriasResult.data || []) as FundaeTutoria[];
      const observaciones = (observacionesResult.data || []) as FundaeObservacion[];
      const documentos = (documentosResult.data || []) as FundaeDocumento[];

      const userIds = [...new Set(enrollments.map((item) => item.user_id))];
      const courseIds = [...new Set(enrollments.map((item) => item.course_id))];

      // 2. Datos académicos y temporizadores.
      const [
        progressResult,
        courseSessionsResult,
        activitySessionsResult,
        modulesResult,
        quizzesResult,
      ] = await Promise.all([
        enrollmentIds.length
          ? supabase
              .from("lesson_progress")
              .select(
                "id, enrollment_id, lesson_id, status, progress_percent, completed_at"
              )
              .in("enrollment_id", enrollmentIds)
              .limit(20000)
          : Promise.resolve({ data: [], error: null }),

        enrollmentIds.length
          ? supabase
              .from("course_sessions")
              .select(`
                id,
                enrollment_id,
                user_id,
                course_id,
                started_at,
                ended_at,
                duration_seconds,
                status
              `)
              .in("enrollment_id", enrollmentIds)
              .limit(20000)
          : Promise.resolve({ data: [], error: null }),

        userIds.length
          ? supabase
              .from("lesson_activity_sessions")
              .select(`
                id,
                user_id,
                enrollment_id,
                course_id,
                lesson_id,
                started_at,
                ended_at,
                active_seconds,
                status
              `)
              .in("user_id", userIds)
              .limit(20000)
          : Promise.resolve({ data: [], error: null }),

        courseIds.length
          ? supabase
              .from("course_modules")
              .select("id, course_id, title, position")
              .in("course_id", courseIds)
              .limit(10000)
          : Promise.resolve({ data: [], error: null }),

        courseIds.length
          ? supabase
              .from("course_quizzes")
              .select(`
                id,
                course_id,
                module_id,
                title,
                passing_score,
                max_attempts,
                is_published
              `)
              .in("course_id", courseIds)
              .limit(10000)
          : Promise.resolve({ data: [], error: null }),
      ]);

      if (progressResult.error) throw progressResult.error;
      if (courseSessionsResult.error) throw courseSessionsResult.error;
      if (activitySessionsResult.error) throw activitySessionsResult.error;
      if (modulesResult.error) throw modulesResult.error;
      if (quizzesResult.error) throw quizzesResult.error;

      const progress = (progressResult.data || []) as Progress[];
      const courseSessions = (courseSessionsResult.data ||
        []) as CourseSession[];
      const activitySessions = (activitySessionsResult.data ||
        []) as ActivitySession[];
      const modules = (modulesResult.data || []) as Module[];
      const quizzes = (quizzesResult.data || []) as Quiz[];

      // 3. Lecciones de los módulos.
      const moduleIds = modules.map((item) => item.id);

      const lessonsResult = moduleIds.length
        ? await supabase
            .from("lessons")
            .select("id, module_id, title, position, duration_minutes")
            .in("module_id", moduleIds)
            .limit(20000)
        : { data: [], error: null };

      if (lessonsResult.error) throw lessonsResult.error;

      const lessons = (lessonsResult.data || []) as Lesson[];

      // 4. Intentos de cuestionarios.
      const quizIds = quizzes.map((item) => item.id);

      const attemptsResult = quizIds.length
        ? await supabase
            .from("quiz_attempts")
            .select(`
              id,
              quiz_id,
              user_id,
              score,
              passed,
              started_at,
              completed_at
            `)
            .in("quiz_id", quizIds)
            .limit(20000)
        : { data: [], error: null };

      if (attemptsResult.error) throw attemptsResult.error;

      const attempts = (attemptsResult.data || []) as QuizAttempt[];

      // 5. Número de preguntas por cuestionario.
      const questionCounts: Record<string, number> = {};

      if (quizIds.length) {
        const questionsResult = await supabase
          .from("quiz_questions")
          .select("id, quiz_id")
          .in("quiz_id", quizIds)
          .limit(20000);

        if (!questionsResult.error) {
          (questionsResult.data || []).forEach((question: AnyRow) => {
            questionCounts[question.quiz_id] =
              (questionCounts[question.quiz_id] || 0) + 1;
          });
        }
      }

      setData({
        students,
        enrollments,
        courses,
        progress,
        courseSessions,
        activitySessions,
        quizzes,
        attempts,
        modules,
        lessons,
        questionCounts,
        tutorias,
        observaciones,
        documentos,
      });
    } catch (err: any) {
      console.error("Error cargando seguimiento:", err);
      setError(err?.message || "No se han podido cargar los datos.");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  // ------------------------------------------------------
  // MAPAS Y RELACIONES
  // ------------------------------------------------------

  const studentMap = useMemo(
    () => new Map(data.students.map((item) => [item.id, item])),
    [data.students]
  );

  const courseMap = useMemo(
    () => new Map(data.courses.map((item) => [item.id, item])),
    [data.courses]
  );

  const quizMap = useMemo(
    () => new Map(data.quizzes.map((item) => [item.id, item])),
    [data.quizzes]
  );

  const lessonMap = useMemo(
    () => new Map(data.lessons.map((item) => [item.id, item])),
    [data.lessons]
  );

  const moduleMap = useMemo(
    () => new Map(data.modules.map((item) => [item.id, item])),
    [data.modules]
  );

  const studentName = (id: string) => {
    const student = studentMap.get(id);

    return (
      student?.nombre ||
      student?.email ||
      "Alumno sin nombre"
    );
  };

  const courseName = (id: string) => {
    return courseMap.get(id)?.title || "Curso no encontrado";
  };

  const getEnrollmentProgress = (enrollmentId: string) => {
    const items = data.progress.filter(
      (item) => item.enrollment_id === enrollmentId
    );

    if (!items.length) return 0;

    const total = items.reduce(
      (sum, item) => sum + numberValue(item.progress_percent),
      0
    );

    return Math.round(total / items.length);
  };

  const getEnrollmentCompletedLessons = (enrollmentId: string) => {
    return data.progress.filter(
      (item) =>
        item.enrollment_id === enrollmentId &&
        (item.status === "completed" ||
          numberValue(item.progress_percent) >= 100)
    ).length;
  };

  const getCourseSessionSeconds = (enrollmentId: string) => {
    return data.courseSessions
      .filter((item) => item.enrollment_id === enrollmentId)
      .reduce(
        (sum, item) => sum + numberValue(item.duration_seconds),
        0
      );
  };

  const getLessonActivitySeconds = (enrollmentId: string) => {
    return data.activitySessions
      .filter((item) => item.enrollment_id === enrollmentId)
      .reduce(
        (sum, item) => sum + numberValue(item.active_seconds),
        0
      );
  };

  const getEnrollmentAttempts = (enrollment: Enrollment) => {
    const quizIds = data.quizzes
      .filter((quiz) => quiz.course_id === enrollment.course_id)
      .map((quiz) => quiz.id);

    return data.attempts.filter(
      (attempt) =>
        attempt.user_id === enrollment.user_id &&
        quizIds.includes(attempt.quiz_id)
    );
  };

  const getEnrollmentQuizzes = (enrollment: Enrollment) => {
    return data.quizzes.filter(
      (quiz) => quiz.course_id === enrollment.course_id
    );
  };

  // ------------------------------------------------------
  // FILTROS
  // ------------------------------------------------------

  const filteredEnrollments = useMemo(() => {
    return data.enrollments.filter((enrollment) => {
      const student = studentMap.get(enrollment.user_id);
      const course = courseMap.get(enrollment.course_id);

      const searchText = [
        student?.nombre,
        student?.email,
        course?.title,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      const matchesSearch = searchText.includes(search.toLowerCase());

      const matchesCourse =
        courseFilter === "todos" ||
        enrollment.course_id === courseFilter;

      const matchesStatus =
        statusFilter === "todos" ||
        enrollment.status === statusFilter;

      const matchesFundae =
        fundaeFilter === "todos" ||
        (fundaeFilter === "si" && enrollment.fundae_enabled) ||
        (fundaeFilter === "no" && !enrollment.fundae_enabled) ||
        (fundaeFilter === enrollment.fundae_status &&
          enrollment.fundae_enabled);

      return (
        matchesSearch &&
        matchesCourse &&
        matchesStatus &&
        matchesFundae
      );
    });
  }, [
    data.enrollments,
    studentMap,
    courseMap,
    search,
    courseFilter,
    statusFilter,
    fundaeFilter,
  ]);

  const uniqueStudents = useMemo(() => {
    const ids = new Set(filteredEnrollments.map((item) => item.user_id));

    return data.students.filter((student) => ids.has(student.id));
  }, [filteredEnrollments, data.students]);

  const selectedStudent = selectedStudentId
    ? studentMap.get(selectedStudentId)
    : null;

  const selectedEnrollments = selectedStudentId
    ? data.enrollments.filter(
        (item) => item.user_id === selectedStudentId
      )
    : [];

  // ------------------------------------------------------
  // MÉTRICAS
  // ------------------------------------------------------

  const activeEnrollments = data.enrollments.filter(
    (item) => item.status === "active"
  );

  const completedEnrollments = data.enrollments.filter(
    (item) => item.status === "completed"
  );

  const fundaeEnrollments = data.enrollments.filter(
    (item) => item.fundae_enabled
  );

  const passedAttempts = data.attempts.filter(
    (item) => item.passed === true
  );

  const failedAttempts = data.attempts.filter(
    (item) => item.passed === false
  );

  const averageScore = data.attempts.length
    ? Math.round(
        data.attempts.reduce(
          (sum, item) => sum + numberValue(item.score),
          0
        ) / data.attempts.length
      )
    : 0;

  const courseTimeTotal = data.courseSessions.reduce(
    (sum, item) => sum + numberValue(item.duration_seconds),
    0
  );

  const lessonTimeTotal = data.activitySessions.reduce(
    (sum, item) => sum + numberValue(item.active_seconds),
    0
  );

  const fundaeHours = fundaeEnrollments.reduce(
    (sum, item) => sum + numberValue(item.fundae_planned_hours),
    0
  );

  // ------------------------------------------------------
  // TUTORÍAS, OBSERVACIONES E INFORMES
  // ------------------------------------------------------

  const selectedEnrollment = data.enrollments.find(
    (item) => item.id === selectedEnrollmentId
  ) || null;
  const selectedEnrollmentStudent = selectedEnrollment
    ? studentMap.get(selectedEnrollment.user_id)
    : null;

  const escapeHtml = (value: any) =>
    String(value ?? "").replace(/[&<>"']/g, (char) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    })[char] || char);

  const saveTutoria = async () => {
    if (!selectedEnrollmentId || !tutoriaForm.contenido.trim()) {
      setError("Selecciona una matrícula e introduce el contenido de la tutoría.");
      return;
    }
    setSavingRecord(true);
    setError("");
    try {
      const { data: auth } = await supabase.auth.getUser();
      const { error: insertError } = await supabase.from("fundae_tutorias").insert({
        enrollment_id: selectedEnrollmentId,
        tutor_id: auth.user?.id,
        created_by: auth.user?.id,
        fecha: new Date(tutoriaForm.fecha).toISOString(),
        duracion_minutos: Number(tutoriaForm.duracion_minutos) || 0,
        modalidad: tutoriaForm.modalidad,
        motivo: tutoriaForm.motivo.trim() || null,
        contenido: tutoriaForm.contenido.trim(),
        acuerdos: tutoriaForm.acuerdos.trim() || null,
        resultado: tutoriaForm.resultado.trim() || null,
      });
      if (insertError) throw insertError;
      setTutoriaForm({
        fecha: new Date().toISOString().slice(0, 16),
        duracion_minutos: "30",
        modalidad: "online",
        motivo: "",
        contenido: "",
        acuerdos: "",
        resultado: "",
      });
      await loadData(true);
    } catch (err: any) {
      setError(err?.message || "No se ha podido guardar la tutoría.");
    } finally {
      setSavingRecord(false);
    }
  };

  const saveObservacion = async () => {
    if (!selectedEnrollmentId || !observacionForm.observacion.trim()) {
      setError("Selecciona una matrícula e introduce la observación.");
      return;
    }
    setSavingRecord(true);
    setError("");
    try {
      const { data: auth } = await supabase.auth.getUser();
      const { error: insertError } = await supabase.from("fundae_observaciones").insert({
        enrollment_id: selectedEnrollmentId,
        created_by: auth.user?.id,
        fecha: new Date().toISOString(),
        tipo: observacionForm.tipo,
        observacion: observacionForm.observacion.trim(),
        privada: observacionForm.privada,
      });
      if (insertError) throw insertError;
      setObservacionForm({ tipo: "seguimiento", observacion: "", privada: true });
      await loadData(true);
    } catch (err: any) {
      setError(err?.message || "No se ha podido guardar la observación.");
    } finally {
      setSavingRecord(false);
    }
  };

  const createFundaeDocument = async (tipo: "informe" | "certificado") => {
    if (!selectedEnrollment || !selectedEnrollmentStudent) {
      setError("Selecciona una matrícula antes de generar el documento.");
      return;
    }
    const progress = getEnrollmentProgress(selectedEnrollment.id);
    if (tipo === "certificado" &&
      selectedEnrollment.status !== "completed" && progress < 100) {
      setError("No se puede emitir el certificado: la matrícula no está completada y el progreso no ha llegado al 100 %.");
      return;
    }

    const course = courseMap.get(selectedEnrollment.course_id);
    const now = new Date();
    const dateStamp = now.toISOString().slice(0, 10).replace(/-/g, "");
    const serial = `MA-${tipo === "informe" ? "INF" : "CERT"}-${dateStamp}-${Math.random().toString(36).slice(2, 7).toUpperCase()}`;
    const title = documentTitle.trim() ||
      (tipo === "informe" ? "Informe de seguimiento formativo" : "Certificado de aprovechamiento");
    const tutoriaItems = data.tutorias.filter((item) => item.enrollment_id === selectedEnrollment.id);
    const observationItems = data.observaciones.filter((item) => item.enrollment_id === selectedEnrollment.id);
    const attemptItems = getEnrollmentAttempts(selectedEnrollment);
    const completedLessons = getEnrollmentCompletedLessons(selectedEnrollment.id);
    const plannedHours = numberValue(selectedEnrollment.fundae_planned_hours);
    const details = {
      alumno: selectedEnrollmentStudent.nombre || selectedEnrollmentStudent.email || "Alumno",
      email: selectedEnrollmentStudent.email || "",
      curso: course?.title || "Curso",
      fecha_emision: now.toISOString(),
      numero_documento: serial,
      progress,
      lecciones_completadas: completedLessons,
      tiempo_sesiones: formatDuration(getCourseSessionSeconds(selectedEnrollment.id)),
      actividad_lecciones: formatDuration(getLessonActivitySeconds(selectedEnrollment.id)),
      estado_matricula: statusLabel(selectedEnrollment.status),
      fundae: selectedEnrollment.fundae_enabled,
      estado_fundae: statusLabel(selectedEnrollment.fundae_status),
      horas_previstas: plannedHours,
      fecha_inicio: selectedEnrollment.fundae_start_date || selectedEnrollment.start_date,
      fecha_fin: selectedEnrollment.fundae_end_date || selectedEnrollment.end_date,
      tutorias: tutoriaItems.map((item) => ({
        fecha: item.fecha, modalidad: item.modalidad, motivo: item.motivo,
        contenido: item.contenido, acuerdos: item.acuerdos, resultado: item.resultado,
      })),
      observaciones: observationItems.map((item) => ({
        fecha: item.fecha, tipo: item.tipo, observacion: item.observacion,
      })),
      evaluaciones: attemptItems.map((item) => ({
        nota: item.score, aprobado: item.passed, fecha: item.completed_at,
        cuestionario: quizMap.get(item.quiz_id)?.title || "Cuestionario",
      })),
    };

    // Abrimos la ventana durante el gesto del usuario para evitar bloqueos de pop-up.
    const printWindow = window.open("", "_blank");
    setSavingRecord(true);
    setError("");
    try {
      const { data: auth } = await supabase.auth.getUser();
      const { error: insertError } = await supabase.from("fundae_documentos").insert({
        enrollment_id: selectedEnrollment.id,
        created_by: auth.user?.id,
        tipo,
        titulo: title,
        numero_documento: serial,
        fecha_emision: now.toISOString().slice(0, 10),
        observaciones: null,
        datos_documento: details,
        estado: "emitido",
      });
      if (insertError) throw insertError;

      const section = (heading: string, rows: string) =>
        `<h2>${heading}</h2>${rows || "<p>No hay registros.</p>"}`;
      const printable = `
        <!doctype html><html lang="es"><head><meta charset="utf-8"/>
        <title>${escapeHtml(title)}</title>
        <style>
          body{font-family:Arial,sans-serif;color:#172033;margin:38px;line-height:1.5}
          header{border-bottom:3px solid #4338ca;padding-bottom:18px;margin-bottom:24px}
          h1{font-size:25px;margin:0;color:#312e81}h2{font-size:17px;margin-top:24px;color:#312e81}
          .muted{color:#64748b;font-size:12px}.box{background:#f8fafc;padding:14px;border-radius:8px}
          table{width:100%;border-collapse:collapse;margin-top:10px}td,th{border-bottom:1px solid #e2e8f0;padding:8px;text-align:left;font-size:12px}
          .signature{margin-top:70px;display:flex;justify-content:space-between}.signature div{width:40%;border-top:1px solid #64748b;padding-top:8px}
          @media print{body{margin:18mm}}
        </style></head><body>
        <header><p class="muted">ACADEMIA MENTE ABIERTA · FORMACIÓN</p>
        <h1>${escapeHtml(title)}</h1><p class="muted">Documento ${escapeHtml(serial)} · Emitido el ${escapeHtml(formatDate(now.toISOString()))}</p></header>
        <div class="box"><strong>Alumno/a:</strong> ${escapeHtml(details.alumno)}<br/>
        <strong>Email:</strong> ${escapeHtml(details.email)}<br/>
        <strong>Curso:</strong> ${escapeHtml(details.curso)}<br/>
        <strong>Estado:</strong> ${escapeHtml(details.estado_matricula)}<br/>
        <strong>Progreso:</strong> ${progress}%</div>
        ${tipo === "certificado"
          ? `<p>Se hace constar que <strong>${escapeHtml(details.alumno)}</strong> ha completado la formación <strong>${escapeHtml(details.curso)}</strong>, con un progreso registrado del ${progress}% en la plataforma.</p>
             <p>Este documento acredita los datos de seguimiento disponibles en la plataforma y no sustituye, por sí solo, a los certificados oficiales que deban emitirse conforme a los requisitos aplicables.</p>`
          : `<h2>Resumen académico</h2><p>Lecciones completadas: ${completedLessons}. Tiempo registrado en sesiones: ${escapeHtml(details.tiempo_sesiones)}. Actividad registrada en lecciones: ${escapeHtml(details.actividad_lecciones)}.</p>
             <p>FUNDAE: ${details.fundae ? "Sí" : "No"} · Estado: ${escapeHtml(details.estado_fundae)} · Horas previstas: ${plannedHours || "—"}.</p>`}
        ${section("Tutorías", tutoriaItems.map((item) => `<p><strong>${escapeHtml(formatDateTime(item.fecha))}</strong> · ${escapeHtml(item.modalidad)}<br/>${escapeHtml(item.contenido)}${item.acuerdos ? `<br/><em>Acuerdos:</em> ${escapeHtml(item.acuerdos)}` : ""}</p>`).join(""))}
        ${section("Observaciones", observationItems.filter((item) => !item.privada).map((item) => `<p><strong>${escapeHtml(formatDateTime(item.fecha))}</strong> · ${escapeHtml(item.tipo)}<br/>${escapeHtml(item.observacion)}</p>`).join(""))}
        ${section("Evaluaciones", attemptItems.map((item) => `<p>${escapeHtml(quizMap.get(item.quiz_id)?.title || "Cuestionario")} · ${escapeHtml(item.score ?? "—")}% · ${item.passed ? "Aprobado" : "No aprobado"}</p>`).join(""))}
        <div class="signature"><div>Firma y sello<br/>Academia Mente Abierta</div><div>Firma del/de la alumno/a</div></div>
        <p class="muted">Documento generado desde el sistema de seguimiento de Academia Mente Abierta. Puede imprimirlo o guardarlo como PDF desde el navegador.</p>
        </body></html>`;

      if (printWindow) {
        printWindow.document.open();
        printWindow.document.write(printable);
        printWindow.document.close();
        printWindow.focus();
        setTimeout(() => printWindow.print(), 400);
      } else {
        setError("El documento se ha registrado, pero el navegador ha bloqueado la ventana de impresión. Permite las ventanas emergentes para guardarlo como PDF.");
      }
      setDocumentTitle("");
      await loadData(true);
    } catch (err: any) {
      if (printWindow && !printWindow.closed) printWindow.close();
      setError(err?.message || "No se ha podido generar el documento.");
    } finally {
      setSavingRecord(false);
    }
  };

  const exportEnrollments = () => {
    const rows: any[][] = [
      [
        "Alumno",
        "Email",
        "Curso",
        "Estado",
        "Tipo de matrícula",
        "Fecha inicio",
        "Fecha fin",
        "Progreso (%)",
        "Lecciones completadas",
        "Tiempo sesiones curso",
        "Actividad lecciones",
        "FUNDAE",
        "Estado FUNDAE",
        "Horas previstas",
      ],
    ];

    filteredEnrollments.forEach((enrollment) => {
      const student = studentMap.get(enrollment.user_id);

      rows.push([
        student?.nombre || "",
        student?.email || "",
        courseName(enrollment.course_id),
        statusLabel(enrollment.status),
        statusLabel(enrollment.enrollment_type),
        formatDate(enrollment.start_date),
        formatDate(enrollment.end_date),
        getEnrollmentProgress(enrollment.id),
        getEnrollmentCompletedLessons(enrollment.id),
        formatDuration(getCourseSessionSeconds(enrollment.id)),
        formatDuration(getLessonActivitySeconds(enrollment.id)),
        enrollment.fundae_enabled ? "Sí" : "No",
        statusLabel(enrollment.fundae_status),
        enrollment.fundae_planned_hours ?? "",
      ]);
    });

    downloadCSV("seguimiento_academia_mente_abierta.csv", rows);
  };

  const exportAttempts = () => {
    const rows: any[][] = [
      [
        "Alumno",
        "Email",
        "Curso",
        "Cuestionario",
        "Nota",
        "Aprobado",
        "Fecha inicio",
        "Fecha finalización",
      ],
    ];

    data.attempts.forEach((attempt) => {
      const quiz = quizMap.get(attempt.quiz_id);
      const student = studentMap.get(attempt.user_id);

      rows.push([
        student?.nombre || "",
        student?.email || "",
        quiz ? courseName(quiz.course_id) : "",
        quiz?.title || "",
        attempt.score ?? "",
        attempt.passed ? "Sí" : "No",
        formatDateTime(attempt.started_at),
        formatDateTime(attempt.completed_at),
      ]);
    });

    downloadCSV("evaluaciones_mente_abierta.csv", rows);
  };

  // ------------------------------------------------------
  // COMPONENTES VISUALES
  // ------------------------------------------------------

  const Metric = ({
    title,
    value,
    subtitle,
    icon,
  }: {
    title: string;
    value: string | number;
    subtitle: string;
    icon: string;
  }) => (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-medium text-slate-500">{title}</p>
          <p className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
            {value}
          </p>
          <p className="mt-1 text-xs text-slate-500">{subtitle}</p>
        </div>
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 text-xl">
          {icon}
        </div>
      </div>
    </div>
  );

  const ProgressBar = ({ value }: { value: number }) => (
    <div className="w-full">
      <div className="mb-1 flex justify-between text-xs text-slate-500">
        <span>Progreso</span>
        <span>{value}%</span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-slate-100">
        <div
          className="h-full rounded-full bg-indigo-600 transition-all"
          style={{ width: `${Math.min(100, Math.max(0, value))}%` }}
        />
      </div>
    </div>
  );

  const StatusBadge = ({ status }: { status?: string | null }) => {
    const colors: Record<string, string> = {
      active: "bg-emerald-50 text-emerald-700",
      completed: "bg-blue-50 text-blue-700",
      expired: "bg-amber-50 text-amber-700",
      cancelled: "bg-red-50 text-red-700",
      pendiente: "bg-amber-50 text-amber-700",
      en_curso: "bg-blue-50 text-blue-700",
      finalizado: "bg-emerald-50 text-emerald-700",
      incidencia: "bg-red-50 text-red-700",
      no_aplica: "bg-slate-100 text-slate-600",
    };

    return (
      <span
        className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${
          colors[status || ""] || "bg-slate-100 text-slate-600"
        }`}
      >
        {statusLabel(status)}
      </span>
    );
  };

  // ------------------------------------------------------
  // PANTALLA DE CARGA Y ERRORES
  // ------------------------------------------------------

  if (loading) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center bg-slate-50">
        <div className="text-center">
          <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-indigo-100 border-t-indigo-600" />
          <p className="mt-4 font-medium text-slate-600">
            Cargando seguimiento académico...
          </p>
        </div>
      </div>
    );
  }

  if (error && !authorized) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center bg-slate-50 p-6">
        <div className="max-w-md rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
          <div className="text-4xl">🔒</div>
          <h1 className="mt-4 text-xl font-bold text-slate-900">
            Acceso restringido
          </h1>
          <p className="mt-2 text-sm text-slate-500">{error}</p>
          <button
            onClick={() => loadData()}
            className="mt-5 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700"
          >
            Volver a intentar
          </button>
        </div>
      </div>
    );
  }

  // ======================================================
  // RENDER PRINCIPAL
  // ======================================================

  return (
    <main className="min-h-screen bg-slate-50 p-4 md:p-8">
      <div className="mx-auto max-w-[1600px] space-y-6">

        {/* CABECERA */}

        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          <div>
            <div className="flex items-center gap-2 text-sm font-semibold text-indigo-600">
              <span>MENTE ABIERTA</span>
              <span className="text-slate-300">/</span>
              <span>ADMINISTRACIÓN</span>
            </div>

            <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
              Seguimiento académico
            </h1>

            <p className="mt-1 text-sm text-slate-500">
              Control de matrículas, progreso, actividad, evaluaciones y FUNDAE.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              onClick={exportEnrollments}
              className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-100"
            >
              ↓ Exportar seguimiento
            </button>

            <button
              onClick={exportAttempts}
              className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-100"
            >
              ↓ Exportar evaluaciones
            </button>

            <button
              onClick={() => loadData(true)}
              disabled={refreshing}
              className="rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700 disabled:opacity-60"
            >
              {refreshing ? "Actualizando..." : "↻ Actualizar"}
            </button>
          </div>
        </div>

        {error && (
          <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
            {error}
          </div>
        )}

        {/* NAVEGACIÓN */}

        <div className="flex flex-wrap gap-2 border-b border-slate-200 pb-3">
          {[
            ["general", "Resumen general"],
            ["alumnos", "Alumnos"],
            ["matriculas", "Matrículas y cursos"],
            ["fundae", "Seguimiento FUNDAE"],
            ["tutorias", "Tutorías y documentos"],
          ].map(([key, label]) => (
            <button
              key={key}
              onClick={() => setActiveTab(key as any)}
              className={`rounded-xl px-4 py-2.5 text-sm font-semibold transition ${
                activeTab === key
                  ? "bg-indigo-600 text-white"
                  : "bg-white text-slate-600 hover:bg-slate-100"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {/* RESUMEN GENERAL */}

        {activeTab === "general" && (
          <div className="space-y-6">
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              <Metric
                title="Alumnos registrados"
                value={data.students.length}
                subtitle="Perfiles disponibles"
                icon="👥"
              />
              <Metric
                title="Matrículas activas"
                value={activeEnrollments.length}
                subtitle={`${completedEnrollments.length} completadas`}
                icon="📚"
              />
              <Metric
                title="Alumnos matriculados"
                value={new Set(data.enrollments.map((e) => e.user_id)).size}
                subtitle="Con al menos una matrícula"
                icon="🎓"
              />
              <Metric
                title="Cursos disponibles"
                value={data.courses.length}
                subtitle="Cursos registrados"
                icon="🗂️"
              />
              <Metric
                title="Intentos de evaluación"
                value={data.attempts.length}
                subtitle={`${passedAttempts.length} aprobados`}
                icon="📝"
              />
              <Metric
                title="Nota media"
                value={`${averageScore}%`}
                subtitle={`${failedAttempts.length} intentos no aprobados`}
                icon="📊"
              />
              <Metric
                title="Tiempo en sesiones de curso"
                value={formatDuration(courseTimeTotal)}
                subtitle="Según course_sessions"
                icon="⏱️"
              />
              <Metric
                title="Actividad en lecciones"
                value={formatDuration(lessonTimeTotal)}
                subtitle="Según lesson_activity_sessions"
                icon="⌛"
              />
            </div>

            <div className="grid gap-6 xl:grid-cols-2">
              {/* ESTADOS DE MATRÍCULA */}

              <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <h2 className="text-lg font-bold text-slate-900">
                  Estado de las matrículas
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Distribución según el estado actual.
                </p>

                <div className="mt-6 space-y-5">
                  {[
                    {
                      label: "Activas",
                      count: activeEnrollments.length,
                      color: "bg-emerald-500",
                    },
                    {
                      label: "Completadas",
                      count: completedEnrollments.length,
                      color: "bg-blue-500",
                    },
                    {
                      label: "Caducadas",
                      count: data.enrollments.filter(
                        (e) => e.status === "expired"
                      ).length,
                      color: "bg-amber-500",
                    },
                    {
                      label: "Canceladas",
                      count: data.enrollments.filter(
                        (e) => e.status === "cancelled"
                      ).length,
                      color: "bg-red-500",
                    },
                  ].map((item) => (
                    <div key={item.label}>
                      <div className="mb-2 flex justify-between text-sm">
                        <span className="font-medium text-slate-700">
                          {item.label}
                        </span>
                        <span className="font-bold text-slate-900">
                          {item.count}
                        </span>
                      </div>
                      <div className="h-2 rounded-full bg-slate-100">
                        <div
                          className={`h-2 rounded-full ${item.color}`}
                          style={{
                            width: `${
                              data.enrollments.length
                                ? (item.count / data.enrollments.length) * 100
                                : 0
                            }%`,
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* EVALUACIONES */}

              <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <h2 className="text-lg font-bold text-slate-900">
                  Resultados de evaluaciones
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Intentos registrados en los cuestionarios.
                </p>

                <div className="mt-6 grid grid-cols-2 gap-3">
                  <div className="rounded-xl bg-emerald-50 p-4">
                    <p className="text-sm text-emerald-700">Aprobados</p>
                    <p className="mt-2 text-3xl font-bold text-emerald-800">
                      {passedAttempts.length}
                    </p>
                  </div>

                  <div className="rounded-xl bg-red-50 p-4">
                    <p className="text-sm text-red-700">No aprobados</p>
                    <p className="mt-2 text-3xl font-bold text-red-800">
                      {failedAttempts.length}
                    </p>
                  </div>

                  <div className="rounded-xl bg-indigo-50 p-4">
                    <p className="text-sm text-indigo-700">Cuestionarios</p>
                    <p className="mt-2 text-3xl font-bold text-indigo-800">
                      {data.quizzes.length}
                    </p>
                  </div>

                  <div className="rounded-xl bg-slate-100 p-4">
                    <p className="text-sm text-slate-600">Nota media</p>
                    <p className="mt-2 text-3xl font-bold text-slate-800">
                      {averageScore}%
                    </p>
                  </div>
                </div>

                <button
                  onClick={exportAttempts}
                  className="mt-5 w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                >
                  Descargar resultados de evaluaciones
                </button>
              </section>
            </div>

            {/* FUNDAE */}

            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-lg font-bold text-slate-900">
                    Formación bonificada · FUNDAE
                  </h2>
                  <p className="mt-1 text-sm text-slate-500">
                    Resumen de las matrículas configuradas como FUNDAE.
                  </p>
                </div>

                <button
                  onClick={() => setActiveTab("fundae")}
                  className="rounded-xl bg-indigo-50 px-4 py-2 text-sm font-semibold text-indigo-700 hover:bg-indigo-100"
                >
                  Ver seguimiento FUNDAE →
                </button>
              </div>

              <div className="mt-5 grid gap-4 sm:grid-cols-3">
                <div>
                  <p className="text-sm text-slate-500">
                    Matrículas FUNDAE
                  </p>
                  <p className="mt-1 text-2xl font-bold text-slate-900">
                    {fundaeEnrollments.length}
                  </p>
                </div>

                <div>
                  <p className="text-sm text-slate-500">
                    Horas previstas
                  </p>
                  <p className="mt-1 text-2xl font-bold text-slate-900">
                    {fundaeHours.toLocaleString("es-ES")} h
                  </p>
                </div>

                <div>
                  <p className="text-sm text-slate-500">
                    Incidencias
                  </p>
                  <p className="mt-1 text-2xl font-bold text-red-600">
                    {
                      fundaeEnrollments.filter(
                        (e) => e.fundae_status === "incidencia"
                      ).length
                    }
                  </p>
                </div>
              </div>
            </section>

            {/* ÚLTIMAS MATRÍCULAS */}

            <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              <div className="border-b border-slate-100 p-5">
                <h2 className="font-bold text-slate-900">
                  Matrículas recientes
                </h2>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full min-w-[700px] text-left text-sm">
                  <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                    <tr>
                      <th className="px-5 py-3">Alumno</th>
                      <th className="px-5 py-3">Curso</th>
                      <th className="px-5 py-3">Fecha</th>
                      <th className="px-5 py-3">Estado</th>
                      <th className="px-5 py-3">Progreso</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {data.enrollments.slice(0, 8).map((enrollment) => (
                      <tr key={enrollment.id}>
                        <td className="px-5 py-4">
                          <p className="font-semibold text-slate-800">
                            {studentName(enrollment.user_id)}
                          </p>
                          <p className="text-xs text-slate-500">
                            {studentMap.get(enrollment.user_id)?.email || ""}
                          </p>
                        </td>
                        <td className="px-5 py-4 text-slate-600">
                          {courseName(enrollment.course_id)}
                        </td>
                        <td className="px-5 py-4 text-slate-600">
                          {formatDate(enrollment.created_at)}
                        </td>
                        <td className="px-5 py-4">
                          <StatusBadge status={enrollment.status} />
                        </td>
                        <td className="px-5 py-4">
                          <div className="w-32">
                            <ProgressBar
                              value={getEnrollmentProgress(enrollment.id)}
                            />
                          </div>
                        </td>
                      </tr>
                    ))}

                    {!data.enrollments.length && (
                      <tr>
                        <td
                          colSpan={5}
                          className="px-5 py-10 text-center text-slate-500"
                        >
                          Todavía no hay matrículas registradas.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </section>
          </div>
        )}

        {/* ALUMNOS */}

        {activeTab === "alumnos" && (
          <div className="space-y-5">
            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <h2 className="text-lg font-bold text-slate-900">
                Directorio de alumnos
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Selecciona un alumno para consultar su seguimiento completo.
              </p>

              <div className="mt-4">
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Buscar alumno por nombre o email..."
                  className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                />
              </div>

              <div className="mt-4 divide-y divide-slate-100">
                {uniqueStudents.map((student) => {
                  const enrollments = data.enrollments.filter(
                    (item) => item.user_id === student.id
                  );

                  const averageProgress = enrollments.length
                    ? Math.round(
                        enrollments.reduce(
                          (sum, item) =>
                            sum + getEnrollmentProgress(item.id),
                          0
                        ) / enrollments.length
                      )
                    : 0;

                  return (
                    <button
                      key={student.id}
                      onClick={() => setSelectedStudentId(student.id)}
                      className={`flex w-full flex-col justify-between gap-3 py-4 text-left transition hover:bg-slate-50 sm:flex-row sm:items-center ${
                        selectedStudentId === student.id ? "bg-indigo-50" : ""
                      }`}
                    >
                      <div>
                        <p className="font-semibold text-slate-900">
                          {student.nombre || "Alumno sin nombre"}
                        </p>
                        <p className="mt-1 text-sm text-slate-500">
                          {student.email || "Sin email"}
                        </p>
                        <p className="mt-1 text-xs text-slate-400">
                          {student.telefono || "Sin teléfono"}
                        </p>
                      </div>

                      <div className="flex items-center gap-5">
                        <div className="text-right">
                          <p className="text-xs text-slate-500">Matrículas</p>
                          <p className="font-bold text-slate-900">
                            {enrollments.length}
                          </p>
                        </div>
                        <div className="w-28">
                          <ProgressBar value={averageProgress} />
                        </div>
                        <span className="text-indigo-600">→</span>
                      </div>
                    </button>
                  );
                })}

                {!uniqueStudents.length && (
                  <p className="py-8 text-center text-sm text-slate-500">
                    No se han encontrado alumnos con esos criterios.
                  </p>
                )}
              </div>
            </section>

            {/* FICHA DEL ALUMNO */}

            {selectedStudent && (
              <section className="space-y-5 rounded-2xl border border-indigo-100 bg-white p-5 shadow-sm">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-indigo-600">
                      Ficha individual
                    </p>
                    <h2 className="mt-1 text-2xl font-bold text-slate-900">
                      {selectedStudent.nombre || "Alumno sin nombre"}
                    </h2>
                    <p className="mt-1 text-sm text-slate-500">
                      {selectedStudent.email || "Sin email"} ·{" "}
                      {selectedStudent.telefono || "Sin teléfono"}
                    </p>
                  </div>

                  <button
                    onClick={() => setSelectedStudentId("")}
                    className="rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-600 hover:bg-slate-50"
                  >
                    Cerrar ficha
                  </button>
                </div>

                <div className="grid gap-3 sm:grid-cols-3">
                  <Metric
                    title="Matrículas"
                    value={selectedEnrollments.length}
                    subtitle="Cursos asociados"
                    icon="📚"
                  />
                  <Metric
                    title="Lecciones completadas"
                    value={selectedEnrollments.reduce(
                      (sum, item) =>
                        sum + getEnrollmentCompletedLessons(item.id),
                      0
                    )}
                    subtitle="En todas sus matrículas"
                    icon="✅"
                  />
                  <Metric
                    title="Intentos de cuestionario"
                    value={selectedEnrollments.reduce(
                      (sum, item) =>
                        sum + getEnrollmentAttempts(item).length,
                      0
                    )}
                    subtitle="Evaluaciones realizadas"
                    icon="📝"
                  />
                </div>

                <div className="space-y-4">
                  <h3 className="font-bold text-slate-900">
                    Seguimiento por curso
                  </h3>

                  {selectedEnrollments.map((enrollment) => {
                    const attempts = getEnrollmentAttempts(enrollment);
                    const quizzes = getEnrollmentQuizzes(enrollment);

                    return (
                      <div
                        key={enrollment.id}
                        className="rounded-xl border border-slate-200 p-4"
                      >
                        <div className="flex flex-wrap justify-between gap-3">
                          <div>
                            <h4 className="font-bold text-slate-900">
                              {courseName(enrollment.course_id)}
                            </h4>
                            <p className="mt-1 text-xs text-slate-500">
                              Inicio: {formatDate(enrollment.start_date)} ·
                              Fin: {formatDate(enrollment.end_date)}
                            </p>
                          </div>

                          <StatusBadge status={enrollment.status} />
                        </div>

                        <div className="mt-5">
                          <ProgressBar
                            value={getEnrollmentProgress(enrollment.id)}
                          />
                        </div>

                        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                          <div>
                            <p className="text-xs text-slate-500">
                              Lecciones completadas
                            </p>
                            <p className="mt-1 font-bold text-slate-900">
                              {getEnrollmentCompletedLessons(enrollment.id)}
                            </p>
                          </div>
                          <div>
                            <p className="text-xs text-slate-500">
                              Tiempo en sesiones
                            </p>
                            <p className="mt-1 font-bold text-slate-900">
                              {formatDuration(
                                getCourseSessionSeconds(enrollment.id)
                              )}
                            </p>
                          </div>
                          <div>
                            <p className="text-xs text-slate-500">
                              Actividad en lecciones
                            </p>
                            <p className="mt-1 font-bold text-slate-900">
                              {formatDuration(
                                getLessonActivitySeconds(enrollment.id)
                              )}
                            </p>
                          </div>
                          <div>
                            <p className="text-xs text-slate-500">
                              Evaluaciones realizadas
                            </p>
                            <p className="mt-1 font-bold text-slate-900">
                              {attempts.length} / {quizzes.length} cuestionarios
                            </p>
                          </div>
                        </div>

                        {/* CUESTIONARIOS DEL CURSO */}

                        <div className="mt-5 border-t border-slate-100 pt-4">
                          <h5 className="mb-3 text-sm font-bold text-slate-800">
                            Evaluaciones
                          </h5>

                          {quizzes.length ? (
                            <div className="space-y-2">
                              {quizzes.map((quiz) => {
                                const quizAttempts = attempts
                                  .filter(
                                    (attempt) => attempt.quiz_id === quiz.id
                                  )
                                  .sort(
                                    (a, b) =>
                                      new Date(
                                        b.completed_at || b.started_at || 0
                                      ).getTime() -
                                      new Date(
                                        a.completed_at || a.started_at || 0
                                      ).getTime()
                                  );

                                return (
                                  <div
                                    key={quiz.id}
                                    className="rounded-lg bg-slate-50 p-3"
                                  >
                                    <div className="flex flex-wrap justify-between gap-2">
                                      <div>
                                        <p className="text-sm font-semibold text-slate-800">
                                          {quiz.title}
                                        </p>
                                        <p className="mt-1 text-xs text-slate-500">
                                          {quizAttempts.length} intentos ·{" "}
                                          {data.questionCounts[quiz.id] || 0} preguntas
                                        </p>
                                      </div>

                                      {quizAttempts.length > 0 && (
                                        <StatusBadge
                                          status={
                                            quizAttempts[0].passed
                                              ? "completed"
                                              : "incidencia"
                                          }
                                        />
                                      )}
                                    </div>

                                    {quizAttempts.length > 0 ? (
                                      <div className="mt-3 space-y-1">
                                        {quizAttempts.map((attempt, index) => (
                                          <div
                                            key={attempt.id}
                                            className="flex flex-wrap justify-between gap-2 text-xs text-slate-600"
                                          >
                                            <span>
                                              Intento {quizAttempts.length - index} ·{" "}
                                              {formatDateTime(
                                                attempt.completed_at
                                              )}
                                            </span>
                                            <span className="font-semibold">
                                              {attempt.score ?? "—"}% ·{" "}
                                              {attempt.passed
                                                ? "Aprobado"
                                                : "No aprobado"}
                                            </span>
                                          </div>
                                        ))}
                                      </div>
                                    ) : (
                                      <p className="mt-2 text-xs text-slate-500">
                                        Todavía no ha realizado este cuestionario.
                                      </p>
                                    )}
                                  </div>
                                );
                              })}
                            </div>
                          ) : (
                            <p className="text-sm text-slate-500">
                              Este curso no tiene cuestionarios registrados.
                            </p>
                          )}
                        </div>

                        {/* FUNDAE DEL CURSO */}

                        {enrollment.fundae_enabled && (
                          <div className="mt-4 rounded-xl border border-indigo-100 bg-indigo-50 p-4">
                            <h5 className="font-bold text-indigo-900">
                              Seguimiento FUNDAE
                            </h5>
                            <div className="mt-3 grid gap-3 sm:grid-cols-3">
                              <div>
                                <p className="text-xs text-indigo-700">
                                  Estado
                                </p>
                                <p className="mt-1 text-sm font-bold text-indigo-950">
                                  {statusLabel(enrollment.fundae_status)}
                                </p>
                              </div>
                              <div>
                                <p className="text-xs text-indigo-700">
                                  Horas previstas
                                </p>
                                <p className="mt-1 text-sm font-bold text-indigo-950">
                                  {enrollment.fundae_planned_hours ?? "—"}
                                </p>
                              </div>
                              <div>
                                <p className="text-xs text-indigo-700">
                                  Periodo
                                </p>
                                <p className="mt-1 text-sm font-bold text-indigo-950">
                                  {formatDate(enrollment.fundae_start_date)} -{" "}
                                  {formatDate(enrollment.fundae_end_date)}
                                </p>
                              </div>
                            </div>

                            {enrollment.fundae_tutor_observations && (
                              <p className="mt-3 text-sm text-indigo-900">
                                <strong>Observaciones:</strong>{" "}
                                {enrollment.fundae_tutor_observations}
                              </p>
                            )}
                          </div>
                        )}
                      </div>
                    );
                  })}

                  {!selectedEnrollments.length && (
                    <p className="text-sm text-slate-500">
                      Este alumno no tiene matrículas registradas.
                    </p>
                  )}
                </div>
              </section>
            )}
          </div>
        )}

        {/* MATRÍCULAS */}

        {activeTab === "matriculas" && (
          <div className="space-y-5">
            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <h2 className="text-lg font-bold text-slate-900">
                Filtros de seguimiento
              </h2>

              <div className="mt-4 grid gap-3 md:grid-cols-2 xl:grid-cols-4">
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Buscar alumno o curso..."
                  className="rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-indigo-500"
                />

                <select
                  value={courseFilter}
                  onChange={(e) => setCourseFilter(e.target.value)}
                  className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm"
                >
                  <option value="todos">Todos los cursos</option>
                  {data.courses.map((course) => (
                    <option key={course.id} value={course.id}>
                      {course.title}
                    </option>
                  ))}
                </select>

                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm"
                >
                  <option value="todos">Todos los estados</option>
                  <option value="active">Activas</option>
                  <option value="completed">Completadas</option>
                  <option value="expired">Caducadas</option>
                  <option value="cancelled">Canceladas</option>
                </select>

                <select
                  value={fundaeFilter}
                  onChange={(e) => setFundaeFilter(e.target.value)}
                  className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm"
                >
                  <option value="todos">FUNDAE: todos</option>
                  <option value="si">Con FUNDAE</option>
                  <option value="no">Sin FUNDAE</option>
                  <option value="pendiente">FUNDAE pendiente</option>
                  <option value="en_curso">FUNDAE en curso</option>
                  <option value="finalizado">FUNDAE finalizado</option>
                  <option value="incidencia">FUNDAE con incidencia</option>
                </select>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                <p className="text-sm text-slate-500">
                  {filteredEnrollments.length} matrículas encontradas
                </p>

                <button
                  onClick={() => {
                    setSearch("");
                    setCourseFilter("todos");
                    setStatusFilter("todos");
                    setFundaeFilter("todos");
                  }}
                  className="text-sm font-semibold text-indigo-600 hover:text-indigo-800"
                >
                  Limpiar filtros
                </button>
              </div>
            </section>

            <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[1150px] text-left text-sm">
                  <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                    <tr>
                      <th className="px-4 py-4">Alumno</th>
                      <th className="px-4 py-4">Curso</th>
                      <th className="px-4 py-4">Estado</th>
                      <th className="px-4 py-4">Progreso</th>
                      <th className="px-4 py-4">Sesiones curso</th>
                      <th className="px-4 py-4">Actividad lecciones</th>
                      <th className="px-4 py-4">FUNDAE</th>
                      <th className="px-4 py-4">Inicio</th>
                      <th className="px-4 py-4">Fin</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {filteredEnrollments.map((enrollment) => (
                      <tr
                        key={enrollment.id}
                        className="hover:bg-slate-50"
                      >
                        <td className="px-4 py-4">
                          <p className="font-semibold text-slate-900">
                            {studentName(enrollment.user_id)}
                          </p>
                          <p className="text-xs text-slate-500">
                            {studentMap.get(enrollment.user_id)?.email || ""}
                          </p>
                        </td>
                        <td className="px-4 py-4 text-slate-700">
                          {courseName(enrollment.course_id)}
                        </td>
                        <td className="px-4 py-4">
                          <StatusBadge status={enrollment.status} />
                        </td>
                        <td className="px-4 py-4">
                          <div className="w-32">
                            <ProgressBar
                              value={getEnrollmentProgress(enrollment.id)}
                            />
                          </div>
                        </td>
                        <td className="px-4 py-4 text-slate-700">
                          {formatDuration(
                            getCourseSessionSeconds(enrollment.id)
                          )}
                        </td>
                        <td className="px-4 py-4 text-slate-700">
                          {formatDuration(
                            getLessonActivitySeconds(enrollment.id)
                          )}
                        </td>
                        <td className="px-4 py-4">
                          {enrollment.fundae_enabled ? (
                            <StatusBadge
                              status={enrollment.fundae_status}
                            />
                          ) : (
                            <span className="text-xs text-slate-400">
                              No aplica
                            </span>
                          )}
                        </td>
                        <td className="px-4 py-4 text-slate-600">
                          {formatDate(enrollment.start_date)}
                        </td>
                        <td className="px-4 py-4 text-slate-600">
                          {formatDate(enrollment.end_date)}
                        </td>
                      </tr>
                    ))}

                    {!filteredEnrollments.length && (
                      <tr>
                        <td
                          colSpan={9}
                          className="px-4 py-12 text-center text-slate-500"
                        >
                          No hay matrículas que coincidan con los filtros.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </section>
          </div>
        )}

        {/* FUNDAE */}

        {activeTab === "fundae" && (
          <div className="space-y-5">
            <div className="grid gap-4 sm:grid-cols-3">
              <Metric
                title="Matrículas FUNDAE"
                value={fundaeEnrollments.length}
                subtitle="Formación bonificada"
                icon="🏢"
              />
              <Metric
                title="Horas previstas"
                value={`${fundaeHours.toLocaleString("es-ES")} h`}
                subtitle="Suma de horas planificadas"
                icon="⏱️"
              />
              <Metric
                title="Incidencias"
                value={
                  fundaeEnrollments.filter(
                    (item) => item.fundae_status === "incidencia"
                  ).length
                }
                subtitle="Requieren revisión"
                icon="⚠️"
              />
            </div>

            <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              <div className="border-b border-slate-100 p-5">
                <h2 className="text-lg font-bold text-slate-900">
                  Control de matrículas FUNDAE
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Datos de seguimiento disponibles en cada matrícula.
                </p>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full min-w-[1050px] text-left text-sm">
                  <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                    <tr>
                      <th className="px-4 py-4">Alumno</th>
                      <th className="px-4 py-4">Curso</th>
                      <th className="px-4 py-4">Estado FUNDAE</th>
                      <th className="px-4 py-4">Horas previstas</th>
                      <th className="px-4 py-4">Inicio FUNDAE</th>
                      <th className="px-4 py-4">Fin FUNDAE</th>
                      <th className="px-4 py-4">Progreso académico</th>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-slate-100">
                    {fundaeEnrollments.map((enrollment) => (
                      <tr key={enrollment.id}>
                        <td className="px-4 py-4 font-semibold text-slate-800">
                          {studentName(enrollment.user_id)}
                        </td>
                        <td className="px-4 py-4 text-slate-600">
                          {courseName(enrollment.course_id)}
                        </td>
                        <td className="px-4 py-4">
                          <StatusBadge status={enrollment.fundae_status} />
                        </td>
                        <td className="px-4 py-4 text-slate-700">
                          {enrollment.fundae_planned_hours ?? "—"} h
                        </td>
                        <td className="px-4 py-4 text-slate-600">
                          {formatDate(enrollment.fundae_start_date)}
                        </td>
                        <td className="px-4 py-4 text-slate-600">
                          {formatDate(enrollment.fundae_end_date)}
                        </td>
                        <td className="px-4 py-4">
                          <div className="w-32">
                            <ProgressBar
                              value={getEnrollmentProgress(enrollment.id)}
                            />
                          </div>
                        </td>
                      </tr>
                    ))}

                    {!fundaeEnrollments.length && (
                      <tr>
                        <td
                          colSpan={7}
                          className="px-4 py-12 text-center text-slate-500"
                        >
                          No hay matrículas configuradas con FUNDAE.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </section>

            <section className="rounded-2xl border border-amber-200 bg-amber-50 p-5">
              <h3 className="font-bold text-amber-900">
                Información importante sobre las horas
              </h3>
              <p className="mt-2 text-sm leading-6 text-amber-800">
                Este panel muestra las horas previstas de FUNDAE y los tiempos
                registrados por los temporizadores del LMS. No considera
                automáticamente que el tiempo de conexión equivalga a horas
                formativas justificables ni sustituye los controles y registros
                exigibles para la gestión de la formación bonificada.
              </p>
            </section>
          </div>
        )}

        {/* TUTORÍAS, OBSERVACIONES, INFORMES Y CERTIFICADOS */}

        {activeTab === "tutorias" && (
          <div className="space-y-5">
            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <h2 className="text-lg font-bold text-slate-900">Seguimiento individual</h2>
              <p className="mt-1 text-sm text-slate-500">
                Selecciona una matrícula para registrar tutorías, observaciones y emitir documentos.
              </p>
              <select
                value={selectedEnrollmentId}
                onChange={(e) => setSelectedEnrollmentId(e.target.value)}
                className="mt-4 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm"
              >
                <option value="">Selecciona alumno y matrícula...</option>
                {data.enrollments.map((item) => (
                  <option key={item.id} value={item.id}>
                    {studentName(item.user_id)} · {courseName(item.course_id)}
                    {item.fundae_enabled ? " · FUNDAE" : ""}
                  </option>
                ))}
              </select>
              {selectedEnrollment && (
                <div className="mt-4 grid gap-3 rounded-xl bg-indigo-50 p-4 sm:grid-cols-3">
                  <div><p className="text-xs text-indigo-700">Alumno/a</p><p className="font-semibold text-indigo-950">{selectedEnrollmentStudent?.nombre || selectedEnrollmentStudent?.email}</p></div>
                  <div><p className="text-xs text-indigo-700">Curso</p><p className="font-semibold text-indigo-950">{courseName(selectedEnrollment.course_id)}</p></div>
                  <div><p className="text-xs text-indigo-700">Progreso</p><p className="font-semibold text-indigo-950">{getEnrollmentProgress(selectedEnrollment.id)}%</p></div>
                </div>
              )}
            </section>

            {selectedEnrollment && (
              <>
                <div className="grid gap-5 xl:grid-cols-2">
                  <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                    <h3 className="font-bold text-slate-900">Registrar tutoría</h3>
                    <div className="mt-4 grid gap-3 sm:grid-cols-2">
                      <label className="text-sm text-slate-600">Fecha y hora
                        <input type="datetime-local" value={tutoriaForm.fecha} onChange={(e) => setTutoriaForm({...tutoriaForm, fecha:e.target.value})} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2"/>
                      </label>
                      <label className="text-sm text-slate-600">Duración (minutos)
                        <input type="number" min="0" value={tutoriaForm.duracion_minutos} onChange={(e) => setTutoriaForm({...tutoriaForm, duracion_minutos:e.target.value})} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2"/>
                      </label>
                      <label className="text-sm text-slate-600">Modalidad
                        <select value={tutoriaForm.modalidad} onChange={(e) => setTutoriaForm({...tutoriaForm, modalidad:e.target.value})} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2">
                          <option value="online">Online</option><option value="telefono">Teléfono</option><option value="presencial">Presencial</option><option value="email">Email</option><option value="otra">Otra</option>
                        </select>
                      </label>
                      <label className="text-sm text-slate-600">Motivo
                        <input value={tutoriaForm.motivo} onChange={(e) => setTutoriaForm({...tutoriaForm, motivo:e.target.value})} placeholder="Motivo de la tutoría" className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2"/>
                      </label>
                    </div>
                    <label className="mt-3 block text-sm text-slate-600">Contenido de la tutoría *
                      <textarea value={tutoriaForm.contenido} onChange={(e) => setTutoriaForm({...tutoriaForm, contenido:e.target.value})} rows={4} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2" placeholder="Temas tratados, dudas resueltas, orientación..."/>
                    </label>
                    <label className="mt-3 block text-sm text-slate-600">Acuerdos y próximos pasos
                      <textarea value={tutoriaForm.acuerdos} onChange={(e) => setTutoriaForm({...tutoriaForm, acuerdos:e.target.value})} rows={2} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2"/>
                    </label>
                    <label className="mt-3 block text-sm text-slate-600">Resultado
                      <textarea value={tutoriaForm.resultado} onChange={(e) => setTutoriaForm({...tutoriaForm, resultado:e.target.value})} rows={2} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2"/>
                    </label>
                    <button disabled={savingRecord || !tutoriaForm.contenido.trim()} onClick={saveTutoria} className="mt-4 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white disabled:opacity-50">
                      {savingRecord ? "Guardando..." : "Guardar tutoría"}
                    </button>
                  </section>

                  <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                    <h3 className="font-bold text-slate-900">Añadir observación</h3>
                    <label className="mt-4 block text-sm text-slate-600">Tipo
                      <select value={observacionForm.tipo} onChange={(e) => setObservacionForm({...observacionForm, tipo:e.target.value})} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2">
                        <option value="seguimiento">Seguimiento</option><option value="academica">Académica</option><option value="asistencia">Asistencia</option><option value="incidencia">Incidencia</option><option value="comunicacion">Comunicación</option><option value="acuerdo">Acuerdo</option><option value="otra">Otra</option>
                      </select>
                    </label>
                    <label className="mt-3 block text-sm text-slate-600">Observación *
                      <textarea value={observacionForm.observacion} onChange={(e) => setObservacionForm({...observacionForm, observacion:e.target.value})} rows={7} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2" placeholder="Anota la observación de seguimiento..."/>
                    </label>
                    <label className="mt-3 flex items-center gap-2 text-sm text-slate-600">
                      <input type="checkbox" checked={observacionForm.privada} onChange={(e) => setObservacionForm({...observacionForm, privada:e.target.checked})}/>
                      Observación interna (no aparece en documentos emitidos)
                    </label>
                    <button disabled={savingRecord || !observacionForm.observacion.trim()} onClick={saveObservacion} className="mt-4 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white disabled:opacity-50">
                      {savingRecord ? "Guardando..." : "Guardar observación"}
                    </button>
                  </section>
                </div>

                <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                  <h3 className="font-bold text-slate-900">Historial de tutorías y observaciones</h3>
                  <div className="mt-4 grid gap-5 lg:grid-cols-2">
                    <div>
                      <h4 className="mb-2 text-sm font-semibold text-slate-700">Tutorías ({data.tutorias.filter(x => x.enrollment_id === selectedEnrollment.id).length})</h4>
                      <div className="space-y-3">
                        {data.tutorias.filter(x => x.enrollment_id === selectedEnrollment.id).map(item => (
                          <article key={item.id} className="rounded-xl bg-slate-50 p-3">
                            <div className="flex flex-wrap justify-between gap-2"><strong className="text-sm">{formatDateTime(item.fecha)}</strong><span className="text-xs text-slate-500">{item.modalidad} · {item.duracion_minutos || 0} min</span></div>
                            {item.motivo && <p className="mt-1 text-xs text-slate-500">Motivo: {item.motivo}</p>}
                            <p className="mt-2 whitespace-pre-wrap text-sm text-slate-700">{item.contenido}</p>
                            {item.acuerdos && <p className="mt-2 text-sm text-slate-600"><strong>Acuerdos:</strong> {item.acuerdos}</p>}
                            {item.resultado && <p className="mt-1 text-sm text-slate-600"><strong>Resultado:</strong> {item.resultado}</p>}
                          </article>
                        ))}
                        {!data.tutorias.some(x => x.enrollment_id === selectedEnrollment.id) && <p className="text-sm text-slate-400">Todavía no hay tutorías registradas.</p>}
                      </div>
                    </div>
                    <div>
                      <h4 className="mb-2 text-sm font-semibold text-slate-700">Observaciones ({data.observaciones.filter(x => x.enrollment_id === selectedEnrollment.id).length})</h4>
                      <div className="space-y-3">
                        {data.observaciones.filter(x => x.enrollment_id === selectedEnrollment.id).map(item => (
                          <article key={item.id} className="rounded-xl bg-slate-50 p-3">
                            <div className="flex flex-wrap justify-between gap-2"><strong className="text-sm">{statusLabel(item.tipo)}</strong><span className="text-xs text-slate-500">{formatDateTime(item.fecha)} · {item.privada ? "Interna" : "Compartible"}</span></div>
                            <p className="mt-2 whitespace-pre-wrap text-sm text-slate-700">{item.observacion}</p>
                          </article>
                        ))}
                        {!data.observaciones.some(x => x.enrollment_id === selectedEnrollment.id) && <p className="text-sm text-slate-400">Todavía no hay observaciones registradas.</p>}
                      </div>
                    </div>
                  </div>
                </section>

                <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                  <h3 className="font-bold text-slate-900">Informes y certificados</h3>
                  <p className="mt-1 text-sm text-slate-500">Los documentos se registran en el historial y se abren en una ventana imprimible. Desde el diálogo del navegador puedes elegir «Guardar como PDF».</p>
                  <input value={documentTitle} onChange={(e) => setDocumentTitle(e.target.value)} placeholder="Título personalizado (opcional)" className="mt-4 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm"/>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <button disabled={savingRecord} onClick={() => createFundaeDocument("informe")} className="rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white disabled:opacity-50">Generar informe de seguimiento</button>
                    <button disabled={savingRecord || (selectedEnrollment.status !== "completed" && getEnrollmentProgress(selectedEnrollment.id) < 100)} onClick={() => createFundaeDocument("certificado")} className="rounded-xl border border-indigo-200 bg-indigo-50 px-4 py-2.5 text-sm font-semibold text-indigo-800 disabled:cursor-not-allowed disabled:opacity-40">Emitir certificado de aprovechamiento</button>
                  </div>
                  <p className="mt-2 text-xs text-slate-400">El certificado solo se habilita si la matrícula figura como completada o el progreso académico alcanza el 100 %. Revisa siempre los requisitos aplicables antes de utilizarlo como justificante oficial.</p>
                  <div className="mt-5 border-t border-slate-100 pt-4">
                    <h4 className="text-sm font-semibold text-slate-700">Documentos emitidos</h4>
                    <div className="mt-3 space-y-2">
                      {data.documentos.filter(x => x.enrollment_id === selectedEnrollment.id).map(doc => (
                        <div key={doc.id} className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-slate-50 p-3">
                          <div><p className="text-sm font-semibold text-slate-800">{doc.titulo}</p><p className="text-xs text-slate-500">{doc.tipo === "informe" ? "Informe" : "Certificado"} · {doc.numero_documento || "Sin número"} · {formatDate(doc.fecha_emision)} · {statusLabel(doc.estado)}</p></div>
                          <button onClick={() => {
                            const payload = doc.datos_documento || {};
                            const win = window.open("", "_blank");
                            if (!win) { setError("Permite las ventanas emergentes para abrir el documento."); return; }
                            win.document.write(`<html lang="es"><head><meta charset="utf-8"/><title>${escapeHtml(doc.titulo)}</title><style>body{font-family:Arial;margin:40px;color:#172033;line-height:1.5}h1,h2{color:#312e81} .muted{color:#64748b;font-size:12px}</style></head><body><p class="muted">ACADEMIA MENTE ABIERTA</p><h1>${escapeHtml(doc.titulo)}</h1><p class="muted">${escapeHtml(doc.numero_documento)} · ${escapeHtml(formatDate(doc.fecha_emision))}</p><h2>${escapeHtml(payload.alumno || "")}</h2><p>Curso: ${escapeHtml(payload.curso || "")}</p><p>Progreso: ${escapeHtml(payload.progreso ?? 0)}%</p><p>Estado matrícula: ${escapeHtml(payload.estado_matricula || "")}</p><p>Horas previstas: ${escapeHtml(payload.horas_previstas ?? "—")}</p><p>Lecciones completadas: ${escapeHtml(payload.lecciones_completadas ?? 0)}</p><p>Tiempo registrado: ${escapeHtml(payload.tiempo_sesiones || "")}</p><p class="muted">Documento recuperado del historial. Imprime o guarda como PDF desde el navegador.</p></body></html>`);
                            win.document.close(); win.focus(); setTimeout(() => win.print(), 400);
                          }} className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700">Abrir / imprimir</button>
                        </div>
                      ))}
                      {!data.documentos.some(x => x.enrollment_id === selectedEnrollment.id) && <p className="text-sm text-slate-400">Todavía no se han emitido documentos para esta matrícula.</p>}
                    </div>
                  </div>
                </section>
              </>
            )}
          </div>
        )}

        {/* INFORMACIÓN SOBRE LOS DATOS */}

        <footer className="border-t border-slate-200 pt-4 text-xs leading-5 text-slate-400">
          Academia Mente Abierta · Panel de seguimiento académico.
          Los datos se consultan desde las matrículas, el progreso de lecciones,
          las sesiones, los cuestionarios, tutorías, observaciones y documentos FUNDAE.
        </footer>
      </div>
    </main>
  );
}
