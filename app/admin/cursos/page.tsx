
"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { supabase } from "@/lib/supabase";

type Categoria = "academia" | "terapia";
type EstadoCurso = "draft" | "published" | "archived";

type Curso = {
  id: string;
  title: string;
  slug: string;
  description: string | null;
  image_url: string | null;
  objectives: string | null;
  duration_hours: number | null;
  classroom_url: string | null;
  category: Categoria;
  status: EstadoCurso;
  created_at: string;
  stripe_course_key: string | null;
  stripe_payment_url: string | null;
  stripe_product_id: string | null;
  stripe_price_id_unico: string | null;
  stripe_price_id_mensual: string | null;
  stripe_price_id_estandar: string | null;
  stripe_price_id_premium: string | null;
  creado_desde_admin: boolean;
};

type FormularioCurso = {
  title: string;
  slug: string;
  description: string;
  image_url: string;
  objectives: string;
  duration_hours: string;
  classroom_url: string;
  category: Categoria;
  status: EstadoCurso;
  stripe_course_key: string;
  stripe_payment_url: string;
  stripe_product_id: string;
  stripe_price_id_unico: string;
  stripe_price_id_mensual: string;
  stripe_price_id_estandar: string;
  stripe_price_id_premium: string;
};

const formularioInicial: FormularioCurso = {
  title: "",
  slug: "",
  description: "",
  image_url: "",
  objectives: "",
  duration_hours: "",
  classroom_url: "",
  category: "academia",
  status: "draft",
  stripe_course_key: "",
  stripe_payment_url: "",
  stripe_product_id: "",
  stripe_price_id_unico: "",
  stripe_price_id_mensual: "",
  stripe_price_id_estandar: "",
  stripe_price_id_premium: "",
};

const categorias: { value: Categoria; label: string }[] = [
  { value: "academia", label: "Academia" },
  { value: "terapia", label: "Terapia Ocupacional" },
];

