
import Link from "next/link";
import Image from "next/image";
import ContactForm from "./contact";

export const metadata = {
  title:
    "Clases Particulares de FP y Formación Profesional | Mente Abierta",
  description:
    "Apoyo académico para estudiantes de Formación Profesional (FP). Clases particulares de ciencias y asignaturas técnicas, resolución de ejercicios y preparación de exámenes. Online y presencial en Málaga, Nerja y Vélez-Málaga.",
  openGraph: {
    title: "Clases particulares de Formación Profesional | Mente Abierta",
    description:
      "Apoyo personalizado para estudiantes de FP. Refuerzo de asignaturas, ejercicios prácticos y preparación de exámenes.",
    type: "website",
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "EducationalOrganization",
  name: "Mente Abierta Academia",
  description:
    "Clases particulares y apoyo académico para estudiantes de Formación Profesional.",
  areaServed: [
    { "@type": "City", name: "Málaga" },
    { "@type": "City", name: "Nerja" },
    { "@type": "City", name: "Vélez-Málaga" },
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Clases particulares de Formación Profesional",
    itemListElement: [
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Course",
          name: "Apoyo académico para Formación Profesional",
          description:
            "Clases particulares adaptadas a las asignaturas y necesidades de cada ciclo formativo.",
        },
      },
    ],
  },
};

