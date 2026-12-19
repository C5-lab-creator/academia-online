
import Link from "next/link";

export const metadata = {
  title:
    "Clases de Química Universitaria | Online y Málaga. Mente Abierta",
  description:
    "Clases particulares de Química para estudiantes universitarios. Química General, Orgánica, Inorgánica, Analítica y más. Apoyo personalizado online y presencial en Málaga, Nerja y Vélez-Málaga.",
    keywords: [
    "clases particulares universidad Málaga",
    "profesor química uned",
    "profesor química universidad",
    "clases quimica orgánica online",
    "clases quimica física online",
    "clases bioquímica",
    "clases particulares química Málaga",
    "clases química online",
    "clases particulares química farmacéutica",
    "química grado en medicina",
    "química grado en farmacia",
  ],
    openGraph: {
    title: "Clases particulares de Química Universitaria | Mente Abierta",
    description:
      "Apoyo universitario en asignaturas de Química. Explicaciones, ejercicios y preparación de exámenes con clases personalizadas.",
    type: "website",
  },
};

const asignaturas = [
  {
    nombre: "Química General",
    descripcion:
      "Refuerzo de los fundamentos de Química, estructura atómica, enlace químico, estequiometría, disoluciones y equilibrio químico.",
    href: "/clases/universidad/general",
  },
  {
    nombre: "Química Orgánica",
    descripcion:
      "Estudio de estructuras, grupos funcionales, nomenclatura, reacciones y mecanismos de Química Orgánica.",
    href: "/clases/universidad/organica",
  },
  {
    nombre: "Química Inorgánica",
    descripcion:
      "Apoyo en estructura y propiedades de los elementos, compuestos inorgánicos, enlace y reactividad.",
    href: "/clases/universidad/inorganica",
  },
  {
    nombre: "Química Física",
    descripcion:
      "Trabajo de termodinámica, cinética química, equilibrio y fundamentos físico-químicos de los sistemas.",
    href: "/clases/universidad/quifi",
  },
  {
    nombre: "Química Analítica",
    descripcion:
      "Resolución de problemas de análisis químico, volumetrías, equilibrios, técnicas instrumentales y cálculos analíticos.",
    href: "/clases/universidad/analitica",
  },
  {
    nombre: "Bioquímica",
    descripcion:
      "Refuerzo de biomoléculas, proteínas, enzimas, metabolismo y procesos bioquímicos fundamentales.",
    href: "/clases/universidad/bioquimica",
  },
  {
    nombre: "Ciencia de los Materiales",
    descripcion:
      "Estudio de la estructura, propiedades y comportamiento de los materiales y sus aplicaciones.",
    href: "/clases/universidad/cienciamateriales",
  },
  {
    nombre: "Química Farmacéutica",
    descripcion:
      "Apoyo en conceptos de química relacionados con el diseño, estructura, propiedades y actividad de compuestos farmacéuticos.",
    href: "/clases/universidad/quimicafarmaceutica",
  },
];

const structuredData = {
  "@context": "https://schema.org",
  "@type": "EducationalOrganization",
  name: "Mente Abierta Academia",
  description:
    "Clases particulares de Química para estudiantes universitarios, con apoyo personalizado en distintas asignaturas.",
  areaServed: [
    { "@type": "City", name: "Málaga" },
    { "@type": "City", name: "Nerja" },
    { "@type": "City", name: "Vélez-Málaga" },
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Clases universitarias de Química",
    itemListElement: asignaturas.map((asignatura, index) => ({
      "@type": "Offer",
      position: index + 1,
      itemOffered: {
        "@type": "Course",
        name: asignatura.nombre,
        description: asignatura.descripcion,
      },
    })),
  },
};

