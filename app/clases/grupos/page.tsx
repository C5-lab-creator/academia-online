
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import ContactForm from "./contact";

const SITE_URL = "https://academia-menteabierta.com";

// IMPORTANTE: sustituye esta ruta por la URL exacta donde está publicada esta página.
const PAGE_URL = `${SITE_URL}/grupos`;

const whatsappUrl =
  "https://wa.me/34604332608?text=Hola,%20me%20gustar%C3%ADa%20recibir%20informaci%C3%B3n%20sobre%20las%20clases%20grupales.";


export const metadata: Metadata = {
  title:
    "Clases Grupales Online y Presenciales | Málaga, Nerja y Vélez",

  description:
    "Clases grupales de Bachillerato, PAU y Universidad. Modalidad online y presencial en Málaga, Nerja y Vélez-Málaga. Química, Física y Matemáticas en grupos reducidos.",

  keywords: [
    "clases grupales online",
    "clases grupales presenciales",
    "clases grupales Málaga",
    "clases grupales Nerja",
    "clases grupales Vélez-Málaga",
    "clases particulares en grupo Málaga",
    "clases particulares en grupo Nerja",
    "clases particulares en grupo Vélez-Málaga",
    "clases grupales Bachillerato",
    "clases grupales PAU",
    "preparación Selectividad Málaga",
    "clases Bachillerato online",
    "clases de Química Bachillerato",
    "clases de Física Bachillerato",
    "clases de Matemáticas Bachillerato",
    "clases universitarias online",
    "clases universitarias Málaga",
    "grupos reducidos de estudio",
    "apoyo académico presencial",
    "apoyo académico online",
    "Mente Abierta Academia",
  ],

  alternates: {
    canonical: PAGE_URL,
  },

  openGraph: {
    title:
      "Clases Grupales Online y Presenciales | Mente Abierta Academia",
    description:
      "Clases en grupos reducidos para Bachillerato, PAU y Universidad. Online y presenciales en Málaga, Nerja y Vélez-Málaga. Química, Física y Matemáticas.",
    url: PAGE_URL,
    siteName: "Mente Abierta Academia",
    locale: "es_ES",
    type: "website",
    images: [
      {
        url: `${SITE_URL}/grupos.jpeg`,
        width: 1200,
        height: 630,
        alt: "Clases grupales online y presenciales de Mente Abierta Academia",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Clases Grupales | Mente Abierta Academia",
    description:
      "Bachillerato, PAU y Universidad. Clases online y presenciales en Málaga, Nerja y Vélez-Málaga.",
    images: [`${SITE_URL}/grupos.jpeg`],
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};


const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${PAGE_URL}#webpage`,
      url: PAGE_URL,
      name: "Clases grupales online de Bachillerato, PAU y Universidad",
      description:
        "Clases grupales online en grupos reducidos para estudiantes de Bachillerato, preparación de la PAU y Universidad.",
      inLanguage: "es-ES",
      isPartOf: {
        "@type": "WebSite",
        name: "Mente Abierta Academia",
        url: SITE_URL,
      },
      about: {
        "@id": `${PAGE_URL}#service`,
      },
    },
    {
      "@type": "Service",
      "@id": `${PAGE_URL}#service`,
      name: "Clases grupales online de Bachillerato, PAU y Universidad",
      serviceType: "Clases grupales y apoyo académico online",
      description:
        "Clases grupales online de Química, Física y Matemáticas para estudiantes de Bachillerato, preparación de la PAU y Universidad.",
      provider: {
        "@type": "EducationalOrganization",
        name: "Mente Abierta Academia",
        url: SITE_URL,
      },
      areaServed: {
        "@type": "Country",
        name: "España",
      },
      availableChannel: {
        "@type": "ServiceChannel",
        serviceUrl: PAGE_URL,
        serviceType: "Online",
      },
    },
  ],
};

