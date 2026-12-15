
import Link from "next/link";
import Image from "next/image";
import ContactForm from "./contact";

export const metadata = {
  title:
    "Preparación Acceso Universidad Mayores de 25 | Mente Abierta",
  description:
    "Prepara la prueba de acceso a la universidad para mayores de 25 años con clases particulares. Refuerzo de asignaturas, ejercicios y simulacros. Clases online y presenciales en Málaga, Nerja y Vélez-Málaga.",
  openGraph: {
    title:
      "Prueba de Acceso a la Universidad para Mayores de 25 años | Mente Abierta",
    description:
      "Clases particulares y preparación personalizada para superar la prueba de acceso a la universidad para mayores de 25 años.",
    type: "website",
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "EducationalOrganization",
  name: "Mente Abierta Academia",
  description:
    "Preparación y clases particulares para la prueba de acceso a la universidad para mayores de 25 años.",
  areaServed: [
    { "@type": "City", name: "Málaga" },
    { "@type": "City", name: "Nerja" },
    { "@type": "City", name: "Vélez-Málaga" },
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Preparación de la prueba de acceso a la universidad para mayores de 25 años",
    itemListElement: [
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Course",
          name: "Preparación de la prueba de acceso a la universidad para mayores de 25 años",
          description:
            "Clases particulares, refuerzo de contenidos, resolución de ejercicios y preparación de exámenes.",
        },
      },
    ],
  },
};

