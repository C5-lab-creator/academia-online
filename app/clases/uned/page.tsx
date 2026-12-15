
import Link from "next/link";
import Image from "next/image";
import ContactForm from "./contact";

export const metadata = {
  title:
    "Clases Particulares UNED de Física y Química | Mente Abierta",
  description:
    "Clases particulares para estudiantes de la UNED: apoyo en Física y Química, resolución de ejercicios y preparación de exámenes. Clases online y presenciales en Málaga, Nerja y Vélez-Málaga.",
  openGraph: {
    title: "Clases particulares para la UNED | Mente Abierta Academia",
    description:
      "Apoyo personalizado en asignaturas de Física y Química para estudiantes de la UNED. Preparación de ejercicios y exámenes.",
    type: "website",
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "EducationalOrganization",
  name: "Mente Abierta Academia",
  description:
    "Clases particulares de Física y Química para estudiantes de la UNED, con apoyo académico y preparación de exámenes.",
  areaServed: [
    { "@type": "City", name: "Málaga" },
    { "@type": "City", name: "Nerja" },
    { "@type": "City", name: "Vélez-Málaga" },
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Clases particulares para estudiantes de la UNED",
    itemListElement: [
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Course",
          name: "Apoyo en Física para la UNED",
          description:
            "Clases particulares de Física, resolución de problemas y preparación de exámenes.",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Course",
          name: "Apoyo en Química para la UNED",
          description:
            "Clases particulares de Química, explicación de conceptos y resolución de ejercicios.",
        },
      },
    ],
  },
};