const faqs = [
  {
    question: "¿Qué son las clases grupales online?",
    answer:
      "Son clases impartidas en directo a varios estudiantes que trabajan contenidos y objetivos académicos comunes. Los grupos reducidos permiten participar, plantear dudas y aprender mediante explicaciones y ejercicios prácticos.",
  },
  {
    question: "¿Para qué niveles están dirigidas las clases grupales?",
    answer:
      "Ofrecemos modalidades dirigidas a estudiantes de Bachillerato, preparación de la PAU y asignaturas universitarias. La organización depende del nivel, la materia y los objetivos de cada grupo.",
  },
  {
    question: "¿Qué asignaturas se trabajan?",
    answer:
      "Trabajamos especialmente Química, Física y Matemáticas, tanto de Bachillerato como de determinados niveles universitarios. Puedes consultarnos para comprobar si impartimos la asignatura que necesitas.",
  },
  {
    question: "¿Las clases son en directo?",
    answer:
      "Sí. Las clases se realizan online y en directo. Además, se ofrecen grabaciones para que los estudiantes puedan repasar posteriormente las explicaciones y los contenidos trabajados.",
  },
  {
    question: "¿Hay grupos para preparar la PAU o Selectividad?",
    answer:
      "Disponemos de modalidades orientadas a la preparación académica de la PAU, especialmente en materias científicas como Química, Física y Matemáticas. La disponibilidad de cada grupo debe consultarse.",
  },
  {
    question: "¿Cómo puedo conocer los horarios y precios?",
    answer:
      "Puedes contactar con Mente Abierta Academia mediante WhatsApp o el formulario de esta página. Te informaremos de las modalidades, los grupos disponibles y sus condiciones.",
  },

{
  question: "¿Dónde se imparten las clases grupales presenciales?",
  answer:
    "Mente Abierta Academia ofrece clases grupales presenciales en Málaga, Nerja y Vélez-Málaga, según las materias y grupos disponibles. También puedes elegir la modalidad online.",
},
{
  question: "¿Puedo elegir entre clases online y presenciales?",
  answer:
    "Sí. Disponemos de clases grupales online y modalidades presenciales en Málaga, Nerja y Vélez-Málaga. Puedes consultar qué opción está disponible para tu asignatura y nivel.",
},
{
  question: "¿Las clases presenciales son en Málaga capital, Nerja y Vélez-Málaga?",
  answer:
    "Ofrecemos atención presencial en estas localidades. Para conocer la ubicación concreta, los grupos y la disponibilidad, contacta con nuestro equipo.",
},

];

export default function ClasesGrupales() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-blue-50 via-white to-green-50 px-6 py-12">

      {/* DATOS ESTRUCTURADOS */}

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(
            /</g,
            "\\u003c"
          ),
        }}
      />

      <div className="mx-auto max-w-7xl">

        {/* CABECERA */}

        <header className="mb-16 overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-xl">

          <div className="flex flex-col items-center gap-10 p-8 md:flex-row md:p-12">

            <div className="flex-1">

              <span className="mb-5 inline-flex rounded-full border border-green-200 bg-green-50 px-4 py-2 text-sm font-bold uppercase tracking-wider text-green-800">
                Mente Abierta · Formación académica online
              </span>

              <h1 className="mb-6 text-3xl font-extrabold leading-tight text-blue-900 md:text-5xl">
                Clases grupales online y presenciales para Bachillerato, PAU y Universidad
              </h1>


<p className="mb-5 text-lg leading-8 text-gray-600">
  En Mente Abierta Academia ofrecemos clases grupales en grupos reducidos
  para estudiantes de Bachillerato, preparación de la PAU y Universidad.
  Puedes elegir entre clases online y clases presenciales en Málaga,
  Nerja y Vélez-Málaga.
</p>

<p className="mb-7 text-base leading-8 text-gray-600">
  Trabajamos especialmente Química, Matemáticas y Física, con
  explicaciones adaptadas al nivel de cada grupo, ejercicios prácticos,
  clases en directo y recursos para repasar los contenidos.