export default function Pruebasdeacceso() {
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
                Preparación de la prueba de acceso a la universidad para mayores de 25 años
              </h1>

              <p className="text-gray-700 text-lg leading-8 mb-5">
                ¿Quieres acceder a la universidad y tienes más de 25 años?
                En Mente Abierta Academia te ayudamos a preparar la prueba
                de acceso mediante clases particulares adaptadas a tus
                conocimientos previos, necesidades y objetivos académicos.
              </p>

              <p className="text-gray-700 leading-7 mb-8">
                Trabajamos los contenidos de las asignaturas, la resolución
                de ejercicios y la preparación de exámenes. Ofrecemos clases
                online y atención presencial en Málaga, Nerja y Vélez-Málaga,
                según disponibilidad.
              </p>

              <Link
                href="/reservas?servicio=pruebasdeacceso"
                className="inline-block bg-blue-900 hover:bg-blue-700 text-white px-8 py-4 rounded-xl font-semibold transition"
              >
                Reservar una clase
              </Link>

            </div>

            <div className="w-full md:w-96">

              <Image
                src="/pruebasdeacceso.jpeg"
                alt="Preparación de la prueba de acceso a la universidad para mayores de 25 años"
                width={450}
                height={320}
                priority
                className="rounded-2xl shadow-lg object-cover w-full"
              />

            </div>

          </div>

        </header>

        {/* INTRODUCCIÓN */}

        <section className="bg-white rounded-3xl shadow-xl p-8 md:p-10 mb-12">

          <h2 className="text-3xl font-bold text-blue-900 mb-5">
            ¿En qué consiste la preparación del acceso a la universidad para mayores de 25?
          </h2>

          <p className="text-gray-700 text-lg leading-8 mb-5">
            La prueba de acceso a la universidad para mayores de 25 años
            permite que las personas adultas puedan acceder a estudios
            universitarios sin disponer de los requisitos académicos
            habituales de acceso, siempre que cumplan las condiciones
            establecidas en la convocatoria correspondiente.
          </p>

          <p className="text-gray-700 leading-8">
            La preparación requiere organizar el estudio, comprender
            los contenidos de las distintas materias y practicar con
            ejercicios y modelos de examen. Por eso, adaptamos las clases
            al punto de partida de cada estudiante y a las materias
            que necesita preparar.
          </p>

        </section>

        {/* SERVICIOS */}

        <section className="mb-14">

          <h2 className="text-3xl font-bold text-blue-900 text-center mb-8">
            ¿Qué ofrecemos para preparar la prueba?
          </h2>

          <div className="grid md:grid-cols-3 gap-8">

            <article className="bg-white rounded-3xl shadow-xl p-8">

              <div className="text-5xl mb-4" aria-hidden="true">
                📖
              </div>

              <h3 className="text-xl font-bold text-blue-900 mb-4">
                Clases personalizadas
              </h3>

              <p className="text-gray-700 leading-7">
                Refuerzo de las materias de la prueba, teniendo en cuenta
                los conocimientos previos, el nivel y las necesidades
                de cada estudiante.
              </p>

            </article>

            <article className="bg-white rounded-3xl shadow-xl p-8">

              <div className="text-5xl mb-4" aria-hidden="true">
                📝
              </div>

              <h3 className="text-xl font-bold text-blue-900 mb-4">
                Preparación de exámenes
              </h3>

              <p className="text-gray-700 leading-7">
                Explicación de conceptos, elaboración de esquemas,
                resolución de ejercicios y práctica con modelos
                de examen de convocatorias anteriores.
              </p>

            </article>

            <article className="bg-white rounded-3xl shadow-xl p-8">

              <div className="text-5xl mb-4" aria-hidden="true">
                💻
              </div>

              <h3 className="text-xl font-bold text-blue-900 mb-4">
                Clases online
              </h3>

              <p className="text-gray-700 leading-7">
                Sesiones en directo mediante pizarra digital,
                con materiales de apoyo y seguimiento personalizado
                desde cualquier lugar.
              </p>

            </article>

          </div>

        </section>

        {/* MATERIAS */}

        <section className="bg-white rounded-3xl shadow-xl p-8 md:p-10 mb-12">

          <h2 className="text-3xl font-bold text-blue-900 mb-5">
            Preparación de las asignaturas de la prueba de acceso
          </h2>

          <p className="text-gray-700 leading-8 mb-5">
            La prueba de acceso para mayores de 25 años incluye una fase
            general y una fase específica. Las materias y opciones
            disponibles dependen de la normativa y de la convocatoria
            correspondiente.
          </p>

          <p className="text-gray-700 leading-8 mb-5">
            En Mente Abierta Academia organizamos las clases a partir
            de las asignaturas que necesitas preparar, priorizando
            los contenidos que requieren más trabajo y práctica.
          </p>

          <p className="text-gray-700 leading-8">
            Si nos indicas la universidad a la que quieres acceder
            y las materias elegidas, podremos orientarte sobre el
            apoyo académico disponible.
          </p>

        </section>

        {/* METODOLOGÍA */}

        <section className="bg-white rounded-3xl shadow-xl p-8 md:p-10 mb-12">

          <h2 className="text-3xl font-bold text-blue-900 mb-8">
            Nuestra metodología de preparación
          </h2>

          <div className="grid md:grid-cols-2 gap-8 text-gray-700">

            <ul className="space-y-4">

              <li>✅ Evaluación inicial de conocimientos.</li>
              <li>✅ Explicación clara de los contenidos.</li>
              <li>✅ Esquemas y resúmenes personalizados.</li>
              <li>✅ Resolución guiada de ejercicios.</li>

            </ul>

            <ul className="space-y-4">

              <li>✅ Clases online con pizarra digital.</li>
              <li>✅ Material de estudio adaptado.</li>
              <li>✅ Práctica con modelos de examen.</li>
              <li>✅ Seguimiento del progreso académico.</li>

            </ul>

          </div>

        </section>

        {/* MODALIDADES */}

        <section className="bg-blue-900 text-white rounded-3xl shadow-xl p-10 mb-12">

          <h2 className="text-3xl font-bold mb-6">
            Modalidades de las clases
          </h2>

          <div className="grid md:grid-cols-2 gap-6 text-lg">

            <div>
              <h3 className="font-bold mb-2">
                Clases individuales
              </h3>
              <p className="text-blue-100">
                Atención personalizada para trabajar las materias
                y dificultades de cada estudiante.
              </p>
            </div>

            <div>
              <h3 className="font-bold mb-2">
                Grupos reducidos
              </h3>
              <p className="text-blue-100">
                Clases compartidas con otros estudiantes, según
                disponibilidad y compatibilidad de horarios y materias.
              </p>
            </div>

            <div>
              <h3 className="font-bold mb-2">
                Clases intensivas
              </h3>
              <p className="text-blue-100">
                Refuerzo y repaso organizado para preparar las
                evaluaciones y próximas convocatorias.
              </p>
            </div>

            <div>
              <h3 className="font-bold mb-2">
                Modalidad online
              </h3>
              <p className="text-blue-100">
                Sesiones en directo con pizarra digital desde
                cualquier lugar de España.
              </p>
            </div>

          </div>

        </section>

        {/* RESERVA */}

        <section className="text-center mb-14">

          <h2 className="text-2xl md:text-3xl font-bold text-blue-900 mb-5">
            Empieza a preparar tu acceso a la universidad
          </h2>

          <p className="text-gray-700 text-lg mb-7 max-w-2xl mx-auto">
            Cuéntanos qué estudios quieres realizar, qué materias
            necesitas preparar y cuándo tienes previsto presentarte
            a la prueba.
          </p>

          <Link
            href="/reservas?servicio=pruebasdeacceso"
            className="inline-block bg-green-600 hover:bg-green-700 text-white text-xl font-bold px-10 py-5 rounded-2xl transition"
          >
            Reservar una clase
          </Link>

        </section>

        {/* CONTACTO */}

        <section
          className="bg-white rounded-3xl shadow-xl p-8 md:p-10"
          aria-labelledby="contacto-acceso"
        >

          <h2
            id="contacto-acceso"
            className="text-3xl font-bold text-blue-900 mb-4"
          >
            Solicita información sobre la preparación
          </h2>

          <p className="text-gray-700 text-lg mb-8">
            Si quieres consultar disponibilidad, resolver dudas
            sobre las asignaturas o recibir información sobre las
            clases, estaremos encantados de ayudarte.
          </p>

          <ContactForm />

        </section>

      </div>

    </main>
  );
}
