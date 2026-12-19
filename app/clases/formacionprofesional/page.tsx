
import Link from "next/link";
import Image from "next/image";
import ContactForm from "./contact";

export const metadata = {
  title:
    "Clases Particulares de FP y Formación Profesional | Mente Abierta",
  description:
    "Clases particulares para estudiantes de Formación Profesional (FP). Apoyo en matemáticas, física, química, tecnología y asignaturas técnicas de ciclos de Grado Medio y Superior. Clases online y presenciales en Málaga, Nerja y Vélez-Málaga.",
  keywords: [
    "clases particulares FP",
    "clases particulares formación profesional",
    "profesor particular FP",
    "apoyo académico formación profesional",
    "clases FP online",
    "preparación exámenes FP",
    "clases matemáticas FP",
    "clases física y química FP",
    "apoyo ciclos formativos grado superior",
    "apoyo ciclos formativos grado medio",
    "clases particulares Málaga",
    "clases particulares Nerja",
    "clases particulares Vélez-Málaga",
  ],
  openGraph: {
    title: "Clases particulares de Formación Profesional | Mente Abierta",
    description:
      "Apoyo personalizado para estudiantes de FP. Refuerzo de asignaturas, ejercicios prácticos y preparación de exámenes.",
    type: "website",
    locale: "es_ES",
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

const servicios = [
  {
    icon: "📚",
    title: "Clases personalizadas",
    description:
      "Apoyo académico adaptado al ciclo formativo, nivel y necesidades de cada estudiante, con explicaciones claras y ejercicios prácticos.",
  },
  {
    icon: "🧠",
    title: "Preparación de exámenes",
    description:
      "Resolución de problemas, actividades, ejercicios y preparación específica de pruebas, evaluaciones y exámenes de los módulos profesionales.",
  },
  {
    icon: "💻",
    title: "Clases online",
    description:
      "Clases en directo mediante pizarra digital, explicaciones paso a paso y seguimiento personalizado del aprendizaje.",
  },
];

const ciclosFormativos = [
  {
    familia: "Sanidad",
    ciclos: [
      "Cuidados Auxiliares de Enfermería",
      "Farmacia y Parafarmacia",
      "Emergencias Sanitarias",
      "Laboratorio Clínico y Biomédico",
      "Anatomía Patológica y Citodiagnóstico",
      "Imagen para el Diagnóstico y Medicina Nuclear",
      "Radioterapia y Dosimetría",
      "Dietética",
      "Higiene Bucodental",
      "Prótesis Dentales",
    ],
  },
  {
    familia: "Química",
    ciclos: [
      "Laboratorio de Análisis y de Control de Calidad",
      "Química Industrial",
      "Planta Química",
      "Operaciones de Laboratorio",
    ],
  },
  {
    familia: "Fabricación Mecánica",
    ciclos: [
      "Mecanizado",
      "Soldadura y Calderería",
      "Diseño en Fabricación Mecánica",
      "Programación de la Producción en Fabricación Mecánica",
      "Construcciones Metálicas",
    ],
  },
  {
    familia: "Electricidad y Electrónica",
    ciclos: [
      "Instalaciones Eléctricas y Automáticas",
      "Sistemas Electrotécnicos y Automatizados",
      "Automatización y Robótica Industrial",
      "Mantenimiento Electrónico",
      "Sistemas de Telecomunicaciones e Informáticos",
    ],
  },
  {
    familia: "Informática y Comunicaciones",
    ciclos: [
      "Sistemas Microinformáticos y Redes",
      "Desarrollo de Aplicaciones Web",
      "Desarrollo de Aplicaciones Multiplataforma",
      "Administración de Sistemas Informáticos en Red",
    ],
  },
  {
    familia: "Edificación y Obra Civil",
    ciclos: [
      "Obras de Interior, Decoración y Rehabilitación",
      "Proyectos de Edificación",
      "Proyectos de Obra Civil",
      "Organización y Control de Obras de Construcción",
    ],
  },
  {
    familia: "Transporte y Mantenimiento de Vehículos",
    ciclos: [
      "Electromecánica de Vehículos Automóviles",
      "Carrocería",
      "Automoción",
      "Mantenimiento Aeromecánico",
    ],
  },
  {
    familia: "Industrias Alimentarias",
    ciclos: [
      "Procesos y Calidad en la Industria Alimentaria",
      "Laboratorio de Análisis y de Control de Calidad",
      "Elaboración de Productos Alimenticios",
    ],
  },
];

const asignaturas = [
  "Matemáticas y matemáticas aplicadas.",
  "Física y fundamentos físicos.",
  "Química general y química aplicada.",
  "Biología y bioquímica.",
  "Formulación y nomenclatura química.",
  "Operaciones de laboratorio.",
  "Análisis químico e instrumental.",
  "Cálculo y resolución de problemas.",
  "Tecnología y fundamentos de ingeniería.",
  "Electricidad y electrónica básica.",
  "Mecánica y resistencia de materiales.",
  "Estadística y tratamiento de datos.",
];

const metodologia = [
  "Explicación paso a paso de los contenidos teóricos.",
  "Resolución guiada de ejercicios y casos prácticos.",
  "Elaboración de esquemas y resúmenes.",
  "Técnicas de estudio adaptadas a cada asignatura.",
  "Clases online con pizarra digital.",
  "Material de apoyo personalizado.",
  "Preparación de pruebas y exámenes.",
  "Seguimiento del trabajo y de las dificultades.",
];

const faqs = [
  {
    question: "¿Ofrecéis clases particulares para todos los ciclos de FP?",
    answer:
      "Ofrecemos apoyo en diferentes ciclos formativos de Grado Medio y Grado Superior, especialmente en asignaturas científicas, matemáticas y técnicas. Consultamos previamente el módulo y el temario para valorar cómo podemos ayudarte.",
  },
  {
    question: "¿En qué asignaturas de Formación Profesional podéis ayudarme?",
    answer:
      "Podemos trabajar matemáticas, física, química, biología, formulación, análisis químico, electricidad, mecánica y otras materias científicas y técnicas, dependiendo del ciclo formativo.",
  },
  {
    question: "¿Dais clases para Grado Medio y Grado Superior?",
    answer:
      "Sí. Adaptamos las clases al nivel de los ciclos de Grado Medio y Grado Superior, teniendo en cuenta los contenidos específicos de cada módulo profesional.",
  },
  {
    question: "¿Las clases son online o presenciales?",
    answer:
      "Ofrecemos clases online y opciones de atención presencial en Málaga, Nerja y Vélez-Málaga, según disponibilidad.",
  },
  {
    question: "¿Puedo preparar un examen concreto?",
    answer:
      "Sí. Podemos organizar las clases para preparar evaluaciones, recuperaciones, pruebas parciales y exámenes finales, centrándonos en los contenidos que más necesitas reforzar.",
  },
  {
    question: "¿Qué ocurre si mi ciclo no aparece en la lista?",
    answer:
      "No hay problema. Consúltanos qué ciclo estás estudiando, qué módulo necesitas preparar y qué contenidos estás trabajando. Revisaremos tu temario para valorar el apoyo que podemos ofrecerte.",
  },
];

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
                sizes="(max-width: 768px) 100vw, 384px"
                className="rounded-2xl shadow-lg object-cover w-full"
              />

            </div>

          </div>

        </header>

        {/* SERVICIOS */}

        <section
          className="grid md:grid-cols-3 gap-8 mb-12"
          aria-label="Características de las clases de Formación Profesional"
        >

          {servicios.map((servicio) => (
            <article
              key={servicio.title}
              className="bg-white rounded-3xl shadow-xl p-8"
            >

              <div className="text-5xl mb-4" aria-hidden="true">
                {servicio.icon}
              </div>

              <h2 className="text-xl font-bold text-blue-900 mb-4">
                {servicio.title}
              </h2>

              <p className="text-gray-700 leading-7">
                {servicio.description}
              </p>

            </article>
          ))}

        </section>

        {/* CICLOS FORMATIVOS */}

        <section className="mb-12">

          <div className="overflow-hidden rounded-3xl border border-green-100 bg-white p-8 shadow-xl md:p-10">

            <div className="mx-auto max-w-3xl text-center">

              <span className="text-sm font-bold uppercase tracking-wide text-green-700">
                Orientación académica
              </span>

              <h2 className="mt-3 text-3xl font-bold text-blue-900">
                ¿En qué ciclos formativos puedes necesitar apoyo académico?
              </h2>

              <p className="mt-5 text-lg leading-8 text-gray-700">
                Las asignaturas científicas y técnicas están presentes
                en numerosas familias profesionales de Formación
                Profesional. Estos son algunos de los ciclos de Grado
                Medio y Superior en los que puedes necesitar refuerzo
                en matemáticas, física, química y otras materias.
              </p>

            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">

              {ciclosFormativos.map((familia) => (
                <article
                  key={familia.familia}
                  className="rounded-2xl bg-gradient-to-br from-blue-50 to-green-50 p-6"
                >

                  <h3 className="mb-5 text-xl font-bold text-blue-900">
                    {familia.familia}
                  </h3>

                  <ul className="space-y-3">

                    {familia.ciclos.map((ciclo) => (
                      <li
                        key={ciclo}
                        className="flex items-start gap-3 text-gray-700"
                      >

                        <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-green-100 text-sm font-bold text-green-800">
                          ✓
                        </span>

                        <span className="leading-6">
                          {ciclo}
                        </span>

                      </li>
                    ))}

                  </ul>

                </article>
              ))}

            </div>

            <p className="mt-8 text-center text-sm leading-6 text-gray-500">
              La presencia de cada asignatura depende del ciclo, del
              curso y del plan de estudios. La lista es orientativa y
              no implica que todos estos ciclos incluyan las mismas
              materias. Si no encuentras tu ciclo, consúltanos.
            </p>

          </div>

        </section>

        {/* ASIGNATURAS */}

        <section className="bg-white rounded-3xl shadow-xl p-8 md:p-10 mb-12">

          <h2 className="text-3xl font-bold text-blue-900 mb-6">
            ¿En qué asignaturas de FP podemos ayudarte?
          </h2>

          <p className="text-gray-700 text-lg leading-8 mb-8">
            Ofrecemos apoyo en diferentes materias científicas y
            técnicas que pueden formar parte de los módulos de los
            ciclos formativos. Adaptamos las clases al temario y a
            las necesidades concretas de cada estudiante.
          </p>

          <div className="grid gap-5 md:grid-cols-2">

            {asignaturas.map((asignatura) => (
              <div
                key={asignatura}
                className="flex items-start gap-3 rounded-xl bg-blue-50 p-4"
              >

                <span className="font-bold text-green-700">✓</span>

                <span className="leading-7 text-gray-700">
                  {asignatura}
                </span>

              </div>
            ))}

          </div>

        </section>

        {/* METODOLOGÍA */}

        <section className="bg-white rounded-3xl shadow-xl p-8 md:p-10 mb-12">

          <h2 className="text-3xl font-bold text-blue-900 mb-6">
            ¿Cómo trabajamos en las clases de FP?
          </h2>

          <p className="text-gray-700 leading-8 mb-8">
            Nuestro objetivo es que comprendas los contenidos de cada
            módulo y puedas aplicar lo aprendido a los ejercicios,
            actividades y evaluaciones de tu ciclo formativo.
          </p>

          <div className="grid md:grid-cols-2 gap-8 text-gray-700">

            <ul className="space-y-4">

              {metodologia.slice(0, 4).map((item) => (
                <li key={item}>
                  <span aria-hidden="true">✅ </span>
                  {item}
                </li>
              ))}

            </ul>

            <ul className="space-y-4">

              {metodologia.slice(4).map((item) => (
                <li key={item}>
                  <span aria-hidden="true">✅ </span>
                  {item}
                </li>
              ))}

            </ul>

          </div>

        </section>

        {/* MODALIDADES */}

        <section className="bg-blue-900 text-white rounded-3xl shadow-xl p-8 md:p-10 mb-12">

          <h2 className="text-3xl font-bold mb-6">
            Clases online y presenciales de Formación Profesional
          </h2>

          <div className="grid md:grid-cols-2 gap-8">

            <article className="rounded-2xl bg-white/10 p-6">

              <div className="text-4xl mb-4">💻</div>


              <p className="leading-7 text-white/85">
                Sesiones a distancia con apoyo de pizarra digital
                para explicar contenidos, resolver ejercicios y
                trabajar las dudas de cada asignatura.
              </p>

            </article>

            <article className="rounded-2xl bg-white/10 p-6">

              <div className="text-4xl mb-4">📍</div>


              <p className="leading-7 text-white/85">
                Posibilidad de recibir apoyo académico presencial
                en Málaga, Nerja y Vélez-Málaga, según disponibilidad
                y organización de las clases.
              </p>

            </article>

          </div>

          <p className="mt-8 text-center text-sm text-white/75">
            Clases individuales y grupos reducidos. Consulta
            disponibilidad y horarios.
          </p>

        </section>

        {/* RESERVA */}

        <section className="text-center mb-14">

          <h2 className="text-2xl md:text-3xl font-bold text-blue-900 mb-5">
            Empieza a preparar tus asignaturas de FP
          </h2>

          <p className="text-gray-700 text-lg mb-7 max-w-2xl mx-auto">
            Cuéntanos qué ciclo formativo estás cursando y en qué
            asignatura necesitas ayuda. Adaptaremos las clases
            a tus necesidades.
          </p>

          <Link
            href="/reservas?servicio=formacionprofesional"
            className="inline-block bg-green-600 hover:bg-green-700 text-white text-xl font-bold px-10 py-5 rounded-2xl transition"
          >
            Reservar una clase
          </Link>

        </section>

        {/* PREGUNTAS FRECUENTES */}

        <section className="max-w-5xl mx-auto mb-14">

          <div className="text-center mb-8">

            <span className="text-sm font-bold uppercase tracking-wide text-green-700">
              Resolvemos tus dudas
            </span>

            <h2 className="mt-3 text-3xl font-bold text-blue-900">
              Preguntas frecuentes sobre las clases de FP
            </h2>

          </div>

          <div className="space-y-4">

            {faqs.map((faq) => (
              <article
                key={faq.question}
                className="rounded-2xl border border-gray-100 bg-white p-6 shadow-md"
              >

                <h3 className="text-lg font-bold text-blue-900">
                  {faq.question}
                </h3>

                <p className="mt-3 leading-7 text-gray-700">
                  {faq.answer}
                </p>

              </article>
            ))}

          </div>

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
            Formación Profesional, quieres consultar disponibilidad
            o deseas recibir asesoramiento personalizado, estaremos
            encantados de ayudarte.
          </p>

          <ContactForm />

        </section>

      </div>

    </main>
  );
}
