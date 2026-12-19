
import Link from "next/link";
import Image from "next/image";
import { supabase } from "@/lib/supabase";

export const dynamic = "force-dynamic";
export const revalidate = 0;
export const fetchCache = "force-no-store";


export const metadata = {
  title:
    "Formación para Empresas en Terapia Ocupacional | Cursos Mente Abierta",

  description:
    "Formación especializada para empresas, residencias, centros de día y entidades sociosanitarias. Cursos de Terapia Ocupacional sobre demencias, Alzheimer, neurodesarrollo, integración sensorial y autonomía personal. Formación online y presencial.",

  keywords: [
    "formación para empresas terapia ocupacional",
    "cursos para empresas sociosanitarias",
    "formación para residencias de mayores",
    "formación para centros de día",
    "formación para familiares niños con autismo",
    "formación y asesoramiento selectividad alimentaria",
    "cursos para profesionales sociosanitarios",
    "formación especializada en demencias",
    "formación Alzheimer para profesionales",
    "cursos de neurodesarrollo para profesionales",
    "formación en integración sensorial",
    "cursos de terapia ocupacional para profesionales",
    "formación para cuidadores profesionales",
    "formación continua sector sociosanitario",
    "formación bonificada FUNDAE",
    "cursos de formación para entidades sociales",
    "formación presencial y online para empresas",
  ],

  alternates: {
    canonical:
      "https://academia-menteabierta.com/cursosterapia",
  },

  openGraph: {
    title:
      "Formación Especializada para Empresas | Mente Abierta",
    description:
      "Diseñamos formación especializada para empresas, residencias, centros de día y entidades sociales. Terapia ocupacional, demencias, neurodesarrollo y atención a personas dependientes.",
    url:
      "https://academia-menteabierta.com/cursosterapia",
    siteName: "Academia Mente Abierta",
    locale: "es_ES",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title:
      "Formación para Empresas | Academia Mente Abierta",
    description:
      "Cursos especializados para empresas y entidades sociosanitarias. Formación en Terapia Ocupacional, demencias y neurodesarrollo.",
  },
};


type Curso = {
  id: string;
  titulo: string;
  descripcion: string | null;
  imagen: string | null;
  video: string | null;
  classroom_url: string | null;
  origen: "antiguo" | "admin";
};

