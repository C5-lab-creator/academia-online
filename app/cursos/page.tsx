
import Link from "next/link";
import Image from "next/image";
import { supabase } from "@/lib/supabase";
import ComprarCurso from "../components/ComprarCurso";

export const dynamic = "force-dynamic";
export const revalidate = 0;
export const fetchCache = "force-no-store";

export const metadata = {
  title: "Cursos Online de Química, Matemáticas y Ciencias | Mente Abierta",
  description:
    "Cursos online de Química, Matemáticas, Bachillerato, Selectividad PAU y universidad. Formación académica con materiales especializados, clases y recursos para aprender a tu ritmo.",
  keywords: [
    "cursos online",
    "cursos de química",
    "cursos de matemáticas",
    "cursos de bachillerato",
    "preparación selectividad",
    "cursos PAU",
    "cursos universitarios",
    "exámenes resueltos",
    "academia online",
    "Mente Abierta",
  ],
  alternates: {
    canonical: "/cursos",
  },
  openGraph: {
    title: "Cursos Online de Ciencias | Mente Abierta Academia",
    description:
      "Descubre cursos online de Química, Matemáticas, Bachillerato, Selectividad y universidad.",
    siteName: "Mente Abierta Academia",
    type: "website",
    url: "/cursos",
  },
};

type Categoria = "academia" | "terapia";

type Curso = {
  id: string;
  titulo: string;
  descripcion: string | null;
  imagen: string | null;
  video: string | null;
  classroom_url: string | null;
  categoria: Categoria;
  stripe_price_id_unico: string | null;
  stripe_price_id_mensual: string | null;
  stripe_price_id_estandar: string | null;
  stripe_price_id_premium: string | null;
};

function obtenerCategoria(categoria: Categoria): string {
  return categoria === "academia"
    ? "Academia"
    : "Terapia ocupacional";
}

// ==========================================
// TARJETA DE CURSO
// ==========================================

function TarjetaCurso({ curso }: { curso: Curso }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-[0_8px_30px_rgba(30,64,90,0.06)] transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_18px_45px_rgba(30,64,90,0.12)]">

      {/* IMAGEN */}

      {curso.imagen ? (
        <div className="relative h-56 w-full overflow-hidden">
          <Image
            src={curso.imagen}
            alt={`Curso online de ${curso.titulo} - Mente Abierta`}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, 33vw"
          />
        </div>
      ) : (
        <div className="flex h-48 items-center justify-center bg-gradient-to-br from-blue-50 to-green-50">
          <span className="text-6xl">📚</span>
        </div>
      )}

      <div className="flex flex-1 flex-col p-7">

        <span className="mb-3 text-xs font-bold uppercase tracking-widest text-green-700">
          {obtenerCategoria(curso.categoria)}
        </span>

        <h3 className="mb-4 text-2xl font-bold leading-tight text-[#173c58]">
          {curso.titulo}
        </h3>

        {curso.descripcion && (
          <p className="mb-6 whitespace-pre-line text-base leading-7 text-slate-600">
            {curso.descripcion}
          </p>
        )}

        <div className="mt-auto">

          {/* COMPRA */}

          <ComprarCurso
            cursoId={curso.id}
            categoria={curso.categoria}
            tienePagoUnico={Boolean(curso.stripe_price_id_unico)}
            tienePagoMensual={Boolean(curso.stripe_price_id_mensual)}
            tienePagoEstandar={Boolean(curso.stripe_price_id_estandar)}
            tienePagoPremium={Boolean(curso.stripe_price_id_premium)}
          />

          {/* INFORMACIÓN */}

          {curso.video && (
            <a
              href={curso.video}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 block text-center font-semibold text-blue-700 transition hover:text-blue-900"
            >
              Ver información del curso →
            </a>
          )}

          {/* AULA VIRTUAL */}

          {curso.classroom_url && (
            <a
              href={curso.classroom_url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 block text-center font-semibold text-blue-700 transition hover:text-blue-900"
            >
              Acceder al aula →
            </a>
          )}

        </div>
      </div>
    </article>
  );
}

// ==========================================
// PÁGINA PRINCIPAL
// ==========================================

