
import Link from "next/link";
import Image from "next/image";
import ScrollReveal from "../components/ScrollReveal";


export const metadata = {
  title:
    "Academia de Ciencias Online | Química, Física y Matemáticas – Mente Abierta",

  description:
    "Academia especializada en clases de Química, Física y Matemáticas para ESO, Bachillerato y Universidad. Preparación PAU y Selectividad, clases online y cursos grabados.",

  keywords: [
    "academia de ciencias online",
    "clases particulares de química",
    "clases de física online",
    "clases de matemáticas online",
    "academia preparación PAU",
    "preparación selectividad química",
    "preparación selectividad física",
    "preparación selectividad matemáticas",
    "clases particulares bachillerato Málaga",
    "profesor particular de química Málaga",
    "clases de ciencias para bachillerato",
    "clases de química universidad",
    "academia online de química",
  ],

  alternates: {
    canonical: "https://academia-menteabierta.com/academia",
  },

  openGraph: {
    title:
      "Academia Mente Abierta | Academia de Ciencias y Preparación PAU",
    description:
      "Aprende Química, Física y Matemáticas con clases especializadas para ESO, Bachillerato y Universidad. Prepara la PAU con clases online y formación flexible.",
    url: "https://academia-menteabierta.com/academia",
    siteName: "Academia Mente Abierta",
    locale: "es_ES",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title:
      "Academia Mente Abierta | Ciencias y Preparación PAU",
    description:
      "Clases de Química, Física y Matemáticas. ESO, Bachillerato, Universidad y preparación Selectividad PAU.",
  },
};


const ofrecemosClases = [
  "Refuerzo escolar y académico",
  "Preparación para Selectividad (PAU)",
  "Química de ESO y Bachillerato",
  "Física de ESO y Bachillerato",
  "Matemáticas",
  "Apoyo universitario",
  "Clases individuales",
  "Grupos reducidos",
  "Técnicas de estudio",
  "Planificación del aprendizaje",
  "Atención personalizada",
  "Adaptación al ritmo del estudiante",
];

const incluyenCursos = [
  "Vídeos explicativos en alta calidad",
  "Aprendizaje a tu propio ritmo",
  "Material descargable",
  "Ejercicios y casos prácticos",
  "Recursos complementarios",
  "Acceso desde cualquier dispositivo",
  "Formación flexible",
  "Acceso permanente",
  "Contenidos elaborados por profesionales",
];

const ventajas = [
  {
    icon: "🎯",
    title: "Atención personalizada",
    text: "Adaptamos las clases a los objetivos y necesidades de cada estudiante.",
  },
  {
    icon: "🧪",
    title: "Especialización en química, física y matemáticas",
    text: "Experiencia en Química, Física y Matemáticas.",
  },
  {
    icon: "🎓",
    title: "Preparación selectividad PAU",
    text: "Trabajo orientado a los contenidos y ejercicios de Selectividad.",
  },
  {
    icon: "💻",
    title: "Flexibilidad",
    text: "Clases online y cursos disponibles para aprender desde cualquier lugar.",
  },
];

const whatsappUrl =
  "https://wa.me/34604332608?text=Hola,%20me%20gustaría%20recibir%20información%20sobre%20las%20clases%20de%20Academia%20Mente%20Abierta.";

const cardClass =
  "group block bg-white rounded-2xl sm:rounded-3xl shadow-xl border border-gray-100 overflow-hidden hover:-translate-y-1 hover:shadow-2xl transition duration-300";

const imgClass =
  "rounded-xl sm:rounded-2xl shadow-lg object-cover w-full h-52 sm:h-64 lg:h-80";

const listClass =
  "grid sm:grid-cols-2 gap-x-6 gap-y-3 text-gray-700 text-sm sm:text-base leading-snug mb-6";