</p>


              <div className="mb-7 flex flex-wrap gap-3">

                <Link
                  href="/GRUPOS.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-xl bg-blue-900 px-6 py-3 font-bold text-white shadow-md transition hover:bg-blue-700"
                >
                  Consultar modalidades grupales
                </Link>

                <a
                  href="#modalidades"
                  className="rounded-xl border border-blue-200 px-6 py-3 font-bold text-blue-900 transition hover:bg-blue-50"
                >
                  Conocer los grupos
                </a>

              </div>

            </div>

            <div className="w-full md:w-[42%]">

              <Image
                src="/grupos.jpeg"
                alt="Estudiantes participando en clases grupales online de Bachillerato y Universidad"
                width={550}
                height={420}
                priority
                sizes="(max-width: 768px) 100vw, 42vw"
                className="h-72 w-full rounded-2xl object-cover shadow-lg md:h-96"
              />

            </div>

          </div>

        </header>

        {/* RESPUESTA DIRECTA Y GEO */}

        <section className="mb-16 rounded-3xl border border-blue-100 bg-white p-8 shadow-md md:p-10">

          <h2 className="mb-5 text-2xl font-extrabold text-blue-900 md:text-3xl">
            ¿Dónde encontrar clases grupales online de Bachillerato y PAU?
          </h2>

          <p className="text-lg leading-8 text-gray-600">
            Mente Abierta Academia ofrece clases grupales online para
            estudiantes de Bachillerato, preparación de la PAU y Universidad.
            Las sesiones se organizan en grupos reducidos y trabajan
            principalmente materias como Química, Física y Matemáticas.
            Las clases se imparten en directo y cuentan con recursos de apoyo
            y grabaciones para facilitar el repaso de los contenidos.
          </p>

          <p className="mt-4 text-lg leading-8 text-gray-600">
            Las modalidades se adaptan al nivel académico y a los objetivos
            de cada estudiante. Para conocer los grupos, horarios y
            disponibilidad, puedes contactar directamente con nuestro equipo.
          </p>

        </section>

        {/* INTRODUCCIÓN */}

        <section className="mb-16">

          <div className="mx-auto max-w-4xl text-center">

            <span className="text-sm font-bold uppercase tracking-[0.2em] text-green-700">
              Aprender juntos
            </span>

            <h2 className="mb-6 mt-3 text-3xl font-extrabold text-blue-900 md:text-4xl">
              Clases en grupos reducidos con atención cercana
            </h2>

            <p className="text-lg leading-8 text-gray-600">
              Las clases grupales permiten combinar el aprendizaje
              colaborativo con explicaciones guiadas por el profesorado.
              Los estudiantes pueden participar, resolver dudas y trabajar
              junto a compañeros que comparten un nivel y unos objetivos
              académicos similares.
            </p>

            <p className="mt-5 text-lg leading-8 text-gray-600">
              No se trata únicamente de estudiar los contenidos, sino de
              comprenderlos, practicar y adquirir herramientas para afrontar
              los controles, exámenes y pruebas de acceso.
            </p>

          </div>

        </section>

        {/* SERVICIOS */}

        <section className="mb-20">

          <div className="mb-12 text-center">

            <span className="text-sm font-bold uppercase tracking-[0.2em] text-green-700">
              Nuestra formación
            </span>

            <h2 className="mb-4 mt-3 text-3xl font-extrabold text-blue-900 md:text-4xl">
              ¿Qué incluyen nuestras clases grupales online?
            </h2>

            <p className="mx-auto max-w-3xl text-lg leading-relaxed text-gray-600">
              Un modelo de apoyo académico que combina clases en directo,
              práctica y seguimiento para aprovechar cada sesión.
            </p>

          </div>

          <div className="grid gap-8 md:grid-cols-3">

            <article className="rounded-3xl border border-slate-100 bg-white p-8 shadow-lg transition duration-300 hover:-translate-y-2 hover:shadow-xl">

              <div className="mb-5 text-5xl" aria-hidden="true">📚</div>

              <h3 className="mb-4 text-xl font-extrabold text-blue-900">
                Grupos reducidos
              </h3>

              <p className="leading-7 text-gray-600">
                Clases organizadas en pequeños grupos para favorecer
                la participación, compartir dudas y ofrecer una atención
                cercana a los estudiantes.
              </p>

            </article>

            <article className="rounded-3xl border border-slate-100 bg-white p-8 shadow-lg transition duration-300 hover:-translate-y-2 hover:shadow-xl">

              <div className="mb-5 text-5xl" aria-hidden="true">🎯</div>

              <h3 className="mb-4 text-xl font-extrabold text-blue-900">
                Diferentes niveles académicos
              </h3>

              <p className="leading-7 text-gray-600">
                Modalidades para Bachillerato, preparación de la PAU
                y asignaturas universitarias, adaptadas al nivel y a los
                objetivos de cada grupo.
              </p>

            </article>

            <article className="rounded-3xl border border-slate-100 bg-white p-8 shadow-lg transition duration-300 hover:-translate-y-2 hover:shadow-xl">

              <div className="mb-5 text-5xl" aria-hidden="true">💻</div>

              <h3 className="mb-4 text-xl font-extrabold text-blue-900">
                Clases online en directo
              </h3>

              <p className="leading-7 text-gray-600">
                Sesiones en directo con explicaciones, pizarra digital,
                ejercicios prácticos y grabaciones para repasar
                posteriormente.
              </p>

            </article>

          </div>

        </section>
      

{/* MODALIDAD ONLINE Y PRESENCIAL */}

