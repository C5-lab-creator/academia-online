

import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Clases de Bachillerato y PAU en Málaga | Mente Abierta",
  description:
    "Clases particulares de Bachillerato y preparación PAU en Química, Física y Matemáticas. Online en toda España y presenciales a domicilio o en centros colaboradores en Málaga, Nerja y Vélez-Málaga.",
  keywords: [
    "clases particulares bachillerato Málaga",
    "preparación PAU Málaga",
    "clases particulares selectividad Málaga",
    "preparación selectividad Málaga",
    "clases química bachillerato",
    "clases física bachillerato",
    "clases matemáticas bachillerato",
    "preparación química PAU",
    "preparación física PAU",
    "preparación matemáticas PAU",
    "clases particulares bachillerato online",
    "preparación PAU online",
    "clases particulares Nerja",
    "clases particulares Vélez-Málaga",
  ],
  openGraph: {
    title: "Clases de Bachillerato y preparación PAU | Mente Abierta",
    description:
      "Refuerzo de Química, Física y Matemáticas y preparación de la PAU. Clases online y presenciales en Málaga y la Axarquía.",
    type: "website",
    locale: "es_ES",
  },
};

const whatsapp =
  "https://wa.me/34604332608?text=Hola%2C%20me%20gustar%C3%ADa%20recibir%20informaci%C3%B3n%20sobre%20las%20clases%20de%20Bachillerato.";

const asignaturas = [
  {
    title: "Química de Bachillerato",
    description:
      "Comprende los conceptos fundamentales de Química, aprende a resolver problemas y practica ejercicios de examen para preparar la PAU.",
    href: "/clases/bachillerato/quimicabach",
    icon: "🧪",
    keywords: [
      "Química de 1.º y 2.º",
      "Problemas y formulación",
      "Preparación PAU",
    ],
  },
  {
    title: "Matemáticas de Bachillerato",
    description:
      "Refuerza los contenidos matemáticos, desarrolla estrategias para resolver problemas y practica ejercicios de evaluación y de la PAU.",
    href: "/clases/bachillerato/matematicasbach",
    icon: "📐",
    keywords: [
      "Matemáticas de Bachillerato",
      "Resolución de problemas",
      "Preparación PAU",
    ],
  },
  {
    title: "Física de Bachillerato",
    description:
      "Trabaja los principios de Física, comprende los procedimientos de resolución y practica ejercicios adaptados al nivel de Bachillerato.",
    href: "/clases/bachillerato/fisicabach",
    icon: "⚛️",
    keywords: [
      "Mecánica y electricidad",
      "Problemas prácticos",
      "Preparación PAU",
    ],
  },
];