export default async function Cursos() {

  // ==========================================
  // CARGAR CURSOS CREADOS DESDE ADMIN
  // SOLO PUBLICADOS
  // ==========================================

  const { data, error } = await supabase
    .from("courses")
    .select(`
      id,
      title,
      description,
      image_url,
      classroom_url,
      status,
      category,
      creado_desde_admin,
      stripe_price_id_unico,
      stripe_price_id_mensual,
      stripe_price_id_estandar,
      stripe_price_id_premium,
      created_at
    `)
    .eq("creado_desde_admin", true)
    .eq("status", "published")
    .in("category", ["academia", "terapia"])
    .order("created_at", { ascending: false });

  if (error) {
    console.error("ERROR CARGANDO CURSOS:", error);
  }

  // ==========================================
  // CONVERTIR RESULTADOS
  // ==========================================

  const cursos: Curso[] = (data ?? [])
    .filter(
      (c) =>
        c.category === "academia" ||
        c.category === "terapia"
    )
    .map((c) => ({
      id: String(c.id),
      titulo: c.title ?? "Curso sin título",
      descripcion: c.description ?? null,
      imagen: c.image_url ?? null,
      video: null,
      classroom_url: c.classroom_url ?? null,
      categoria: c.category as Categoria,

      stripe_price_id_unico:
        c.stripe_price_id_unico ?? null,

      stripe_price_id_mensual:
        c.stripe_price_id_mensual ?? null,

      stripe_price_id_estandar:
        c.stripe_price_id_estandar ?? null,

      stripe_price_id_premium:
        c.stripe_price_id_premium ?? null,
    }));

  // ==========================================
  // SEPARAR CATEGORÍAS
  // ==========================================

  const cursosAcademia = cursos.filter(
    (c) => c.categoria === "academia"
  );

  const cursosTerapia = cursos.filter(
    (c) => c.categoria === "terapia"
  );

  // ==========================================
  // MOSTRAR PÁGINA
  // ==========================================

  return (
    <main className="min-h-screen bg-[#f6f9f7] text-slate-700">

      {/* HERO */}

      <section className="relative overflow-hidden bg-gradient-to-br from-[#eaf3f5] via-white to-[#edf5ec]">

        <div className="absolute -right-24 -top-32 h-80 w-80 rounded-full bg-green-200/30 blur-3xl" />
        <div className="absolute -bottom-32 -left-24 h-80 w-80 rounded-full bg-blue-200/30 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-6 py-20 md:py-28">

          <div className="mx-auto max-w-4xl text-center">

            <span className="mb-6 inline-flex rounded-full border border-green-200 bg-white/80 px-5 py-2 text-sm font-bold tracking-widest text-green-800 shadow-sm">
              MENTE ABIERTA ACADEMIA
            </span>

            <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-[#173c58] sm:text-5xl md:text-6xl">
              Cursos online y formación académica
              <span className="mt-2 block text-[#729d68]">
                Aprende a tu propio ritmo
              </span>
            </h1>

            <div className="mx-auto my-7 h-1 w-20 rounded-full bg-[#91b66c]" />

            <p className="mx-auto max-w-3xl text-lg leading-8 text-slate-600 md:text-xl">
              Descubre nuestros cursos online de Química, Matemáticas,
              Bachillerato, Selectividad PAU y formación universitaria.
              Aprende con materiales especializados, explicaciones claras
              y recursos diseñados para ayudarte a conseguir tus objetivos.
            </p>

            <a
              href="#cursos-destacados"
              className="mt-9 inline-flex rounded-xl bg-[#173c58] px-8 py-4 font-bold text-white shadow-lg transition hover:-translate-y-1 hover:bg-[#285b60]"
            >
              Explorar cursos
            </a>

          </div>
        </div>
      </section>

      {/* CONTENIDO */}

      <div className="mx-auto max-w-7xl px-6 py-16">

        {/* CURSOS DESTACADOS */}

        <section
          id="cursos-destacados"
          className="mb-20 scroll-mt-24"
        >

          <div className="mb-10">

            <span className="text-sm font-bold uppercase tracking-widest text-[#789b70]">
              Nuestra formación
            </span>

            <h2 className="mt-3 text-3xl font-extrabold text-[#173c58] md:text-4xl">
              Cursos y programas destacados
            </h2>

            <p className="mt-4 max-w-3xl text-lg leading-8 text-slate-600">
              Encuentra formación online para reforzar tus conocimientos,
              preparar exámenes y avanzar en tus objetivos académicos.
              Programas adaptados a diferentes niveles educativos.
            </p>

          </div>

          <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">

            <Link
              href="/cursos/selectividad"
              className="group rounded-3xl border border-slate-100 bg-white p-8 shadow-sm transition hover:-translate-y-2 hover:shadow-xl"
            >
              <span className="text-4xl">🎓</span>

              <h3 className="mb-4 mt-5 text-2xl font-bold text-[#173c58]">
                Intensivos Selectividad PAU
              </h3>

              <p className="leading-7 text-slate-600">
                Preparación de Matemáticas y Química para las pruebas
                de acceso a la universidad, con ejercicios y modelos
                de examen.
              </p>

              <p className="mt-6 font-bold text-green-700 group-hover:text-green-900">
                Ver programa y precios →
              </p>
            </Link>

            <Link
              href="/cursos/temariobachillerato"
              className="group rounded-3xl border border-slate-100 bg-white p-8 shadow-sm transition hover:-translate-y-2 hover:shadow-xl"
            >
              <span className="text-4xl">📚</span>

              <h3 className="mb-4 mt-5 text-2xl font-bold text-[#173c58]">
                Bachillerato por temas
              </h3>

              <p className="leading-7 text-slate-600">
                Recursos y formación para reforzar Matemáticas y
                Química durante el curso académico.
              </p>

              <p className="mt-6 font-bold text-green-700">
                Desde 30 €/mes
              </p>
            </Link>

            <Link
              href="/cursos/acceso25"
              className="group rounded-3xl border border-slate-100 bg-white p-8 shadow-sm transition hover:-translate-y-2 hover:shadow-xl"
            >
              <span className="text-4xl">🎯</span>

              <h3 className="mb-4 mt-5 text-2xl font-bold text-[#173c58]">
                Acceso a la Universidad +25
              </h3>

              <p className="leading-7 text-slate-600">
                Preparación de asignaturas troncales y específicas
                para superar las pruebas de acceso a la universidad
                para mayores de 25 años.
              </p>

              <p className="mt-6 font-bold text-green-700">
                Descubrir programa →
              </p>
            </Link>

            <Link
              href="/cursos/uned"
              className="group rounded-3xl border border-slate-100 bg-white p-8 shadow-sm transition hover:-translate-y-2 hover:shadow-xl"
            >
              <span className="text-4xl">🏛️</span>

              <h3 className="mb-4 mt-5 text-2xl font-bold text-[#173c58]">
                UNED y Universidad
              </h3>

              <p className="leading-7 text-slate-600">
                Apoyo en asignaturas universitarias de ciencias,
                Química y otras materias especializadas.
              </p>

              <p className="mt-6 font-bold text-green-700">
                Descubrir cursos →
              </p>
            </Link>

          </div>
        </section>

        <div className="mb-16 border-t border-slate-200" />

        {/* ACADEMIA */}

        <section className="mb-20">

          <span className="text-sm font-bold uppercase tracking-widest text-[#789b70]">
            Formación académica
          </span>

          <h2 className="mb-4 mt-3 text-3xl font-extrabold text-[#173c58] md:text-4xl">
            Material y examenes resueltos
          </h2>

          <p className="mb-9 max-w-3xl text-lg leading-8 text-slate-600">
            Accede a cursos online, materiales didácticos y exámenes
            resueltos para preparar tus asignaturas, reforzar conocimientos
            y mejorar tu rendimiento académico. Encuentra recursos de
            ciencias y formación universitaria para estudiar a tu ritmo.
          </p>

          {cursosAcademia.length === 0 ? (

            <div className="rounded-3xl border border-slate-100 bg-white px-8 py-14 text-center shadow-sm">

              <span className="text-5xl">📖</span>

              <h3 className="mb-3 mt-5 text-2xl font-bold text-[#173c58]">
                Próximamente
              </h3>

              <p className="mx-auto max-w-xl leading-7 text-slate-600">
                Estamos preparando nuevos cursos y recursos formativos
                de Academia para ayudarte a avanzar en tus estudios.
              </p>

            </div>

          ) : (

            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
              {cursosAcademia.map((curso) => (
                <TarjetaCurso
                  key={curso.id}
                  curso={curso}
                />
              ))}
            </div>

          )}

        </section>

        {/* CTA FINAL */}

        <section className="rounded-3xl bg-gradient-to-r from-[#173c58] to-[#285b60] px-8 py-16 text-center shadow-xl md:px-16">

          <span className="text-sm font-bold uppercase tracking-widest text-[#b8d49a]">
            Mente Abierta Academia
          </span>

          <h2 className="mt-4 text-3xl font-extrabold text-white md:text-4xl">
            Tu próximo objetivo comienza aquí
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-blue-50">
            Te ayudamos a encontrar la formación adecuada para avanzar
            en tus estudios, preparar tus exámenes y desarrollar todo
            tu potencial.
          </p>

          <Link
            href="/reservas"
            className="mt-9 inline-flex rounded-xl bg-[#a9cc83] px-9 py-4 font-bold text-[#173c58] shadow-lg transition hover:-translate-y-1 hover:bg-[#c1dda2]"
          >
            Solicitar información
          </Link>

        </section>

      </div>
    </main>
  );
}