function generarSlug(texto: string) {
  return texto
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function campoOpcional(valor: string) {
  return valor.trim() || null;
}

export default function AdminCursos() {
  const [cursos, setCursos] = useState<Curso[]>([]);
  const [cargando, setCargando] = useState(true);
  const [guardando, setGuardando] = useState(false);
  const [error, setError] = useState("");
  const [mensaje, setMensaje] = useState("");

  const [formulario, setFormulario] =
    useState<FormularioCurso>(formularioInicial);

  const [cursoEditando, setCursoEditando] = useState<Curso | null>(null);
  const [mostrarFormulario, setMostrarFormulario] = useState(false);

  const [busqueda, setBusqueda] = useState("");
  const [filtroCategoria, setFiltroCategoria] = useState("todas");
  const [filtroEstado, setFiltroEstado] = useState("todos");

  // ==========================================
  // CARGAR CURSOS
  // ==========================================

  const cargarCursos = useCallback(async () => {
    setCargando(true);
    setError("");

    try {
      const { data, error } = await supabase
        .from("courses")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) throw error;

      const cursosCargados: Curso[] = (data ?? []).map((c: any) => ({
        id: c.id,
        title: c.title ?? "",
        slug: c.slug ?? "",
        description: c.description ?? null,
        image_url: c.image_url ?? null,
        objectives: c.objectives ?? null,
        duration_hours:
          c.duration_hours !== null ? Number(c.duration_hours) : null,
        classroom_url: c.classroom_url ?? null,
        category: c.category as Categoria,
        status: c.status as EstadoCurso,
        created_at: c.created_at,
        stripe_course_key: c.stripe_course_key ?? null,
        stripe_payment_url: c.stripe_payment_url ?? null,
        stripe_product_id: c.stripe_product_id ?? null,
        stripe_price_id_unico: c.stripe_price_id_unico ?? null,
        stripe_price_id_mensual: c.stripe_price_id_mensual ?? null,
        stripe_price_id_estandar: c.stripe_price_id_estandar ?? null,
        stripe_price_id_premium: c.stripe_price_id_premium ?? null,
        creado_desde_admin: c.creado_desde_admin ?? false,
      }));

      setCursos(cursosCargados);
    } catch (err: any) {
      console.error("Error cargando cursos:", err);
      setError(err.message || "No se pudieron cargar los cursos.");
    } finally {
      setCargando(false);
    }
  }, []);

  useEffect(() => {
    cargarCursos();
  }, [cargarCursos]);

  // ==========================================
  // CAMBIOS EN EL FORMULARIO
  // ==========================================

  function actualizarCampo<K extends keyof FormularioCurso>(
    campo: K,
    valor: FormularioCurso[K]
  ) {
    setFormulario((actual) => ({
      ...actual,
      [campo]: valor,
    }));
  }

  function nuevoCurso() {
    setCursoEditando(null);
    setFormulario(formularioInicial);
    setError("");
    setMensaje("");
    setMostrarFormulario(true);
  }

  // ==========================================
  // EDITAR CURSO
  // ==========================================

  function editarCurso(curso: Curso) {
    setCursoEditando(curso);

    setFormulario({
      title: curso.title ?? "",
      slug: curso.slug ?? "",
      description: curso.description ?? "",
      image_url: curso.image_url ?? "",
      objectives: curso.objectives ?? "",
      duration_hours:
        curso.duration_hours !== null
          ? String(curso.duration_hours)
          : "",
      classroom_url: curso.classroom_url ?? "",
      category: curso.category,
      status: curso.status,
      stripe_course_key: curso.stripe_course_key ?? "",
      stripe_payment_url: curso.stripe_payment_url ?? "",
      stripe_product_id: curso.stripe_product_id ?? "",
      stripe_price_id_unico: curso.stripe_price_id_unico ?? "",
      stripe_price_id_mensual: curso.stripe_price_id_mensual ?? "",
      stripe_price_id_estandar: curso.stripe_price_id_estandar ?? "",
      stripe_price_id_premium: curso.stripe_price_id_premium ?? "",
    });

    setError("");
    setMensaje("");
    setMostrarFormulario(true);

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // ==========================================
  // GUARDAR CURSO
  // ==========================================

  async function guardarCurso(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setGuardando(true);
    setError("");
    setMensaje("");

    try {
      if (!formulario.title.trim()) {
        throw new Error("Debes introducir el título del curso.");
      }

      const slug = formulario.slug.trim()
        ? generarSlug(formulario.slug)
        : generarSlug(formulario.title);

      if (!slug) {
        throw new Error("No se ha podido generar el slug del curso.");
      }

      const duracion = formulario.duration_hours.trim()
        ? Number(formulario.duration_hours)
        : null;

      if (
        duracion !== null &&
        (!Number.isFinite(duracion) || duracion < 0)
      ) {
        throw new Error("La duración debe ser un número válido.");
      }

      const datosCurso = {
        title: formulario.title.trim(),
        slug,
        description: campoOpcional(formulario.description),
        image_url: campoOpcional(formulario.image_url),
        objectives: campoOpcional(formulario.objectives),
        duration_hours: duracion,
        classroom_url: campoOpcional(formulario.classroom_url),
        category: formulario.category,
        status: formulario.status,
        stripe_course_key: campoOpcional(formulario.stripe_course_key),
        stripe_payment_url: campoOpcional(formulario.stripe_payment_url),
        stripe_product_id: campoOpcional(formulario.stripe_product_id),
        stripe_price_id_unico: campoOpcional(
          formulario.stripe_price_id_unico
        ),
        stripe_price_id_mensual: campoOpcional(
          formulario.stripe_price_id_mensual
        ),
        stripe_price_id_estandar: campoOpcional(
          formulario.stripe_price_id_estandar
        ),
        stripe_price_id_premium: campoOpcional(
          formulario.stripe_price_id_premium
        ),
        actualizado_en: undefined,
      };

      // Se elimina el campo auxiliar para no enviarlo a Supabase.
      const { actualizado_en, ...datosParaGuardar } = datosCurso;

      if (cursoEditando) {
        const { error } = await supabase
          .from("courses")
          .update(datosParaGuardar)
          .eq("id", cursoEditando.id);

        if (error) throw error;

        setMensaje("Curso actualizado correctamente.");
      } else {
        const { error } = await supabase
          .from("courses")
          .insert({
            ...datosParaGuardar,
            creado_desde_admin: true,
          });

        if (error) throw error;

        setMensaje("Curso creado correctamente.");
      }

      setMostrarFormulario(false);
      setCursoEditando(null);
      setFormulario(formularioInicial);

      await cargarCursos();
    } catch (err: any) {
      console.error("Error guardando curso:", err);
      setError(err.message || "No se pudo guardar el curso.");
    } finally {
      setGuardando(false);
    }
  }

  // ==========================================
  // CAMBIAR PUBLICACIÓN
  // ==========================================

  async function cambiarPublicacion(curso: Curso) {
    setError("");
    setMensaje("");

    const nuevoEstado: EstadoCurso =
      curso.status === "published" ? "draft" : "published";

    const confirmar = window.confirm(
      nuevoEstado === "published"
        ? `¿Quieres publicar "${curso.title}"?`
        : `¿Quieres retirar "${curso.title}" de la publicación?`
    );

    if (!confirmar) return;

    try {
      const { error } = await supabase
        .from("courses")
        .update({ status: nuevoEstado })
        .eq("id", curso.id);

      if (error) throw error;

      setMensaje(
        nuevoEstado === "published"
          ? "Curso publicado correctamente."
          : "Curso pasado a borrador."
      );

      await cargarCursos();
    } catch (err: any) {
      console.error("Error cambiando publicación:", err);
      setError(err.message || "No se pudo cambiar el estado del curso.");
    }
  }

  // ==========================================
  // ARCHIVAR CURSO
  // ==========================================

  async function archivarCurso(curso: Curso) {
    const confirmar = window.confirm(
      `¿Quieres archivar "${curso.title}"?`
    );

    if (!confirmar) return;

    try {
      const { error } = await supabase
        .from("courses")
        .update({ status: "archived" })
        .eq("id", curso.id);

      if (error) throw error;

      setMensaje("Curso archivado correctamente.");
      await cargarCursos();
    } catch (err: any) {
      setError(err.message || "No se pudo archivar el curso.");
    }
  }

  // ==========================================
  // ELIMINAR CURSO
  // ==========================================

  async function eliminarCurso(curso: Curso) {
    const confirmar = window.confirm(
      `¿Estás seguro de que quieres eliminar "${curso.title}"? Esta acción no se puede deshacer.`
    );

    if (!confirmar) return;

    try {
      const { error } = await supabase
        .from("courses")
        .delete()
        .eq("id", curso.id);

      if (error) throw error;

      setMensaje("Curso eliminado correctamente.");
      await cargarCursos();
    } catch (err: any) {
      console.error("Error eliminando curso:", err);
      setError(err.message || "No se pudo eliminar el curso.");
    }
  }

  // ==========================================
  // FILTRAR CURSOS
  // ==========================================

  const cursosFiltrados = useMemo(() => {
    return cursos.filter((curso) => {
      const texto = busqueda.toLowerCase().trim();

      const coincideBusqueda =
        !texto ||
        curso.title.toLowerCase().includes(texto) ||
        curso.slug.toLowerCase().includes(texto) ||
        (curso.description ?? "").toLowerCase().includes(texto);

      const coincideCategoria =
        filtroCategoria === "todas" ||
        curso.category === filtroCategoria;

      const coincideEstado =
        filtroEstado === "todos" || curso.status === filtroEstado;

      return (
        coincideBusqueda &&
        coincideCategoria &&
        coincideEstado
      );
    });
  }, [cursos, busqueda, filtroCategoria, filtroEstado]);

  const totalPublicados = cursos.filter(
    (c) => c.status === "published"
  ).length;

  const totalBorradores = cursos.filter(
    (c) => c.status === "draft"
  ).length;

  const totalArchivados = cursos.filter(
    (c) => c.status === "archived"
  ).length;

  // ==========================================
  // INTERFAZ
  // ==========================================

  return (
    <main className="min-h-screen bg-slate-50 p-4 md:p-8">
      <div className="mx-auto max-w-7xl">

        {/* CABECERA */}

        <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-center">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">
              Gestión de cursos
            </h1>
            <p className="mt-2 text-sm text-slate-500">
              Administra todos los cursos de Academia Mente Abierta.
            </p>
          </div>

          <button
            type="button"
            onClick={nuevoCurso}
            className="rounded-xl bg-indigo-600 px-6 py-3 font-semibold text-white shadow-sm transition hover:bg-indigo-700"
          >
            + Crear curso
          </button>
        </div>

        {/* MENSAJES */}

        {error && (
          <div className="mb-5 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
            {error}
          </div>
        )}

        {mensaje && (
          <div className="mb-5 rounded-xl border border-green-200 bg-green-50 p-4 text-sm text-green-700">
            {mensaje}
          </div>
        )}

        {/* RESUMEN */}

        <div className="mb-8 grid grid-cols-2 gap-4 md:grid-cols-4">
          <div className="rounded-2xl bg-white p-5 shadow-sm">
            <p className="text-sm text-slate-500">Total de cursos</p>
            <p className="mt-2 text-3xl font-bold text-slate-900">
              {cursos.length}
            </p>
          </div>

          <div className="rounded-2xl bg-white p-5 shadow-sm">
            <p className="text-sm text-slate-500">Publicados</p>
            <p className="mt-2 text-3xl font-bold text-green-600">
              {totalPublicados}
            </p>
          </div>

          <div className="rounded-2xl bg-white p-5 shadow-sm">
            <p className="text-sm text-slate-500">Borradores</p>
            <p className="mt-2 text-3xl font-bold text-amber-600">
              {totalBorradores}
            </p>
          </div>

          <div className="rounded-2xl bg-white p-5 shadow-sm">
            <p className="text-sm text-slate-500">Archivados</p>
            <p className="mt-2 text-3xl font-bold text-slate-500">
              {totalArchivados}
            </p>
          </div>
        </div>

        {/* FORMULARIO */}

        {mostrarFormulario && (
          <section className="mb-8 rounded-2xl bg-white p-6 shadow-sm">
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-xl font-bold text-slate-900">
                {cursoEditando ? "Editar curso" : "Crear nuevo curso"}
              </h2>

              <button
                type="button"
                onClick={() => {
                  setMostrarFormulario(false);
                  setCursoEditando(null);
                  setFormulario(formularioInicial);
                  setError("");
                }}
                className="rounded-lg px-3 py-2 text-sm text-slate-500 hover:bg-slate-100"
              >
                Cerrar ✕
              </button>
            </div>

            <form onSubmit={guardarCurso} className="space-y-6">

              <div className="grid gap-5 md:grid-cols-2">

                {/* TÍTULO */}

                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-700">
                    Título del curso *
                  </label>
                  <input
                    required
                    value={formulario.title}
                    onChange={(e) =>
                      actualizarCampo("title", e.target.value)
                    }
                    className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-indigo-500"
                    placeholder="Nombre del curso"
                  />
                </div>

                {/* SLUG */}

                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-700">
                    Slug
                  </label>
                  <input
                    value={formulario.slug}
                    onChange={(e) =>
                      actualizarCampo("slug", e.target.value)
                    }
                    className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-indigo-500"
                    placeholder="nombre-del-curso"
                  />
                </div>

                {/* CATEGORÍA */}

                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-700">
                    Categoría *
                  </label>
                  <select
                    value={formulario.category}
                    onChange={(e) =>
                      actualizarCampo(
                        "category",
                        e.target.value as Categoria
                      )
                    }
                    className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3"
                  >
                    {categorias.map((categoria) => (
                      <option
                        key={categoria.value}
                        value={categoria.value}
                      >
                        {categoria.label}
                      </option>
                    ))}
                  </select>
                </div>

                {/* ESTADO */}

                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-700">
                    Estado *
                  </label>
                  <select
                    value={formulario.status}
                    onChange={(e) =>
                      actualizarCampo(
                        "status",
                        e.target.value as EstadoCurso
                      )
                    }
                    className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3"
                  >
                    <option value="draft">Borrador</option>
                    <option value="published">Publicado</option>
                    <option value="archived">Archivado</option>
                  </select>
                </div>

                {/* DURACIÓN */}

                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-700">
                    Duración en horas
                  </label>
                  <input
                    type="number"
                    min="0"
                    step="0.5"
                    value={formulario.duration_hours}
                    onChange={(e) =>
                      actualizarCampo("duration_hours", e.target.value)
                    }
                    className="w-full rounded-xl border border-slate-300 px-4 py-3"
                    placeholder="Ej. 20"
                  />
                </div>

                {/* IMAGEN */}

                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-700">
                    URL de la imagen
                  </label>
                  <input
                    value={formulario.image_url}
                    onChange={(e) =>
                      actualizarCampo("image_url", e.target.value)
                    }
                    className="w-full rounded-xl border border-slate-300 px-4 py-3"
                    placeholder="https://..."
                  />
                </div>

                {/* AULA */}

                <div className="md:col-span-2">
                  <label className="mb-2 block text-sm font-semibold text-slate-700">
                    URL del aula virtual
                  </label>
                  <input
                    value={formulario.classroom_url}
                    onChange={(e) =>
                      actualizarCampo("classroom_url", e.target.value)
                    }
                    className="w-full rounded-xl border border-slate-300 px-4 py-3"
                    placeholder="https://..."
                  />
                </div>

                {/* DESCRIPCIÓN */}

                <div className="md:col-span-2">
                  <label className="mb-2 block text-sm font-semibold text-slate-700">
                    Descripción
                  </label>
                  <textarea
                    rows={4}
                    value={formulario.description}
                    onChange={(e) =>
                      actualizarCampo("description", e.target.value)
                    }
                    className="w-full rounded-xl border border-slate-300 px-4 py-3"
                    placeholder="Descripción del curso..."
                  />
                </div>

                {/* OBJETIVOS */}

                <div className="md:col-span-2">
                  <label className="mb-2 block text-sm font-semibold text-slate-700">
                    Objetivos
                  </label>
                  <textarea
                    rows={4}
                    value={formulario.objectives}
                    onChange={(e) =>
                      actualizarCampo("objectives", e.target.value)
                    }
                    className="w-full rounded-xl border border-slate-300 px-4 py-3"
                    placeholder="Objetivos del curso..."
                  />
                </div>
              </div>

              {/* STRIPE */}

              <div className="border-t border-slate-200 pt-6">
                <h3 className="mb-4 text-lg font-bold text-slate-900">
                  Configuración de pagos
                </h3>

                <div className="grid gap-5 md:grid-cols-2">

                  <div>
                    <label className="mb-2 block text-sm font-semibold text-slate-700">
                      Stripe course key
                    </label>
                    <input
                      value={formulario.stripe_course_key}
                      onChange={(e) =>
                        actualizarCampo("stripe_course_key", e.target.value)
                      }
                      className="w-full rounded-xl border border-slate-300 px-4 py-3"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-semibold text-slate-700">
                      Stripe payment URL
                    </label>
                    <input
                      value={formulario.stripe_payment_url}
                      onChange={(e) =>
                        actualizarCampo("stripe_payment_url", e.target.value)
                      }
                      className="w-full rounded-xl border border-slate-300 px-4 py-3"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-semibold text-slate-700">
                      Stripe product ID
                    </label>
                    <input
                      value={formulario.stripe_product_id}
                      onChange={(e) =>
                        actualizarCampo("stripe_product_id", e.target.value)
                      }
                      className="w-full rounded-xl border border-slate-300 px-4 py-3"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-semibold text-slate-700">
                      Stripe Price ID - Pago único
                    </label>
                    <input
                      value={formulario.stripe_price_id_unico}
                      onChange={(e) =>
                        actualizarCampo(
                          "stripe_price_id_unico",
                          e.target.value
                        )
                      }
                      className="w-full rounded-xl border border-slate-300 px-4 py-3"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-semibold text-slate-700">
                      Stripe Price ID - Mensual
                    </label>
                    <input
                      value={formulario.stripe_price_id_mensual}
                      onChange={(e) =>
                        actualizarCampo(
                          "stripe_price_id_mensual",
                          e.target.value
                        )
                      }
                      className="w-full rounded-xl border border-slate-300 px-4 py-3"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-semibold text-slate-700">
                      Stripe Price ID - Estándar
                    </label>
                    <input
                      value={formulario.stripe_price_id_estandar}
                      onChange={(e) =>
                        actualizarCampo(
                          "stripe_price_id_estandar",
                          e.target.value
                        )
                      }
                      className="w-full rounded-xl border border-slate-300 px-4 py-3"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-semibold text-slate-700">
                      Stripe Price ID - Premium
                    </label>
                    <input
                      value={formulario.stripe_price_id_premium}
                      onChange={(e) =>
                        actualizarCampo(
                          "stripe_price_id_premium",
                          e.target.value
                        )
                      }
                      className="w-full rounded-xl border border-slate-300 px-4 py-3"
                    />
                  </div>
                </div>
              </div>

              {/* BOTONES */}

              <div className="flex flex-wrap gap-3 border-t border-slate-200 pt-5">
                <button
                  type="submit"
                  disabled={guardando}
                  className="rounded-xl bg-indigo-600 px-7 py-3 font-semibold text-white hover:bg-indigo-700 disabled:opacity-50"
                >
                  {guardando
                    ? "Guardando..."
                    : cursoEditando
                      ? "Guardar cambios"
                      : "Crear curso"}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setMostrarFormulario(false);
                    setCursoEditando(null);
                    setFormulario(formularioInicial);
                  }}
                  className="rounded-xl border border-slate-300 px-7 py-3 font-semibold text-slate-700 hover:bg-slate-50"
                >
                  Cancelar
                </button>
              </div>
            </form>
          </section>
        )}

        {/* FILTROS */}

        <section className="mb-6 rounded-2xl bg-white p-5 shadow-sm">
          <div className="grid gap-4 md:grid-cols-3">
            <input
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
              placeholder="Buscar cursos..."
              className="w-full rounded-xl border border-slate-300 px-4 py-3"
            />

            <select
              value={filtroCategoria}
              onChange={(e) => setFiltroCategoria(e.target.value)}
              className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3"
            >
              <option value="todas">Todas las categorías</option>
              {categorias.map((categoria) => (
                <option key={categoria.value} value={categoria.value}>
                  {categoria.label}
                </option>
              ))}
            </select>

            <select
              value={filtroEstado}
              onChange={(e) => setFiltroEstado(e.target.value)}
              className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3"
            >
              <option value="todos">Todos los estados</option>
              <option value="published">Publicados</option>
              <option value="draft">Borradores</option>
              <option value="archived">Archivados</option>
            </select>
          </div>
        </section>

        {/* LISTADO */}

        <section className="rounded-2xl bg-white p-5 shadow-sm">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-xl font-bold text-slate-900">
              Cursos registrados ({cursosFiltrados.length})
            </h2>

            <button
              type="button"
              onClick={cargarCursos}
              className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium hover:bg-slate-50"
            >
              ↻ Actualizar
            </button>
          </div>

          {cargando ? (
            <p className="py-12 text-center text-slate-500">
              Cargando cursos...
            </p>
          ) : cursosFiltrados.length === 0 ? (
            <div className="py-12 text-center">
              <p className="font-semibold text-slate-700">
                No se han encontrado cursos.
              </p>
              <p className="mt-2 text-sm text-slate-500">
                Prueba a cambiar los filtros o crea un curso nuevo.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {cursosFiltrados.map((curso) => (
                <article
                  key={curso.id}
                  className="flex flex-col gap-4 rounded-xl border border-slate-200 p-4 lg:flex-row lg:items-center lg:justify-between"
                >
                  <div className="flex min-w-0 flex-1 items-start gap-4">
                    {curso.image_url ? (
                      <img
                        src={curso.image_url}
                        alt={curso.title}
                        className="h-20 w-20 shrink-0 rounded-lg object-cover"
                      />
                    ) : (
                      <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-2xl">
                        📚
                      </div>
                    )}

                    <div className="min-w-0">
                      <h3 className="font-bold text-slate-900">
                        {curso.title}
                      </h3>

                      <p className="mt-1 text-sm text-slate-500">
                        {categorias.find(
                          (c) => c.value === curso.category
                        )?.label ?? curso.category}
                      </p>

                      {curso.description && (
                        <p className="mt-2 line-clamp-2 text-sm text-slate-600">
                          {curso.description}
                        </p>
                      )}

                      <div className="mt-3 flex flex-wrap items-center gap-2">
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-semibold ${
                            curso.status === "published"
                              ? "bg-green-100 text-green-700"
                              : curso.status === "draft"
                                ? "bg-amber-100 text-amber-700"
                                : "bg-slate-100 text-slate-600"
                          }`}
                        >
                          {curso.status === "published"
                            ? "Publicado"
                            : curso.status === "draft"
                              ? "Borrador"
                              : "Archivado"}
                        </span>

                        <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">
                          {curso.creado_desde_admin
                            ? "Creado desde administrador"
                            : "Curso anterior"}
                        </span>

                        {curso.duration_hours !== null && (
                          <span className="text-xs text-slate-500">
                            {curso.duration_hours} horas
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2 lg:justify-end">
                    <button
                      type="button"
                      onClick={() => editarCurso(curso)}
                      className="rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium hover:bg-slate-50"
                    >
                      Editar
                    </button>

                    <button
                      type="button"
                      onClick={() => cambiarPublicacion(curso)}
                      className={`rounded-lg px-3 py-2 text-sm font-semibold ${
                        curso.status === "published"
                          ? "bg-amber-100 text-amber-800 hover:bg-amber-200"
                          : "bg-green-100 text-green-800 hover:bg-green-200"
                      }`}
                    >
                      {curso.status === "published"
                        ? "Retirar"
                        : "Publicar"}
                    </button>

                    {curso.status !== "archived" && (
                      <button
                        type="button"
                        onClick={() => archivarCurso(curso)}
                        className="rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100"
                      >
                        Archivar
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => eliminarCurso(curso)}
                      className="rounded-lg bg-red-50 px-3 py-2 text-sm font-semibold text-red-700 hover:bg-red-100"
                    >
                      Eliminar
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