export default function Academia() {
  return (
    <main className="bg-gray-50 min-h-screen overflow-x-hidden">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12">

        {/* CABECERA */}

        <section className="text-center mb-10 sm:mb-16">

          <span className="inline-block bg-blue-100 text-blue-800 rounded-full px-5 py-2 text-sm font-bold mb-5">
            ACADEMIA MENTE ABIERTA
          </span>

          <h1 className="font-extrabold text-blue-900 mb-5 leading-tight"
            style={{ fontSize: "clamp(1.8rem, 6vw, 3rem)" }}>
            Academia online de Química, Física y Matemáticas para ESO, Bachillerato, preparación PAU y Universidad
          </h1>

          <p className="text-gray-600 text-base sm:text-lg max-w-4xl mx-auto leading-8">
            Formación académica personalizada en Química, Física y
            Matemáticas para estudiantes de ESO, Bachillerato y Universidad.
            Preparación para Selectividad (PAU), clases particulares y
            cursos online para avanzar con confianza y alcanzar tus
            objetivos académicos.
          </p>

        </section>

        {/* TARIFAS */}

        <section className="mb-10 sm:mb-14">

          <div className="bg-white border border-blue-100 rounded-2xl p-5 sm:p-7 shadow-md flex flex-col sm:flex-row items-center justify-between gap-5">

            <div className="text-center sm:text-left">
              <h2 className="text-xl sm:text-2xl font-bold text-blue-900 mb-2">
                Consulta nuestras tarifas
              </h2>
              <p className="text-gray-600">
                Información sobre los precios de los cursos y clases
                del curso académico 2026/27.
              </p>
            </div>

            <a
              href="/TARIFAS.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full sm:w-auto justify-center items-center min-h-[50px] bg-blue-700 hover:bg-blue-800 text-white px-7 py-3 rounded-xl font-semibold shadow-md transition"
            >
              📄 Consultar tarifas
            </a>

          </div>

        </section>

        {/* TARJETA CLASES PARTICULARES */}

        <ScrollReveal>

          <Link href="/clases" className={`${cardClass} mb-8 sm:mb-12`}>

            <div className="flex flex-col lg:flex-row items-center gap-6 sm:gap-10 p-4 sm:p-8">

              <div className="w-full lg:w-2/5 flex justify-center">
                <Image
                  src="/clases.jpeg"
                  alt="Clases particulares online de Química y preparación para Selectividad"
                  width={550}
                  height={400}
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className={imgClass}
                />
              </div>

              <div className="flex-1 min-w-0 w-full">

                <span className="inline-block bg-blue-100 text-blue-800 text-xs sm:text-sm font-bold rounded-full px-4 py-2 mb-4">
                  CLASES CON PROFESOR
                </span>

                <h2 className="text-2xl sm:text-3xl font-bold text-blue-900 mb-4 leading-tight">
                  Clases particulares y preparación para Selectividad
                </h2>

                <p className="text-gray-700 mb-4 leading-7">
                  Clases de Química, Física y Matemáticas dirigidas
                  a estudiantes de ESO, Bachillerato y Universidad.
                </p>

                <p className="text-gray-700 mb-5 leading-7">
                  Especialistas en la preparación de la Prueba de
                  Acceso a la Universidad (PAU). Trabajamos de forma
                  individualizada, adaptándonos al nivel, ritmo y
                  objetivos de cada estudiante.
                </p>

                <h3 className="text-lg sm:text-xl font-bold text-blue-900 mb-4">
                  ¿Qué ofrecemos?
                </h3>

                <ul className={listClass}>
                  {ofrecemosClases.map((item) => (
                    <li key={item} className="flex gap-2">
                      <span className="text-green-600 font-bold">✓</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2 mb-6">
                  <span className="bg-blue-50 text-blue-800 rounded-lg px-3 py-2 text-sm font-semibold">
                    💻 Modalidad online
                  </span>
                  <span className="bg-green-50 text-green-800 rounded-lg px-3 py-2 text-sm font-semibold">
                    👨‍🏫 Atención personalizada
                  </span>
                </div>

                <span className="flex sm:inline-flex w-full sm:w-auto justify-center items-center min-h-[50px] bg-blue-700 group-hover:bg-blue-800 text-white px-7 py-3 rounded-xl font-semibold transition">
                  Descubrir las clases →
                </span>

              </div>
            </div>

          </Link>

        </ScrollReveal>

        {/* TARJETA CURSOS GRABADOS */}

        <ScrollReveal>

          <Link href="/cursos" className={cardClass}>

            <div className="flex flex-col-reverse lg:flex-row items-center gap-6 sm:gap-10 p-4 sm:p-8">

              <div className="flex-1 min-w-0 w-full">

                <span className="inline-block bg-green-100 text-green-800 text-xs sm:text-sm font-bold rounded-full px-4 py-2 mb-4">
                  APRENDE A TU RITMO
                </span>

                <h2 className="text-2xl sm:text-3xl font-bold text-blue-900 mb-4 leading-tight">
                  Cursos online de Química, Física y Matemáticas
                </h2>

                <p className="text-gray-700 mb-4 leading-7">
                  Aprende desde cualquier lugar con nuestros cursos
                  grabados, diseñados para que puedas organizar tu
                  aprendizaje según tu disponibilidad.
                </p>

                <p className="text-gray-700 mb-5 leading-7">
                  Accede a explicaciones en vídeo, materiales
                  descargables y ejercicios prácticos para reforzar
                  tus conocimientos y avanzar de manera autónoma.
                </p>

                <h3 className="text-lg sm:text-xl font-bold text-blue-900 mb-4">
                  ¿Qué incluyen nuestros cursos?
                </h3>

                <ul className={listClass}>
                  {incluyenCursos.map((item) => (
                    <li key={item} className="flex gap-2">
                      <span className="text-green-600 font-bold">✓</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2 mb-6">
                  <span className="bg-green-50 text-green-800 rounded-lg px-3 py-2 text-sm font-semibold">
                    🎥 Clases grabadas
                  </span>
                  <span className="bg-blue-50 text-blue-800 rounded-lg px-3 py-2 text-sm font-semibold">
                    🌍 Acceso desde cualquier lugar
                  </span>
                </div>

                <span className="flex sm:inline-flex w-full sm:w-auto justify-center items-center min-h-[50px] bg-green-700 group-hover:bg-green-800 text-white px-7 py-3 rounded-xl font-semibold transition">
                  Explorar cursos →
                </span>

              </div>

              <div className="w-full lg:w-2/5 flex justify-center">
                <Image
                  src="/cursos.jpeg"
                  alt="Cursos online de formación académica"
                  width={550}
                  height={400}
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className={imgClass}
                />
              </div>

            </div>

          </Link>

        </ScrollReveal>

        {/* VENTAJAS */}

        <ScrollReveal>

          <section className="mt-12 sm:mt-16 bg-white rounded-2xl sm:rounded-3xl shadow-xl border border-gray-100 p-5 sm:p-10">

            <h2 className="text-2xl sm:text-3xl font-bold text-center text-blue-900 mb-4">
              ¿Por qué elegir Academia Mente Abierta?
            </h2>

            <p className="text-center text-gray-600 max-w-3xl mx-auto mb-8 leading-7">
              Nuestro objetivo es que cada estudiante encuentre
              una forma de aprender adaptada a sus necesidades.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">

              {ventajas.map((item) => (
                <div
                  key={item.title}
                  className="bg-blue-50 rounded-2xl p-5 text-center"
                >
                  <div className="text-4xl mb-4">{item.icon}</div>

                  <h3 className="font-bold text-blue-900 mb-3">
                    {item.title}
                  </h3>

                  <p className="text-gray-600 text-sm leading-6">
                    {item.text}
                  </p>
                </div>
              ))}

            </div>

          </section>

        </ScrollReveal>

        {/* CTA FINAL */}

        <section className="mt-12 sm:mt-16 bg-gradient-to-r from-blue-900 to-blue-700 rounded-3xl px-6 py-12 sm:py-16 text-center shadow-xl">

          <h2 className="text-2xl sm:text-3xl font-extrabold text-white mb-5">
            ¿Quieres mejorar tus resultados académicos?
          </h2>

          <p className="text-blue-50 text-base sm:text-lg max-w-2xl mx-auto mb-8 leading-7">
            Cuéntanos qué asignatura necesitas preparar y cuáles
            son tus objetivos. Te ayudaremos a encontrar la opción
            formativa más adecuada.
          </p>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex justify-center items-center w-full sm:w-auto min-h-[54px] bg-green-500 hover:bg-green-600 text-white px-9 py-4 rounded-xl font-bold text-lg transition"
          >
            Solicitar información por WhatsApp
          </a>

        </section>

      </div>

    </main>
  );
}
