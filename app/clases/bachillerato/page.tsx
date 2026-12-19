
import Link from "next/link";


export const metadata = {
  title:
    "Clases de Bachillerato y Preparación PAU | Málaga y Online",
  description:
    "Clases particulares de Bachillerato y preparación de la PAU en Química, Física y Matemáticas. Refuerzo de contenidos, resolución de ejercicios y simulacros de examen. Clases online en toda España y presenciales en Málaga, Nerja y Vélez-Málaga.",
  keywords: [
    "clases particulares bachillerato Málaga",
    "clases particulares selectividad Málaga",
    "preparación PAU Málaga",
    "preparación selectividad Málaga",
    "clases selectividad online",
    "preparación PAU online",
    "clases particulares bachillerato online",
    "profesor particular bachillerato",
    "clases química bachillerato",
    "clases física bachillerato",
    "clases matemáticas bachillerato",
    "preparación química PAU",
    "preparación física PAU",
    "preparación matemáticas PAU",
    "matemáticas EBAU online",
    "preparación exámenes acceso universidad",
    "clases particulares Nerja",
    "clases particulares Vélez-Málaga",
  ],
  openGraph: {
    title: "Clases de Bachillerato y preparación de la PAU | Mente Abierta",
    description:
      "Refuerzo de Química, Física y Matemáticas para Bachillerato y preparación de la PAU. Clases online y presenciales en Málaga.",
    type: "website",
    locale: "es_ES",
  },
};


const asignaturas = [
  {
    title: "Química de Bachillerato",
    description:
      "Comprende los conceptos fundamentales de Química, aprende a resolver problemas y practica ejercicios de examen para preparar la PAU.",
    href: "/clases/bachillerato/quimicabach",
    icon: "🧪",
    keywords: ["Química de 1.º y 2.º", "Problemas y formulación", "Preparación PAU"],
  },
  {
    title: "Matemáticas de Bachillerato",
    description:
      "Refuerza los contenidos matemáticos del curso, desarrolla estrategias para resolver problemas y practica ejercicios de evaluación.",
    href: "/clases/bachillerato/matematicasbach",
    icon: "📐",
    keywords: ["Matemáticas", "Resolución de problemas", "Preparación de exámenes"],
  },
  {
    title: "Física de Bachillerato",
    description:
      "Trabaja los principios de Física, comprende los procedimientos de resolución y practica ejercicios adaptados al nivel de Bachillerato.",
    href: "/clases/bachillerato/fisicabach",
    icon: "⚛️",
    keywords: ["Mecánica y electricidad", "Problemas prácticos", "Preparación PAU"],
  },
];

const structuredData = {
  "@context": "https://schema.org",
  "@type": "EducationalOrganization",
  name: "Mente Abierta Academia",
  description:
    "Clases particulares de Bachillerato y preparación de la PAU en Química, Física y Matemáticas.",
  areaServed: [
    { "@type": "City", name: "Málaga" },
    { "@type": "City", name: "Nerja" },
    { "@type": "City", name: "Vélez-Málaga" },
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Clases de Bachillerato",
    itemListElement: asignaturas.map((asignatura, index) => ({
      "@type": "Offer",
      position: index + 1,
      itemOffered: {
        "@type": "Course",
        name: asignatura.title,
        description: asignatura.description,
      },
    })),
  },
};