<section className="mb-20 rounded-3xl border border-green-100 bg-white p-8 shadow-lg md:p-12">

  <div className="mx-auto mb-10 max-w-4xl text-center">

    <span className="text-sm font-bold uppercase tracking-[0.2em] text-green-700">
      Elige cómo quieres aprender
    </span>

    <h2 className="mb-6 mt-3 text-3xl font-extrabold text-blue-900 md:text-4xl">
      Clases grupales online y presenciales en Málaga
    </h2>

    <p className="text-lg leading-8 text-gray-600">
      En Mente Abierta puedes acceder a nuestras clases grupales
      tanto desde casa como de forma presencial en las zonas donde
      ofrecemos atención académica.
    </p>

  </div>

  <div className="grid gap-8 md:grid-cols-2">

    <article className="rounded-2xl bg-blue-50 p-8">

      <div className="mb-4 text-4xl">💻</div>

      <h3 className="mb-4 text-xl font-bold text-blue-900">
        Clases grupales online
      </h3>

      <p className="leading-7 text-gray-600">
        Aprende desde cualquier lugar mediante clases online en directo,
        explicaciones con pizarra digital, ejercicios y grabaciones
        para repasar las sesiones.
      </p>

    </article>

    <article className="rounded-2xl bg-green-50 p-8">

      <div className="mb-4 text-4xl">📍</div>

      <h3 className="mb-4 text-xl font-bold text-blue-900">
        Clases grupales presenciales
      </h3>

      <p className="leading-7 text-gray-600">
        También ofrecemos clases presenciales para estudiantes de
        Málaga, Nerja y Vélez-Málaga. Consulta las materias, grupos
        y disponibilidad de cada localidad.
      </p>

      <ul className="mt-5 space-y-3 font-semibold text-blue-900">
        <li>📍 Málaga</li>
        <li>📍 Nerja</li>
        <li>📍 Vélez-Málaga</li>
      </ul>

    </article>

  </div>