export default function Universidad() {
  return (
    <main className="max-w-6xl mx-auto px-6 py-8">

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
          Clases particulares de Química Universitaria
        </h1>

        <p className="text-lg text-gray-700 leading-relaxed mb-5">
          ¿Estudias un grado universitario y necesitas apoyo en alguna
          asignatura de Química? En Mente Abierta Academia ofrecemos
          clases particulares adaptadas al temario, nivel y necesidades
          de cada estudiante.
        </p>

        <p className="text-gray-700 leading-relaxed">
          Trabajamos distintas ramas de la Química mediante explicaciones
          personalizadas, resolución de problemas y preparación de
          parciales y exámenes finales. Las clases se realizan online en toda España
          y, según disponibilidad, de forma presencial en Málaga,
          Nerja y Vélez-Málaga.
        </p>

      </header>

      <div className="space-y-10">

        {/* Qué ofrecemos */}
        <section className="curso">

          <h2 className="text-2xl md:text-3xl font-bold text-blue-900 mb-4">
            Apoyo académico en Química para estudiantes universitarios
          </h2>

          <p className="text-gray-700 leading-relaxed mb-4">
            Las asignaturas de Química de los estudios universitarios
            requieren comprender conceptos teóricos y saber aplicarlos
            a ejercicios y problemas. Por eso, nuestras clases combinan
            explicaciones claras con práctica y resolución paso a paso.
          </p>

          <p className="text-gray-700 leading-relaxed">
            El contenido de las sesiones se adapta a la asignatura
            que estés cursando, al programa de tu universidad y a los
            objetivos académicos que quieras trabajar.
          </p>

        </section>

        {/* Asignaturas */}
        <section className="curso" id="asignaturas">

          <div className="text-center mb-8">

            <h2 className="text-2xl md:text-3xl font-bold text-blue-900 mb-3">
              Asignaturas de Química que trabajamos
            </h2>

            <p className="text-gray-700">
              Selecciona la materia para consultar los contenidos y
              el apoyo académico disponible.
            </p>

          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

            {asignaturas.map((asignatura) => (

              <Link
                key={asignatura.href}
                href={asignatura.href}
                className="curso block group transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
              >

                <h3 className="text-xl font-bold text-blue-900 mb-3 group-hover:text-green-700">
                  {asignatura.nombre}
                </h3>

                <p className="text-gray-700 leading-relaxed mb-4">
                  {asignatura.descripcion}
                </p>

                <span className="font-semibold text-blue-900">
                  Consultar clases →
                </span>

              </Link>

            ))}

          </div>

        </section>

        {/* Metodología */}
        <section className="curso">

          <h2 className="text-2xl md:text-3xl font-bold text-blue-900 mb-5">
            ¿Cómo son nuestras clases de Química?
          </h2>

          <p className="text-gray-700 leading-relaxed mb-5">
            Las sesiones se organizan teniendo en cuenta los contenidos
            de la asignatura, las dificultades del estudiante y las
            fechas de sus evaluaciones.
          </p>

          <ul className="list-disc pl-6 space-y-3 text-gray-700">

            <li>
              <strong>Explicaciones personalizadas:</strong> revisión
              de conceptos y fundamentos teóricos de cada materia.
            </li>

            <li>
              <strong>Pizarra digital:</strong> desarrollo de explicaciones
              y ejercicios durante las clases online.
            </li>

            <li>
              <strong>Resolución de problemas:</strong> práctica guiada
              de ejercicios y cálculos universitarios.
            </li>

            <li>
              <strong>Preparación de exámenes:</strong> trabajo sobre
              parciales, ejercicios y modelos de evaluación.
            </li>

            <li>
              <strong>Seguimiento individual:</strong> adaptación
              del ritmo y los contenidos a las necesidades académicas.
            </li>

          </ul>

        </section>

        {/* Modalidades */}
        <section className="curso">

          <h2 className="text-2xl md:text-3xl font-bold text-blue-900 mb-5">
            Modalidades de las clases universitarias
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

            <div>
              <h3 className="text-xl font-bold text-blue-900 mb-3">
                Clases online
              </h3>

              <p className="text-gray-700 leading-relaxed">
                Sesiones individuales mediante herramientas digitales
                y pizarra online para explicar conceptos, desarrollar
                ejercicios y resolver dudas en directo.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-bold text-blue-900 mb-3">
                Clases presenciales
              </h3>

              <p className="text-gray-700 leading-relaxed">
                Posibilidad de recibir clases presenciales en las
                localidades y horarios disponibles.
              </p>
            </div>

          </div>

          <p className="text-gray-700 mt-6">
            También se pueden organizar clases individuales o grupos
            reducidos, según disponibilidad y necesidades de los
            estudiantes.
          </p>

        </section>

      </div>
     
      <p className="mt-8 text-gray-600">
  ¿Estudias Formación Profesional y necesitas apoyo en
  química? Consulta nuestras{" "}
  <Link
    href="/clases/formacionprofesional"
    className="font-semibold text-blue-800 underline"
  >
    clases particulares de Química para FP
  </Link>.
</p>

      {/* Contacto */}
      <section className="text-center bg-gradient-to-r from-blue-50 to-green-50 rounded-2xl p-8 md:p-10 mt-12">

        <h2 className="text-2xl md:text-3xl font-bold text-blue-900 mb-4">
          ¿Necesitas ayuda con alguna asignatura de Química?
        </h2>

        <p className="text-gray-700 text-lg max-w-2xl mx-auto mb-6">
          Cuéntanos qué asignatura estás cursando, qué contenidos
          necesitas trabajar y cuándo tienes tu próximo examen.
          Te informaremos sobre las clases disponibles.
        </p>

        <Link
          href="https://wa.me/34604332608?text=Hola,%20me%20gustar%C3%ADa%20recibir%20informaci%C3%B3n%20sobre%20las%20clases%20universitarias%20de%20Qu%C3%ADmica."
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