export default function FormacionProfesional() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-blue-50 via-white to-green-50 py-12 px-6">

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />

      <div className="max-w-7xl mx-auto">

        {/* CABECERA */}

        <header className="bg-white rounded-3xl shadow-xl p-8 mb-12">

          <div className="flex flex-col md:flex-row items-center gap-10">

            <div className="flex-1">

              <p className="text-sm font-semibold uppercase tracking-wide text-green-700 mb-3">
                Mente Abierta Academia
              </p>

              <h1 className="text-4xl md:text-5xl font-bold text-blue-900 mb-6">
                Clases particulares de Formación Profesional (FP)
              </h1>

              <p className="text-gray-700 text-lg leading-8 mb-5">
                ¿Estudias un ciclo de Formación Profesional y necesitas
                apoyo con alguna asignatura? En Mente Abierta Academia
                ofrecemos clases particulares adaptadas a los contenidos
                de cada ciclo formativo y a las necesidades de cada estudiante.
              </p>

              <p className="text-gray-700 leading-7 mb-8">
                Trabajamos especialmente el refuerzo de asignaturas
                científicas y técnicas mediante explicaciones, esquemas,
                resolución de ejercicios y preparación de exámenes.
                Ofrecemos clases online y atención presencial en Málaga,
                Nerja y Vélez-Málaga, según disponibilidad.
              </p>

              <Link
                href="/reservas?servicio=formacionprofesional"
                className="inline-block bg-blue-900 hover:bg-blue-700 text-white px-8 py-4 rounded-xl font-semibold transition"
              >
                Reservar una clase
              </Link>

            </div>

            <div className="w-full md:w-96">

              <Image
                src="/formacionprofesional.jpeg"
                alt="Clases particulares y apoyo académico para estudiantes de Formación Profesional"
                width={450}
                height={320}
                priority
                className="rounded-2xl shadow-lg object-cover w-full"
              />

            </div>

          </div>

        </header>

        {/* INFORMACIÓN GENERAL */}

        <section
          className="grid md:grid-cols-3 gap-8 mb-12"
          aria-label="Características de las clases de Formación Profesional"
        >

          <article className="bg-white rounded-3xl shadow-xl p-8">

            <div className="text-5xl mb-4" aria-hidden="true">
              📚
            </div>

            <h2 className="text-2xl font-bold text-blue-900 mb-4">
              ¿Qué ofrecemos?
            </h2>

            <p className="text-gray-700 leading-7">
              Clases particulares de apoyo para asignaturas científicas
              y técnicas de Formación Profesional. Adaptamos las sesiones
              al temario, al nivel y a las dificultades de cada estudiante.
            </p>

          </article>

          <article className="bg-white rounded-3xl shadow-xl p-8">

            <div className="text-5xl mb-4" aria-hidden="true">
              🧠
            </div>

            <h2 className="text-2xl font-bold text-blue-900 mb-4">
              Metodología personalizada
            </h2>

            <p className="text-gray-700 leading-7">
              Explicaciones claras, resolución de ejercicios, elaboración
              de esquemas y técnicas de estudio adaptadas al ritmo de
              aprendizaje de cada alumno.
            </p>

          </article>

          <article className="bg-white rounded-3xl shadow-xl p-8">

            <div className="text-5xl mb-4" aria-hidden="true">
              🎯
            </div>

            <h2 className="text-2xl font-bold text-blue-900 mb-4">
              Modalidades
            </h2>

            <ul className="list-disc pl-5 text-gray-700 space-y-2">
              <li>Clases individuales.</li>
              <li>Grupos reducidos.</li>
              <li>Clases online.</li>
              <li>Atención presencial según disponibilidad.</li>
              <li>Preparación de exámenes.</li>
            </ul>

          </article>

        </section>

        {/* ASIGNATURAS Y CONTENIDOS */}

        <section className="bg-white rounded-3xl shadow-xl p-8 md:p-10 mb-12">

          <h2 className="text-3xl font-bold text-blue-900 mb-6">
            Apoyo en asignaturas de Formación Profesional
          </h2>

          <p className="text-gray-700 text-lg leading-8 mb-5">
            Los contenidos de los ciclos de FP pueden variar según la
            familia profesional, el curso y el centro educativo. Por eso,
            antes de comenzar, identificamos qué asignaturas necesitas
            reforzar y qué contenidos estás trabajando.
          </p>

          <p className="text-gray-700 leading-8">
            Nuestro objetivo es ayudarte a comprender la teoría, aplicar
            los conocimientos a ejercicios y casos prácticos y preparar
            las evaluaciones de cada módulo.
          </p>

        </section>

        {/* METODOLOGÍA */}

        <section className="bg-white rounded-3xl shadow-xl p-8 md:p-10 mb-12">

          <h2 className="text-3xl font-bold text-blue-900 mb-8">
            ¿Cómo trabajamos en las clases de FP?
          </h2>

          <div className="grid md:grid-cols-2 gap-8 text-gray-700">

            <ul className="space-y-4">

              <li>
                <span aria-hidden="true">✅ </span>
                Explicación paso a paso de los contenidos teóricos.
              </li>

              <li>
                <span aria-hidden="true">✅ </span>
                Resolución de ejercicios y casos prácticos.
              </li>

              <li>
                <span aria-hidden="true">✅ </span>
                Elaboración de esquemas y resúmenes.
              </li>

              <li>
                <span aria-hidden="true">✅ </span>
                Técnicas de estudio adaptadas a cada asignatura.
              </li>

            </ul>

            <ul className="space-y-4">

              <li>
                <span aria-hidden="true">✅ </span>
                Clases online con pizarra digital.
              </li>

              <li>
                <span aria-hidden="true">✅ </span>
                Material de apoyo personalizado.
              </li>

              <li>
                <span aria-hidden="true">✅ </span>
                Preparación de pruebas y exámenes.
              </li>

              <li>
                <span aria-hidden="true">✅ </span>
                Seguimiento del trabajo y de las dificultades.
              </li>

            </ul>

          </div>

        </section>

        {/* MODALIDADES */}

        <section className="bg-white rounded-3xl shadow-xl p-8 md:p-10 mb-12">

          <h2 className="text-3xl font-bold text-blue-900 mb-6">
            Clases online y presenciales de Formación Profesional
          </h2>

          <div className="grid md:grid-cols-2 gap-8">

            <article>

              <h3 className="text-xl font-bold text-blue-900 mb-3">
                Clases online
              </h3>

              <p className="text-gray-700 leading-7">
                Sesiones a distancia con apoyo de pizarra digital para
                explicar contenidos, resolver ejercicios y trabajar
                las dudas de cada asignatura.
              </p>

            </article>

            <article>

              <h3 className="text-xl font-bold text-blue-900 mb-3">
                Clases presenciales
              </h3>

              <p className="text-gray-700 leading-7">
                Posibilidad de recibir apoyo académico presencial en
                Málaga, Nerja y Vélez-Málaga, según disponibilidad
                y organización de las clases.
              </p>

            </article>

          </div>

          <p className="text-gray-700 leading-7 mt-6">
            Las sesiones pueden organizarse de forma individual o en
            grupos reducidos, dependiendo de la asignatura y de las
            necesidades de los estudiantes.
          </p>

        </section>

        {/* RESERVA */}

        <section className="text-center mb-12">

          <h2 className="text-2xl md:text-3xl font-bold text-blue-900 mb-5">
            Empieza a preparar tus asignaturas de FP
          </h2>

          <p className="text-gray-700 text-lg mb-7 max-w-2xl mx-auto">
            Cuéntanos qué ciclo formativo estás cursando y en qué
            asignatura necesitas ayuda.
          </p>

          <Link
            href="/reservas?servicio=formacionprofesional"
            className="inline-block bg-green-600 hover:bg-green-700 text-white text-xl font-bold px-10 py-5 rounded-2xl transition"
          >
            Reservar una clase
          </Link>

        </section>

        {/* CONTACTO */}

        <section
          className="bg-white rounded-3xl shadow-xl p-8 md:p-10"
          aria-labelledby="contacto-fp"
        >

          <h2
            id="contacto-fp"
            className="text-3xl font-bold text-blue-900 mb-4"
          >
            Solicita información sobre las clases de FP
          </h2>

          <p className="text-gray-700 text-lg mb-8">
            Si necesitas más información sobre nuestras clases de
            Formación Profesional o quieres consultar disponibilidad,
            estaremos encantados de ayudarte.
          </p>

          <ContactForm />

        </section>

      </div>

    </main>
  );
}