const structuredData = {
  "@context": "https://schema.org",
  "@type": "EducationalOrganization",
  name: "Mente Abierta Academia",
  description:
    "Clases particulares de Bachillerato y preparación PAU en Química, Física y Matemáticas. Clases online y presenciales a domicilio o en centros colaboradores.",
  telephone: "+34604332608",
  areaServed: [
    { "@type": "City", name: "Málaga" },
    { "@type": "City", name: "Nerja" },
    { "@type": "City", name: "Vélez-Málaga" },
    { "@type": "Country", name: "España" },
  ],
  contactPoint: {
    "@type": "ContactPoint",
    telephone: "+34604332608",
    contactType: "Atención al estudiante",
    availableLanguage: "Spanish",
  },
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

      {/* Datos estructurados */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(
            /</g,
            "\\u003c"
          ),
        }}
      />

      {/* Cabecera */}
      <header className="max-w-4xl mx-auto text-center mb-12">

        <p className="text-sm font-semibold uppercase tracking-wide text-green-700 mb-3">
          Mente Abierta Academia
        </p>

        <h1 className="text-4xl md:text-5xl font-bold text-blue-900 mb-6">
          Clases particulares Química, Física y Matemáticas de Bachillerato y preparación de selectividad (PAU)
        </h1>

        <p className="text-lg text-gray-700 leading-relaxed mb-5">
          Clases particulares de Química, Física y Matemáticas
          para estudiantes de 1.º y 2.º de Bachillerato.
          Trabajamos la comprensión de los contenidos,
          la resolución de ejercicios y la preparación
          de exámenes y pruebas de acceso a la universidad.
        </p>

        <p className="text-gray-700 leading-relaxed mb-7">
          Clases online en toda España y clases presenciales
          a domicilio o en centros colaboradores en Málaga,
          Nerja y Vélez-Málaga, según disponibilidad.
        </p>

        <Link
          href={whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block bg-green-600 hover:bg-green-700 text-white font-bold px-8 py-4 rounded-xl transition-colors"
        >
          Consultar clases por WhatsApp
        </Link>

      </header>

      {/* Qué ofrecemos */}
      <section className="max-w-4xl mx-auto mb-14">

        <h2 className="text-2xl md:text-3xl font-bold text-blue-900 mb-5">
          ¿Cómo son nuestras clases de Bachillerato?
        </h2>

        <p className="text-gray-700 text-lg leading-relaxed mb-5">
          Cada estudiante tiene unas necesidades y un ritmo
          de aprendizaje diferentes. Por eso, las clases
          se adaptan a los contenidos del curso y a las
          dificultades de cada alumno. Trabajamos tanto
          la comprensión de la materia como la aplicación
          práctica de los conocimientos.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">

          <div className="curso">
            <h3 className="text-xl font-bold text-blue-900 mb-3">
              Comprensión de conceptos
            </h3>
            <p className="text-gray-700">
              Explicaciones claras, esquemas y ejemplos
              para comprender los fundamentos de cada
              asignatura y consolidar los contenidos.
            </p>
          </div>

          <div className="curso">
            <h3 className="text-xl font-bold text-blue-900 mb-3">
              Resolución de ejercicios
            </h3>
            <p className="text-gray-700">
              Práctica guiada de problemas y ejercicios
              para aprender a aplicar los conocimientos
              y mejorar la capacidad de razonamiento.
            </p>
          </div>

          <div className="curso">
            <h3 className="text-xl font-bold text-blue-900 mb-3">
              Preparación de la PAU
            </h3>
            <p className="text-gray-700">
              Trabajo con modelos de examen, ejercicios
              de convocatorias anteriores y simulacros
              para afrontar la prueba con mayor seguridad.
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
            Clases particulares de ciencias para 1.º y 2.º
            de Bachillerato. Selecciona la asignatura para
            conocer los contenidos y la preparación disponible.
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

      {/* Preparación PAU */}
      <section className="max-w-4xl mx-auto mb-14">

        <h2 className="text-2xl md:text-3xl font-bold text-blue-900 mb-5">
          Preparación de la PAU en Química, Física y Matemáticas
        </h2>

        <p className="text-gray-700 text-lg leading-relaxed mb-5">
          La preparación de la Prueba de Acceso a la Universidad
          requiere conocer los contenidos de cada asignatura
          y saber aplicarlos en situaciones de examen.
          Por eso, dedicamos especial atención a la práctica
          de ejercicios y a la resolución de problemas.
        </p>

        <ul className="space-y-3 text-gray-700">

          <li>✓ Repaso de los contenidos fundamentales de cada materia.</li>
          <li>✓ Resolución de ejercicios de convocatorias anteriores.</li>
          <li>✓ Práctica de problemas y modelos de examen.</li>
          <li>✓ Identificación y corrección de errores frecuentes.</li>

        </ul>

      </section>

      {/* Modalidad */}
      <section className="max-w-4xl mx-auto mb-14">

        <h2 className="text-2xl md:text-3xl font-bold text-blue-900 mb-5">
          Clases online y presenciales en Málaga y la Axarquía
        </h2>

        <p className="text-gray-700 text-lg leading-relaxed mb-5">
          En Mente Abierta ofrecemos distintas modalidades
          de clases particulares para facilitar el aprendizaje
          y adaptarnos a las necesidades de cada estudiante.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          <div className="curso">
            <h3 className="text-xl font-bold text-blue-900 mb-3">
              Clases online
            </h3>
            <p className="text-gray-700 leading-relaxed">
              Clases particulares online para estudiantes
              de Bachillerato de cualquier punto de España.
              Una modalidad flexible para reforzar las
              asignaturas y preparar la PAU desde casa.
            </p>
          </div>

          <div className="curso">
            <h3 className="text-xl font-bold text-blue-900 mb-3">
              Clases presenciales
            </h3>
            <p className="text-gray-700 leading-relaxed">
              Clases presenciales a domicilio o en centros
              colaboradores en Málaga, Nerja y Vélez-Málaga.
              La disponibilidad depende de la localidad,
              los horarios y la organización de las clases.
            </p>
          </div>

        </div>
      </section>

      {/* Preguntas frecuentes */}
      <section className="max-w-4xl mx-auto mb-14">

        <h2 className="text-2xl md:text-3xl font-bold text-blue-900 mb-6">
          Preguntas frecuentes sobre las clases de Bachillerato
        </h2>

        <div className="space-y-6">

          <div>
            <h3 className="text-lg font-bold text-blue-900 mb-2">
              ¿Preparáis la PAU de Andalucía?
            </h3>
            <p className="text-gray-700 leading-relaxed">
              Sí. Ofrecemos preparación de Química, Física
              y Matemáticas para la PAU, trabajando los
              contenidos y ejercicios propios de las pruebas.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-bold text-blue-900 mb-2">
              ¿Dais clases de 1.º y 2.º de Bachillerato?
            </h3>
            <p className="text-gray-700 leading-relaxed">
              Sí. Ofrecemos apoyo académico para ambos cursos,
              adaptando las clases al temario y al nivel
              de cada estudiante.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-bold text-blue-900 mb-2">
              ¿Se pueden recibir clases online?
            </h3>
            <p className="text-gray-700 leading-relaxed">
              Sí. Impartimos clases online para estudiantes
              de toda España.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-bold text-blue-900 mb-2">
              ¿Dónde ofrecéis clases presenciales?
            </h3>
            <p className="text-gray-700 leading-relaxed">
              Ofrecemos clases a domicilio o en centros
              colaboradores en Málaga, Nerja y Vélez-Málaga,
              según disponibilidad.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-bold text-blue-900 mb-2">
              ¿Qué asignaturas preparáis?
            </h3>
            <p className="text-gray-700 leading-relaxed">
              Impartimos clases particulares de Química,
              Física y Matemáticas de Bachillerato y
              preparación de estas materias para la PAU.
            </p>
          </div>

        </div>
      </section>

      {/* CTA */}
      <section className="text-center bg-gradient-to-r from-blue-50 to-green-50 rounded-2xl p-8 md:p-10">

        <h2 className="text-2xl md:text-3xl font-bold text-blue-900 mb-4">
          ¿Necesitas apoyo en Bachillerato o para preparar la PAU?
        </h2>

        <p className="text-gray-700 text-lg mb-6 max-w-2xl mx-auto">
          Cuéntanos qué asignatura estás preparando,
          en qué curso estás y qué tipo de apoyo necesitas.
          Te informaremos sobre las modalidades y la
          disponibilidad de las clases.
        </p>

        <Link
          href={whatsapp}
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