export default function BachilleratoPage() {
  return (
    <main className="max-w-7xl mx-auto px-6 py-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />

      {/* Cabecera */}
      <header className="max-w-4xl mx-auto text-center mb-12">
        <p className="text-sm font-semibold uppercase tracking-wide text-green-700 mb-3">
          Mente Abierta Academia
        </p>

        <h1 className="text-4xl md:text-5xl font-bold text-blue-900 mb-6">
          Clases particulares de Bachillerato y preparación de la PAU
        </h1>

        <p className="text-lg text-gray-700 leading-relaxed mb-5">
          Apoyo académico personalizado en Química, Física y Matemáticas
          para estudiantes de Bachillerato. Trabajamos la comprensión de
          los contenidos, la resolución de ejercicios y la preparación
          de exámenes y pruebas de acceso a la universidad.
        </p>

        <p className="text-gray-700 leading-relaxed">
          Ofrecemos clases online y atención presencial en Málaga,
          Nerja y Vélez-Málaga.
        </p>
      </header>

      {/* Qué ofrecemos */}
      <section className="max-w-4xl mx-auto mb-14">
        <h2 className="text-2xl md:text-3xl font-bold text-blue-900 mb-5">
          ¿Cómo son nuestras clases de Bachillerato?
        </h2>

        <p className="text-gray-700 text-lg leading-relaxed mb-5">
          Cada estudiante tiene unas necesidades y un ritmo de aprendizaje
          diferentes. Por eso, las clases se orientan a reforzar los
          contenidos que presentan mayor dificultad y a desarrollar
          estrategias para afrontar los ejercicios y exámenes con mayor
          seguridad.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="curso">
            <h3 className="text-xl font-bold text-blue-900 mb-3">
              Comprensión de conceptos
            </h3>
            <p className="text-gray-700">
              Explicaciones claras, esquemas y ejemplos para comprender
              los fundamentos de cada asignatura.
            </p>
          </div>

          <div className="curso">
            <h3 className="text-xl font-bold text-blue-900 mb-3">
              Resolución de ejercicios
            </h3>
            <p className="text-gray-700">
              Práctica guiada de problemas y ejercicios para aprender
              a aplicar los conocimientos.
            </p>
          </div>

          <div className="curso">
            <h3 className="text-xl font-bold text-blue-900 mb-3">
              Preparación de la PAU
            </h3>
            <p className="text-gray-700">
              Trabajo con modelos de examen y ejercicios similares
              a los de las pruebas de acceso a la universidad.
            </p>
          </div>
        </div>
      </section>

      {/* Asignaturas */}
      <section id="asignaturas" className="mb-14">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-blue-900 mb-3">
            Asignaturas de Bachillerato
          </h2>

          <p className="text-gray-700 text-lg max-w-3xl mx-auto">
            Selecciona la asignatura para conocer los contenidos,
            el enfoque de las clases y la preparación disponible.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {asignaturas.map((asignatura) => (
            <Link
              key={asignatura.href}
              href={asignatura.href}
              className="curso group block transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="text-4xl mb-4" aria-hidden="true">
                {asignatura.icon}
              </div>

              <h3 className="text-2xl font-bold text-blue-900 mb-4 group-hover:text-green-700">
                {asignatura.title}
              </h3>

              <p className="text-gray-700 leading-relaxed mb-5">
                {asignatura.description}
              </p>

              <ul className="space-y-2 mb-5">
                {asignatura.keywords.map((keyword) => (
                  <li
                    key={keyword}
                    className="text-sm text-gray-600 flex items-center gap-2"
                  >
                    <span className="text-green-700" aria-hidden="true">
                      ✓
                    </span>
                    {keyword}
                  </li>
                ))}
              </ul>

              <span className="font-semibold text-blue-900">
                Más información →
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Modalidad */}
      <section className="max-w-4xl mx-auto mb-14">
        <h2 className="text-2xl md:text-3xl font-bold text-blue-900 mb-5">
          Clases online y presenciales
        </h2>

        <p className="text-gray-700 text-lg leading-relaxed">
          Puedes recibir apoyo académico en modalidad online o presencial
          en las localidades donde ofrecemos este servicio. La modalidad
          se adapta a las necesidades del estudiante y a la disponibilidad
          de las clases.
        </p>
      </section>

      {/* CTA */}
      <section className="text-center bg-gradient-to-r from-blue-50 to-green-50 rounded-2xl p-8 md:p-10">
        <h2 className="text-2xl md:text-3xl font-bold text-blue-900 mb-4">
          ¿Necesitas apoyo en Bachillerato o para preparar la PAU?
        </h2>

        <p className="text-gray-700 text-lg mb-6 max-w-2xl mx-auto">
          Cuéntanos qué asignatura estás preparando y qué tipo de apoyo
          necesitas. Te informaremos sobre las clases disponibles.
        </p>

        <Link
          href="https://wa.me/34604332608?text=Hola,%20me%20gustaría%20recibir%20información%20sobre%20las%20clases%20de%20Bachillerato."
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block bg-green-600 hover:bg-green-700 text-white font-bold px-8 py-4 rounded-xl transition-colors"
        >
          Consultar clases por WhatsApp
        </Link>
      </section>
    </main>
  );
}
