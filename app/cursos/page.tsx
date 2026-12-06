
import Link from "next/link";
import Image from "next/image";
import { supabase } from "@/lib/supabase";
import ComprarCurso from "../components/ComprarCurso";

export const dynamic = "force-dynamic";
export const revalidate = 0;
export const fetchCache = "force-no-store";

export const metadata = {
  title: "Cursos Online | Mente Abierta",
  description: "Cursos online de Academia Mente Abierta.",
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
    <article className="curso bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition flex flex-col">

      {/* IMAGEN */}

      {curso.imagen ? (
        <div className="relative w-full h-56">
          <Image
            src={curso.imagen}
            alt={curso.titulo}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </div>
      ) : (
        <div className="h-40 bg-gradient-to-br from-blue-100 to-indigo-100 flex items-center justify-center">
          <span className="text-5xl">📚</span>
        </div>
      )}

      <div className="p-6 flex flex-col flex-1">

        {/* CATEGORÍA */}

        <span className="text-xs font-bold uppercase text-blue-700 mb-2">
          {obtenerCategoria(curso.categoria)}
        </span>

        {/* TÍTULO */}

        <h3 className="text-2xl font-bold text-blue-900 mb-3">
          {curso.titulo}
        </h3>

        {/* DESCRIPCIÓN */}

        {curso.descripcion && (
          <p className="text-gray-700 mb-4 whitespace-pre-line">
            {curso.descripcion}
          </p>
        )}

        <div className="mt-auto">

          {/* BOTÓN DE COMPRA */}

          <ComprarCurso
            cursoId={curso.id}
            categoria={curso.categoria}
            tienePagoUnico={Boolean(curso.stripe_price_id_unico)}
            tienePagoMensual={Boolean(curso.stripe_price_id_mensual)}
            tienePagoEstandar={Boolean(curso.stripe_price_id_estandar)}
            tienePagoPremium={Boolean(curso.stripe_price_id_premium)}
          />

          {/* INFORMACIÓN DEL CURSO */}

          {curso.video && (
            <a
              href={curso.video}
              target="_blank"
              rel="noopener noreferrer"
              className="block text-center text-blue-700 font-semibold mt-4"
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
              className="block text-center text-blue-700 font-semibold mt-4"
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
    <main className="max-w-7xl mx-auto px-6 py-10">

      <h1 className="text-5xl font-bold text-center text-blue-900 mb-4">
        Nuestros cursos y programas
      </h1>

      <p className="text-center text-gray-600 text-lg max-w-3xl mx-auto mb-12">
        Aprende a tu ritmo con nuestros cursos online y programas formativos.
      </p>

      {/* ================================== */}
      {/* CURSOS DESTACADOS */}
      {/* ================================== */}

      <h2 className="text-3xl font-bold text-blue-900 mb-6">
        Cursos destacados
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

        <Link href="/cursos/selectividad" className="curso">
          <h2 className="text-2xl font-bold text-blue-900 mb-4">
            🎓 Intensivos Selectividad
          </h2>
          <p>✔ Matemáticas</p>
          <p>✔ Química</p>
          <p className="text-blue-700 font-semibold mt-4">
            Ver programa y precios →
          </p>
        </Link>

        <Link href="/cursos/temariobachillerato" className="curso">
          <h2 className="text-2xl font-bold text-blue-900 mb-4">
            📚 Bachillerato por temas
          </h2>
          <p>✔ Matemáticas</p>
          <p>✔ Química</p>
          <p className="font-bold text-green-700 mt-4">
            Desde 30 €/mes
          </p>
        </Link>

        <Link href="/cursos/acceso25" className="curso">
          <h2 className="text-2xl font-bold text-blue-900 mb-4">
            🎯 Acceso Mayores de 25
          </h2>
          <p>✔ Asignaturas troncales y específicas</p>
          <p>✔ Intensivos de Química y Matemáticas</p>
        </Link>

        <Link href="/cursos/uned" className="curso">
          <h2 className="text-2xl font-bold text-blue-900 mb-4">
            UNED y otras universidades
          </h2>
          <p>✔ Grado en química</p>
          <p>✔ Grado en farmacia</p>
        </Link>

      </div>

      <div className="my-16 border-t border-gray-200" />

      {/* ================================== */}
      {/* ACADEMIA */}
      {/* ================================== */}

      <h2 className="text-3xl font-bold text-blue-900 mb-3">
        Material y exámenes resueltos
      </h2>

      <p className="text-gray-600 mb-8">
        Material y examenes resueltos para preparar tu formación académica, ciencias y preparación universitaria.
      </p>

      {cursosAcademia.length === 0 ? (
        <div className="curso text-center">
          <h3 className="text-2xl font-bold text-blue-900 mb-3">
            Próximamente
          </h3>
          <p className="text-gray-600">
            Estamos preparando nuevos cursos de Academia.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {cursosAcademia.map((curso) => (
            <TarjetaCurso
              key={curso.id}
              curso={curso}
            />
          ))}
        </div>
      )}

      <div className="my-16 border-t border-gray-200" />

    </main>
  );
}