export default function Uned() {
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
                Clases particulares para estudiantes de la UNED
              </h1>

              <p className="text-gray-700 text-lg leading-8 mb-5">
                ¿Estudias en la Universidad Nacional de Educación a
                Distancia y necesitas ayuda con alguna asignatura de
                Física o Química? En Mente Abierta Academia ofrecemos
                clases particulares adaptadas a los contenidos y al
                ritmo de estudio de cada estudiante.
              </p>

              <p className="text-gray-700 leading-7 mb-8">
                Trabajamos la comprensión de conceptos, la resolución
                de problemas y la preparación de pruebas y exámenes.
                Las clases se realizan principalmente online, con
                atención presencial en Málaga, Nerja y Vélez-Málaga
                según disponibilidad.
              </p>

              <Link
                href="/reservas?servicio=uned"
                className="inline-block bg-blue-900 hover:bg-blue-700 text-white px-8 py-4 rounded-xl font-semibold transition"
              >
                Reservar una clase
              </Link>

            </div>

            <div className="w-full md:w-96">

              <Image
                src="/uned.jpeg"
                alt="Clases particulares online para estudiantes de la UNED"
                width={450}
                height={320}
                priority
                className="rounded-2xl shadow-lg object-cover w-full"
              />

            </div>

          </div>

        </header>

        {/* SERVICIOS */}

        <section className="mb-14">

          <h2 className="text-3xl font-bold text-blue-900 text-center mb-4">
            Apoyo académico para asignaturas de la UNED
          </h2>

          <p className="text-gray-700 text-lg text-center max-w-3xl mx-auto mb-8">
            Clases de Física y Química orientadas a las necesidades
            de los estudiantes universitarios a distancia.
          </p>

          <div className="grid md:grid-cols-3 gap-8">

            <article className="bg-white rounded-3xl shadow-xl p-8">

              <div className="text-5xl mb-4" aria-hidden="true">
                📖
              </div>

              <h3 className="text-xl font-bold text-blue-900 mb-4">
                Clases personalizadas
              </h3>

              <p className="text-gray-700 leading-7">
                Apoyo en asignaturas de Física y Química, adaptando
                las explicaciones al temario, los materiales de estudio
                y las dificultades de cada estudiante.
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
                Repaso de conceptos fundamentales, resolución de
                ejercicios y práctica con modelos y materiales
                de evaluación disponibles.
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
                Sesiones en directo mediante pizarra digital para
                explicar contenidos, desarrollar problemas y resolver
                dudas desde cualquier lugar.
              </p>

            </article>

          </div>

        </section>

        {/* MATERIAS */}

        <section className="bg-white rounded-3xl shadow-xl p-8 md:p-10 mb-12">

          <h2 className="text-3xl font-bold text-blue-900 mb-6">
            ¿Qué asignaturas de Física y Química trabajamos?
          </h2>

          <p className="text-gray-700 leading-8 mb-5">
            Ofrecemos apoyo en asignaturas de ciencias de los estudios
            universitarios relacionados con Física y Química. El contenido
            de las clases se adapta a la asignatura concreta, al programa
            de estudio y a los objetivos académicos del estudiante.
          </p>

          <p className="text-gray-700 leading-8">
            Antes de comenzar, revisamos qué temas necesitas preparar,
            qué ejercicios te resultan más difíciles y qué fechas de
            evaluación tienes previstas.
          </p>

        </section>

        {/* METODOLOGÍA */}

        <section className="bg-white rounded-3xl shadow-xl p-8 md:p-10 mb-12">

          <h2 className="text-3xl font-bold text-blue-900 mb-8">
            Nuestra metodología para preparar las asignaturas de la UNED
          </h2>

          <p className="text-gray-700 leading-7 mb-6">
            El estudio universitario a distancia requiere organización,
            comprensión de los contenidos y práctica constante. Por eso,
            nuestras clases se centran en trabajar las dificultades
            concretas de cada estudiante.
          </p>

          <div className="grid md:grid-cols-2 gap-8 text-gray-700">

            <ul className="space-y-4">

              <li>✅ Explicación clara y adaptada de los conceptos.</li>
              <li>✅ Esquemas y resúmenes para organizar el estudio.</li>
              <li>✅ Resolución guiada de ejercicios y problemas.</li>
              <li>✅ Repaso de los contenidos más complejos.</li>

            </ul>

            <ul className="space-y-4">

              <li>✅ Clases online con pizarra digital.</li>
              <li>✅ Trabajo con materiales de estudio de la asignatura.</li>
              <li>✅ Preparación específica de exámenes.</li>
              <li>✅ Seguimiento adaptado al ritmo del estudiante.</li>

            </ul>

          </div>

        </section>

        {/* MODALIDADES */}

        <section className="bg-blue-900 text-white rounded-3xl shadow-xl p-10 mb-12">

          <h2 className="text-3xl font-bold mb-6">
            Modalidades de las clases para la UNED
          </h2>

          <div className="grid md:grid-cols-2 gap-6 text-lg">

            <div>
              <h3 className="font-bold mb-2">
                Clases individuales
              </h3>
              <p className="text-blue-100">
                Atención personalizada para trabajar los contenidos
                y resolver las dudas de cada estudiante.
              </p>
            </div>

            <div>
              <h3 className="font-bold mb-2">
                Grupos reducidos
              </h3>
              <p className="text-blue-100">
                Clases compartidas con otros estudiantes, sujetas
                a disponibilidad y compatibilidad de asignaturas.
              </p>
            </div>

            <div>
              <h3 className="font-bold mb-2">
                Clases intensivas
              </h3>
              <p className="text-blue-100">
                Sesiones de refuerzo para organizar el repaso
                y preparar próximas evaluaciones.
              </p>
            </div>

            <div>
              <h3 className="font-bold mb-2">
                Modalidad online
              </h3>
              <p className="text-blue-100">
                Clases en directo con pizarra digital desde cualquier
                lugar de España.
              </p>
            </div>

          </div>

        </section>

        {/* RESERVA */}

        <section className="text-center mb-14">

          <h2 className="text-2xl md:text-3xl font-bold text-blue-900 mb-5">
            ¿Necesitas apoyo para preparar tus exámenes de la UNED?
          </h2>

          <p className="text-gray-700 text-lg mb-7 max-w-2xl mx-auto">
            Cuéntanos qué grado estudias, qué asignatura necesitas
            preparar y cuáles son tus principales dificultades.
          </p>

          <Link
            href="/reservas?servicio=uned"
            className="inline-block bg-green-600 hover:bg-green-700 text-white text-xl font-bold px-10 py-5 rounded-2xl transition"
          >
            Reservar una clase
          </Link>

        </section>

        {/* CONTACTO */}

        <section
          className="bg-white rounded-3xl shadow-xl p-8 md:p-10"
          aria-labelledby="contacto-uned"
        >

          <h2
            id="contacto-uned"
            className="text-3xl font-bold text-blue-900 mb-4"
          >
            Solicita información sobre las clases para la UNED
          </h2>

          <p className="text-gray-700 text-lg mb-8">
            Si tienes dudas sobre alguna asignatura, quieres consultar
            disponibilidad o necesitas información sobre las modalidades
            de las clases, estaremos encantados de ayudarte.
          </p>

          <ContactForm />

        </section>

      </div>

    </main>
  );
}