</section>


        {/* NIVELES Y MODALIDADES */}

        <section
          id="modalidades"
          className="mb-20 scroll-mt-24 rounded-3xl border border-green-100 bg-white p-8 shadow-lg md:p-12"
        >

          <div className="mx-auto mb-12 max-w-4xl text-center">

            <span className="text-sm font-bold uppercase tracking-[0.2em] text-green-700">
              Encuentra tu grupo
            </span>

            <h2 className="mb-6 mt-3 text-3xl font-extrabold text-blue-900 md:text-4xl">
              Clases grupales para Bachillerato, PAU y Universidad
            </h2>

            <p className="text-lg leading-8 text-gray-600">
              Organizamos diferentes modalidades para adaptarnos al nivel
              de partida, las necesidades y los objetivos académicos
              de los estudiantes.
            </p>

          </div>

          <div className="grid gap-8 md:grid-cols-3">

            <article className="rounded-2xl bg-blue-50 p-8">

              <div className="mb-4 text-4xl" aria-hidden="true">🌱</div>

              <h3 className="mb-4 text-xl font-bold text-blue-900">
                Nivel 0 y refuerzo de fundamentos
              </h3>

              <p className="leading-7 text-gray-600">
                Refuerzo de conceptos básicos y contenidos fundamentales
                para construir una base sólida y mejorar la comprensión
                de las asignaturas.
              </p>

            </article>

            <article className="rounded-2xl bg-green-50 p-8">

              <div className="mb-4 text-4xl" aria-hidden="true">🚀</div>

              <h3 className="mb-4 text-xl font-bold text-blue-900">
                Alto rendimiento
              </h3>

              <p className="leading-7 text-gray-600">
                Trabajo orientado a profundizar en los contenidos,
                perfeccionar la resolución de problemas y alcanzar
                objetivos académicos exigentes.
              </p>

            </article>

            <article className="rounded-2xl bg-blue-50 p-8">

              <div className="mb-4 text-4xl" aria-hidden="true">📖</div>

              <h3 className="mb-4 text-xl font-bold text-blue-900">
                Continuidad escolar
              </h3>

              <p className="leading-7 text-gray-600">
                Acompañamiento durante el curso para seguir las asignaturas,
                reforzar contenidos y preparar controles y exámenes.
              </p>

            </article>

          </div>

          <div className="mt-10 text-center">

            <Link
              href="/GRUPOS.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex rounded-xl bg-blue-900 px-8 py-4 font-bold text-white shadow-md transition hover:bg-blue-700"
            >
              Consultar todas las modalidades
            </Link>

          </div>

        </section>

        {/* ASIGNATURAS */}

        <section className="mb-20">

          <div className="mb-10 text-center">

            <span className="text-sm font-bold uppercase tracking-[0.2em] text-green-700">
              Áreas de estudio
            </span>

            <h2 className="mb-5 mt-3 text-3xl font-extrabold text-blue-900 md:text-4xl">
              Clases grupales de Química, Física y Matemáticas
            </h2>

            <p className="mx-auto max-w-3xl text-lg leading-8 text-gray-600">
              Ofrecemos apoyo en materias científicas de Bachillerato,
              preparación de la PAU y asignaturas universitarias.
              El contenido se adapta al nivel y al programa de cada grupo.
            </p>

          </div>

          <div className="rounded-3xl bg-gradient-to-r from-[#173c58] to-[#285b60] p-8 shadow-xl md:p-12">

            <div className="grid gap-5 text-lg text-white md:grid-cols-3">

              <p>✔ Química de Bachillerato</p>
              <p>✔ Matemáticas de Bachillerato</p>
              <p>✔ Física de Bachillerato</p>
              <p>✔ Preparación de Química para la PAU</p>
              <p>✔ Preparación de Física para la PAU</p>
              <p>✔ Preparación de Matemáticas para la PAU</p>
              <p>✔ Química universitaria</p>

            </div>

          </div>

          <p className="mt-5 text-center text-sm leading-6 text-gray-500">
            Consulta la disponibilidad de cada materia y nivel antes de
            incorporarte a un grupo.
          </p>

        </section>

        {/* PREPARACIÓN PAU */}

        <section className="mb-20 rounded-3xl border border-blue-100 bg-white p-8 shadow-lg md:p-12">

          <div className="mx-auto max-w-4xl">

            <span className="text-sm font-bold uppercase tracking-[0.2em] text-green-700">
              Acceso a la Universidad
            </span>

            <h2 className="mb-6 mt-3 text-3xl font-extrabold text-blue-900 md:text-4xl">
              Preparación de la PAU y Selectividad online
            </h2>

            <p className="text-lg leading-8 text-gray-600">
              La preparación de la Prueba de Acceso a la Universidad
              requiere comprender los contenidos, dominar los procedimientos
              y practicar con ejercicios similares a los de examen.
              En nuestras clases grupales trabajamos especialmente
              las materias científicas, con explicaciones y resolución
              de problemas.
            </p>

            <p className="mt-5 text-lg leading-8 text-gray-600">
              Las sesiones están orientadas a reforzar los conocimientos,
              detectar dificultades y mejorar la capacidad para resolver
              ejercicios de forma organizada.
            </p>

            <p className="mt-5 text-lg leading-8 text-gray-600">
              Si buscas clases de Selectividad online, puedes consultarnos
              las modalidades disponibles para preparar las asignaturas
              que necesitas.
            </p>

          </div>

        </section>

        {/* METODOLOGÍA */}

        <section className="mb-20">

          <div className="mx-auto mb-12 max-w-4xl text-center">

            <span className="text-sm font-bold uppercase tracking-[0.2em] text-green-700">
              Nuestro método
            </span>

            <h2 className="mb-6 mt-3 text-3xl font-extrabold text-blue-900 md:text-4xl">
              ¿Cómo son nuestras clases grupales online?
            </h2>

            <p className="text-lg leading-8 text-gray-600">
              Combinamos explicaciones claras, ejercicios prácticos
              y recursos de apoyo para que los estudiantes aprovechen
              al máximo cada sesión.
            </p>

          </div>

          <div className="grid gap-6 md:grid-cols-3">

            <article className="rounded-2xl border border-slate-100 bg-white p-7 shadow-md">

              <span className="text-3xl font-extrabold text-green-600">
                01
              </span>

              <h3 className="mb-3 mt-4 text-xl font-bold text-blue-900">
                Explicaciones y resolución de dudas
              </h3>

              <p className="leading-7 text-gray-600">
                Explicamos los conceptos fundamentales y resolvemos
                las dudas de los estudiantes durante las clases en directo.
              </p>

            </article>

            <article className="rounded-2xl border border-slate-100 bg-white p-7 shadow-md">

              <span className="text-3xl font-extrabold text-green-600">
                02
              </span>

              <h3 className="mb-3 mt-4 text-xl font-bold text-blue-900">
                Ejercicios y problemas prácticos
              </h3>

              <p className="leading-7 text-gray-600">
                Trabajamos con ejercicios, problemas y actividades
                para afianzar los conocimientos y aplicar lo aprendido.
              </p>

            </article>

            <article className="rounded-2xl border border-slate-100 bg-white p-7 shadow-md">

              <span className="text-3xl font-extrabold text-green-600">
                03
              </span>

              <h3 className="mb-3 mt-4 text-xl font-bold text-blue-900">
                Grabaciones y seguimiento
              </h3>

              <p className="leading-7 text-gray-600">
                Facilitamos recursos y grabaciones para repasar
                las explicaciones y seguir trabajando los contenidos.
              </p>

            </article>

          </div>

        </section>

        {/* VENTAJAS */}

        <section className="mb-20 rounded-3xl border border-slate-100 bg-white p-8 shadow-lg md:p-12">

          <h2 className="mb-8 text-center text-3xl font-extrabold text-blue-900">
            Ventajas de estudiar en grupos reducidos
          </h2>

          <div className="grid gap-6 text-gray-700 md:grid-cols-2">

            <ul className="space-y-5 leading-7">
              <li>✅ Atención cercana y participación activa.</li>
              <li>✅ Posibilidad de compartir dudas y aprender con otros estudiantes.</li>
              <li>✅ Explicaciones adaptadas al nivel del grupo.</li>
            </ul>

            <ul className="space-y-5 leading-7">
              <li>✅ Clases online en directo.</li>
              <li>✅ Grabaciones para repasar las sesiones.</li>
              <li>✅ Material de apoyo y práctica de ejercicios.</li>
            </ul>

          </div>

        </section>

        {/* PREGUNTAS FRECUENTES */}

        <section className="mb-20 rounded-3xl border border-slate-100 bg-white p-8 shadow-lg md:p-12">

          <div className="mx-auto mb-10 max-w-3xl text-center">

            <span className="text-sm font-bold uppercase tracking-[0.2em] text-green-700">
              Resolvemos tus dudas
            </span>

            <h2 className="mb-4 mt-3 text-3xl font-extrabold text-blue-900 md:text-4xl">
              Preguntas frecuentes sobre las clases grupales online
            </h2>

            <p className="text-lg leading-8 text-gray-600">
              Información sobre niveles, asignaturas, funcionamiento
              y modalidades de nuestras clases.
            </p>

          </div>

          <div className="mx-auto max-w-4xl divide-y divide-slate-200">

            {faqs.map((faq, index) => (
              <details key={index} className="group py-6">

                <summary className="flex cursor-pointer list-none items-center justify-between gap-5 text-lg font-bold text-blue-900">
                  {faq.question}

                  <span
                    aria-hidden="true"
                    className="shrink-0 text-2xl text-green-700 transition group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>

                <p className="mt-4 leading-8 text-gray-600">
                  {faq.answer}
                </p>

              </details>
            ))}

          </div>

        </section>

        {/* CTA */}

        <section className="mb-20 rounded-3xl bg-gradient-to-r from-[#173c58] to-[#285b60] px-6 py-16 text-center shadow-xl md:py-20">

          <div className="mx-auto max-w-3xl">

            <span className="text-sm font-bold uppercase tracking-[0.2em] text-green-200">
              Empieza a aprender con nosotros
            </span>

            <h2 className="mb-6 mt-4 text-3xl font-extrabold leading-tight text-white md:text-4xl">
              Encuentra el grupo que mejor se adapta a tus objetivos
            </h2>

            <p className="mb-9 text-lg leading-8 text-white">
              Consulta nuestras modalidades grupales, las asignaturas
              disponibles y las próximas convocatorias. Estaremos
              encantados de orientarte.
            </p>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex rounded-2xl bg-green-500 px-9 py-5 text-lg font-bold text-white shadow-lg transition hover:-translate-y-1 hover:bg-green-600"
            >
              Solicitar información por WhatsApp
            </a>

          </div>

        </section>

        {/* CONTACTO */}

        <section
          id="contacto"
          className="scroll-mt-24 rounded-3xl border border-slate-100 bg-white p-8 shadow-xl md:p-10"
        >

          <h2 className="mb-4 text-3xl font-extrabold text-blue-900">
            Solicita información sobre nuestras clases grupales
          </h2>

          <p className="mb-8 text-lg leading-8 text-gray-600">
            Si tienes dudas sobre las clases grupales, las modalidades,
            las asignaturas o la disponibilidad de los grupos, contacta
            con Mente Abierta Academia. Te ayudaremos a encontrar
            la opción que mejor se adapte a tus necesidades.
          </p>

          <ContactForm />

        </section>

      </div>

    </main>
  );
}