export default async function CursosTerapia() {
  // 1. CURSOS ANTIGUOS PUBLICADOS
  const antiguos = await supabase
    .from("cursosterapia")
    .select("*")
    .eq("publicado", true)
    .order("created_at", { ascending: false });

  // 2. CURSOS NUEVOS CREADOS DESDE ADMIN Y PUBLICADOS
  const nuevos = await supabase
    .from("courses")
    .select("*")
    .eq("creado_desde_admin", true)
    .eq("category", "terapia")
    .eq("status", "published")
    .order("created_at", { ascending: false });

  if (antiguos.error) {
    console.error("Error cargando cursos antiguos:", antiguos.error);
  }

  if (nuevos.error) {
    console.error("Error cargando cursos nuevos:", nuevos.error);
  }

  // 3. UNIFICAR CURSOS ANTIGUOS
  const cursosAntiguos: Curso[] = (antiguos.data ?? []).map((c: any) => ({
    id: String(c.id),
    titulo: c.titulo ?? "Curso sin título",
    descripcion: c.descripcion ?? null,
    imagen: c.imagen ?? null,
    video: c.video ?? null,
    classroom_url: c.classroom_url ?? null,
    origen: "antiguo",
  }));

  // 4. UNIFICAR CURSOS DEL ADMINISTRADOR
  const cursosNuevos: Curso[] = (nuevos.data ?? []).map((c: any) => ({
    id: String(c.id),
    titulo: c.title ?? "Curso sin título",
    descripcion: c.description ?? null,
    imagen: c.image_url ?? null,
    video: null,
    classroom_url: c.classroom_url ?? null,
    origen: "admin",
  }));

  // 5. COMBINAR Y ORDENAR POR FECHA
  const cursos: Curso[] = [
    ...cursosAntiguos,
    ...cursosNuevos,
  ].sort((a, b) => {
    const cursoA = a.origen === "antiguo"
      ? antiguos.data?.find((c: any) => String(c.id) === a.id)?.created_at
      : nuevos.data?.find((c: any) => String(c.id) === a.id)?.created_at;

    const cursoB = b.origen === "antiguo"
      ? antiguos.data?.find((c: any) => String(c.id) === b.id)?.created_at
      : nuevos.data?.find((c: any) => String(c.id) === b.id)?.created_at;

    return new Date(cursoB ?? 0).getTime() -
      new Date(cursoA ?? 0).getTime();
  });

  return (
    <main className="max-w-7xl mx-auto px-6 py-8">

      <h1 className="text-4xl font-bold text-center text-blue-900 mb-4">
        Formación especializada para empresas y profesionales sociosanitarios
      </h1>

      <p className="text-center text-gray-700 text-lg max-w-3xl mx-auto mb-10">
        Formación online dirigida a familiares, profesionales y cualquier
        persona interesada en la salud, la rehabilitación y la promoción de la
        autonomía. Aprende a tu ritmo con acceso permanente al contenido.
      </p>

      {/* CURSOS DESTACADOS */}

      <h2 className="text-3xl font-bold text-blue-900 mb-8">
        Cursos destacados
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

        <Link
          href="/cursosterapia/demencias"
          className="curso bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden hover:-translate-y-1 transition"
        >
          <Image
            src="/demencias.jpeg"
            alt="Curso de Alzheimer y otras demencias"
            width={600}
            height={300}
            className="w-full h-48 object-cover"
          />
          <div className="p-6">
            <h2 className="text-2xl font-bold text-blue-900 mb-4">
              🧠 Alzheimer y otras demencias
            </h2>
            <p className="text-gray-700">✔ Formación para familiares.</p>
            <p className="text-gray-700">✔ Formación para profesionales.</p>
            <p className="text-blue-700 font-semibold mt-4">
              Ver programa y precios →
            </p>
          </div>
        </Link>

        <Link
          href="/cursosterapia/autismo"
          className="curso bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden hover:-translate-y-1 transition"
        >
          <Image
            src="/autismo.jpeg"
            alt="Curso de Autismo"
            width={600}
            height={300}
            className="w-full h-48 object-cover"
          />
          <div className="p-6">
            <h2 className="text-2xl font-bold text-blue-900 mb-4">
              🧩 Autismo
            </h2>
            <p className="text-gray-700">✔ Procesamiento sensorial.</p>
            <p className="text-gray-700">✔ Actividades de la vida diaria.</p>
            <p className="text-gray-700">✔ Estrategias de intervención.</p>
            <p className="text-blue-700 font-semibold mt-4">
              Ver programa y precios →
            </p>
          </div>
        </Link>

        <Link
          href="/cursosterapia/escuela-espalda"
          className="curso bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden hover:-translate-y-1 transition"
        >
          <Image
            src="/bienestar.jpeg"
            alt="Curso de Bienestar y Prevención"
            width={600}
            height={300}
            className="w-full h-48 object-cover"
          />
          <div className="p-6">
            <h2 className="text-2xl font-bold text-blue-900 mb-4">
              🦴 Bienestar y prevención
            </h2>
            <p className="text-gray-700">✔ Escuela de espalda.</p>
            <p className="text-gray-700">
              ✔ Prevención del dolor y mejora de la movilidad.
            </p>
            <p className="text-gray-700">
              ✔ Ergonomía y hábitos saludables.
            </p>
            <p className="text-blue-700 font-semibold mt-4">
              Ver programa y precios →
            </p>
          </div>
        </Link>

      </div>

      <div className="my-16 border-t" />

      {/* TODOS LOS CURSOS ANTIGUOS Y NUEVOS */}

      <h2 className="text-3xl font-bold text-blue-900 mb-3">
        Más cursos de Terapia Ocupacional
      </h2>

      <p className="text-gray-600 mb-8">
        Consulta nuestra formación disponible.
      </p>

      {cursos.length === 0 ? (
        <div className="curso bg-white rounded-3xl shadow-xl border border-gray-100 text-center p-8">
          <h3 className="text-2xl font-bold text-blue-900 mb-3">
            Próximamente
          </h3>
          <p className="text-gray-600">
            Estamos preparando nuevos cursos de formación.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {cursos.map((curso) => (
            <article
              key={`${curso.origen}-${curso.id}`}
              className="curso bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden hover:-translate-y-1 transition flex flex-col"
            >
              {curso.imagen ? (
                <Image
                  src={curso.imagen}
                  alt={curso.titulo}
                  width={600}
                  height={300}
                  className="w-full h-56 object-cover"
                />
              ) : (
                <div className="h-56 bg-blue-50 flex items-center justify-center text-6xl">
                  🧠
                </div>
              )}

              <div className="p-6 flex flex-col flex-1">
                <h2 className="text-2xl font-bold text-blue-900 mb-3">
                  {curso.titulo}
                </h2>

                {curso.descripcion && (
                  <p className="text-gray-700 mb-4 whitespace-pre-line">
                    {curso.descripcion}
                  </p>
                )}

                {curso.video && (
                  <a
                    href={curso.video}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block text-blue-700 font-semibold mt-auto"
                  >
                    Ver curso →
                  </a>
                )}

                {curso.classroom_url && (
                  <a
                    href={curso.classroom_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block text-blue-700 font-semibold mt-3"
                  >
                    Acceder al aula →
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      )}

    </main>
  );
}
