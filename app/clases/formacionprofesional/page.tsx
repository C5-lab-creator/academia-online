
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import ContactForm from "./contact";

const SITE_URL = "https://academia-menteabierta.com";
const PAGE_URL = `${SITE_URL}/formacionprofesional`;

export const metadata: Metadata = {
  title:
    "Clases de Química para FP | Grado Medio y Superior | Mente Abierta",

  description:
    "Clases particulares de Química para FP de Grado Medio y Superior. Química aplicada, formulación, análisis químico y laboratorio. Online y presencial en Málaga, Nerja y Vélez-Málaga.",

  keywords: [
    "clases de química para FP",
    "clases particulares de química FP",
    "profesor de química para FP",
    "química Formación Profesional",
    "apoyo química FP",
    "química aplicada FP",
    "formulación química FP",
    "análisis químico FP",
    "operaciones de laboratorio FP",
    "química industrial FP",
    "química Grado Medio",
    "química Grado Superior",
    "clases particulares FP",
    "refuerzo módulos profesionales",
    "preparación exámenes FP",
    "clases de química FP online",
    "clases de química FP Málaga",
    "clases de química FP Nerja",
    "clases de química FP Vélez-Málaga",
    "Mente Abierta Academia",
  ],

  alternates: {
    canonical: PAGE_URL,
  },

  openGraph: {
    title:
      "Clases de Química para FP | Grado Medio y Superior | Mente Abierta",
    description:
      "Apoyo especializado en Química para Formación Profesional. Formulación, química aplicada, análisis químico y laboratorio. Clases online y presenciales en Málaga, Nerja y Vélez-Málaga.",
    url: PAGE_URL,
    siteName: "Mente Abierta Academia",
    locale: "es_ES",
    type: "website",
    images: [
      {
        url: `${SITE_URL}/formacionprofesional.jpeg`,
        width: 1200,
        height: 630,
        alt: "Clases particulares de Química para Formación Profesional",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Clases de Química para FP | Mente Abierta",
    description:
      "Química para FP de Grado Medio y Superior. Clases online y presenciales en Málaga, Nerja y Vélez-Málaga.",
    images: [`${SITE_URL}/formacionprofesional.jpeg`],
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
      "@type": "EducationalOrganization",
      "@id": `${SITE_URL}/#organization`,
      name: "Mente Abierta Academia",
      url: SITE_URL,
      description:
        "Academia de apoyo académico y clases particulares para estudiantes de Formación Profesional, Grado Medio y Grado Superior.",
      areaServed: [
        {
          "@type": "City",
          name: "Málaga",
        },
        {
          "@type": "City",
          name: "Nerja",
        },
        {
          "@type": "City",
          name: "Vélez-Málaga",
        },
      ],
    },
    {
      "@type": "WebPage",
      "@id": `${PAGE_URL}#webpage`,
      url: PAGE_URL,
      name: "Clases particulares de Formación Profesional",
      description:
        "Clases particulares y apoyo académico para estudiantes de FP de Grado Medio y Superior.",
      inLanguage: "es-ES",
      about: {
        "@id": `${SITE_URL}/#organization`,
      },
      mainEntity: {
        "@id": `${PAGE_URL}#service`,
      },
    },
    {
      "@type": "Service",
      "@id": `${PAGE_URL}#service`,
      name: "Clases particulares de Formación Profesional",
      serviceType:
        "Apoyo académico para ciclos de Formación Profesional",
      description:
        "Clases particulares de matemáticas, física, química, biología y asignaturas técnicas para estudiantes de FP de Grado Medio y Superior.",
      provider: {
        "@id": `${SITE_URL}/#organization`,
      },
      areaServed: [
        {
          "@type": "City",
          name: "Málaga",
        },
        {
          "@type": "City",
          name: "Nerja",
        },
        {
          "@type": "City",
          name: "Vélez-Málaga",
        },
      ],
      availableChannel: {
        "@type": "ServiceChannel",
        serviceType: "Clases online y presenciales",
      },
    },
  ],
};

const servicios = [
  {
    icon: "📚",
    title: "Clases particulares personalizadas",
    description:
      "Apoyo académico adaptado al ciclo formativo, nivel y necesidades de cada estudiante, con explicaciones claras, ejemplos y ejercicios prácticos.",
  },
  {
    icon: "🧠",
    title: "Preparación de exámenes de FP",
    description:
      "Resolución de problemas, actividades y ejercicios. Preparación específica de pruebas, recuperaciones, evaluaciones y exámenes de módulos profesionales.",
  },
  {
    icon: "💻",
    title: "Clases de FP online",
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
    question:
      "¿Dónde puedo encontrar clases particulares de FP en Málaga?",
    answer:
      "Mente Abierta Academia ofrece apoyo académico para estudiantes de Formación Profesional en Málaga, con clases online y opciones presenciales según disponibilidad. Las sesiones se adaptan al ciclo formativo y a las asignaturas que necesita reforzar cada estudiante.",
  },
  {
    question:
      "¿Ofrecéis clases particulares para todos los ciclos de FP?",
    answer:
      "Ofrecemos apoyo en diferentes ciclos formativos de Grado Medio y Grado Superior, especialmente en asignaturas científicas, matemáticas y técnicas. Consultamos previamente el módulo y el temario para valorar cómo podemos ayudarte.",
  },
  {
    question:
      "¿En qué asignaturas de Formación Profesional podéis ayudarme?",
    answer:
      "Podemos trabajar matemáticas, física, química, biología, formulación, análisis químico, electricidad, mecánica y otras materias científicas y técnicas, dependiendo del ciclo formativo.",
  },
  {
    question:
      "¿Dais clases para Grado Medio y Grado Superior?",
    answer:
      "Sí. Adaptamos las clases al nivel de los ciclos de Grado Medio y Grado Superior, teniendo en cuenta los contenidos específicos de cada módulo profesional.",
  },
  {
    question:
      "¿Las clases de FP son online o presenciales?",
    answer:
      "Ofrecemos clases online y opciones de atención presencial en Málaga, Nerja y Vélez-Málaga, según disponibilidad.",
  },
  {
    question:
      "¿Preparáis asignaturas de FP de Grado Superior?",
    answer:
      "Sí. Ofrecemos apoyo en materias científicas, matemáticas y técnicas de ciclos de Grado Superior. Revisamos previamente el módulo, los contenidos y los ejercicios para adaptar las clases al nivel del estudiante.",
  },
  {
    question:
      "¿Se pueden preparar módulos profesionales de química y laboratorio?",
    answer:
      "Podemos trabajar contenidos de química general y aplicada, formulación, nomenclatura, análisis químico, operaciones de laboratorio y tratamiento de datos, siempre en función del temario del ciclo.",
  },
  {
    question:
      "¿Ofrecéis clases particulares de FP online?",
    answer:
      "Sí. Las clases online se realizan en directo y permiten explicar teoría, resolver ejercicios paso a paso y utilizar una pizarra digital para facilitar el aprendizaje.",
  },
  {
    question:
      "¿Puedo preparar un examen concreto?",
    answer:
      "Sí. Podemos organizar las clases para preparar evaluaciones, recuperaciones, pruebas parciales y exámenes finales, centrándonos en los contenidos que más necesitas reforzar.",
  },
  {
    question:
      "¿Qué ocurre si mi ciclo no aparece en la lista?",
    answer:
      "No hay problema. Consúltanos qué ciclo estás estudiando, qué módulo necesitas preparar y qué contenidos estás trabajando. Revisaremos tu temario para valorar el apoyo que podemos ofrecerte.",
  },
  {
    question:
      "¿Cómo puedo solicitar clases particulares de Formación Profesional?",
    answer:
      "Puedes solicitar información a través del formulario de contacto o reservar una clase desde nuestra página web. Indica tu ciclo formativo, el módulo que necesitas preparar y tus objetivos académicos.",
  },
];

export default function FormacionProfesional() {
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

        {/* CABECERA PRINCIPAL */}

        <header className="mb-12 rounded-3xl bg-white p-8 shadow-xl">

          <div className="flex flex-col items-center gap-10 md:flex-row">

            <div className="flex-1">

              <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-green-700">
                Mente Abierta Academia
              </p>

<h1 className="mb-6 text-4xl font-bold text-blue-900 md:text-5xl">
  Clases particulares de Química, Física y Matemáticas para FP
  de Grado Medio y Grado Superior
</h1>

              <p className="mb-5 text-lg leading-8 text-gray-700">
                ¿Estudias un ciclo de Formación Profesional y necesitas
                apoyo con alguna asignatura? En Mente Abierta Academia
                ofrecemos clases particulares para estudiantes de FP
                de Grado Medio y Grado Superior, adaptadas a los
                contenidos de cada ciclo formativo y a las necesidades
                de cada estudiante.
              </p>

              <p className="mb-8 leading-7 text-gray-700">
                Trabajamos especialmente el refuerzo de matemáticas,
                física, química, biología y asignaturas técnicas
                mediante explicaciones, esquemas, resolución de
                ejercicios y preparación de exámenes. Ofrecemos
                clases online y atención presencial en Málaga,
                Nerja y Vélez-Málaga, según disponibilidad.
              </p>

              <Link
                href="/reservas?servicio=formacionprofesional"
                className="inline-block rounded-xl bg-blue-900 px-8 py-4 font-semibold text-white transition hover:bg-blue-700"
              >
                Reservar una clase de FP
              </Link>

            </div>

            <div className="w-full md:w-96">

              <Image
                src="/formacionprofesional.jpeg"
                alt="Clases particulares de Formación Profesional de Grado Medio y Superior en Mente Abierta Academia"
                width={450}
                height={320}
                priority
                sizes="(max-width: 768px) 100vw, 384px"
                className="w-full rounded-2xl object-cover shadow-lg"
              />

            </div>

          </div>

        </header>

        {/* RESPUESTA DIRECTA GEO */}

        <section
          className="mb-12 rounded-3xl bg-white p-8 shadow-xl"
          aria-labelledby="apoyo-fp"
        >

          <h2
            id="apoyo-fp"
            className="mb-5 text-2xl font-bold text-blue-900"
          >
            ¿Dónde encontrar clases particulares de FP?
          </h2>

          <p className="mb-4 leading-8 text-gray-700">
            Mente Abierta Academia ofrece clases particulares
            para estudiantes de Formación Profesional de Grado
            Medio y Grado Superior. El apoyo académico incluye
            matemáticas, física, química, biología, electricidad,
            electrónica, mecánica y otras materias científicas
            y técnicas.
          </p>

          <p className="mb-4 leading-8 text-gray-700">
            Las clases se adaptan al ciclo formativo, al módulo
            profesional y al temario de cada estudiante. Se
            trabajan tanto los fundamentos teóricos como la
            resolución de ejercicios, actividades y preparación
            de exámenes.
          </p>

          <p className="leading-8 text-gray-700">
            Mente Abierta Academia ofrece clases online y
            atención presencial, según disponibilidad, en
            Málaga, Nerja y Vélez-Málaga.
          </p>

        </section>

{/* CLASES DE QUÍMICA PARA FP */}

<section
  className="mb-12 rounded-3xl border border-green-100 bg-white p-8 shadow-xl md:p-10"
  aria-labelledby="quimica-fp"
>
  <div className="mb-8">
    <span className="text-sm font-bold uppercase tracking-wide text-green-700">
      Especialidad en Formación Profesional
    </span>

    <h2
      id="quimica-fp"
      className="mt-3 text-3xl font-bold text-blue-900"
    >
      Clases particulares de Química para FP de Grado Medio y Superior
    </h2>

    <p className="mt-5 text-lg leading-8 text-gray-700">
      En Mente Abierta Academia ofrecemos clases particulares de
      Química para estudiantes de Formación Profesional que necesitan
      reforzar los contenidos de sus módulos profesionales, comprender
      los conceptos fundamentales y preparar sus exámenes.
    </p>

    <p className="mt-4 leading-8 text-gray-700">
      Trabajamos especialmente los contenidos de química general,
      química aplicada, formulación, nomenclatura, análisis químico
      y operaciones de laboratorio. Adaptamos las explicaciones
      y los ejercicios al ciclo formativo, al temario y al nivel
      de cada estudiante.
    </p>
  </div>

  <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">

    {[
      {
        title: "Química general y aplicada",
        description:
          "Estructura atómica, tabla periódica, enlaces químicos, propiedades de la materia y reacciones químicas.",
      },
      {
        title: "Formulación y nomenclatura",
        description:
          "Formulación inorgánica y orgánica, identificación de compuestos y nomenclatura química.",
      },
      {
        title: "Cálculos químicos",
        description:
          "Mol, masa molecular, estequiometría, reactivo limitante y cálculos relacionados con las reacciones químicas.",
      },
      {
        title: "Disoluciones y concentraciones",
        description:
          "Preparación de disoluciones, molaridad, porcentajes, diluciones y cálculos de concentraciones.",
      },
      {
        title: "Análisis químico",
        description:
          "Fundamentos del análisis químico, volumetrías, técnicas analíticas e interpretación de resultados.",
      },
      {
        title: "Operaciones de laboratorio",
        description:
          "Material de laboratorio, procedimientos básicos, técnicas experimentales y tratamiento de datos.",
      },
      {
        title: "Ácido-base y redox",
        description:
          "Equilibrio químico, pH, neutralización, oxidación-reducción y resolución de problemas.",
      },
      {
        title: "Química industrial",
        description:
          "Fundamentos de procesos químicos, transformaciones de sustancias y conceptos de química industrial.",
      },
      {
        title: "Preparación de exámenes",
        description:
          "Resolución de ejercicios de clase, actividades, pruebas parciales, recuperaciones y exámenes finales.",
      },
    ].map((item) => (
      <article
        key={item.title}
        className="rounded-2xl bg-gradient-to-br from-blue-50 to-green-50 p-6"
      >
        <h3 className="mb-3 text-lg font-bold text-blue-900">
          {item.title}
        </h3>

        <p className="leading-7 text-gray-700">
          {item.description}
        </p>
      </article>
    ))}

  </div>

  <div className="mt-10 rounded-2xl bg-blue-900 p-7 text-white">

    <h3 className="mb-4 text-xl font-bold">
      ¿Necesitas ayuda con Química en tu ciclo formativo?
    </h3>

    <p className="mb-6 leading-7 text-white/90">
      Tanto si estudias un ciclo de Grado Medio como uno de Grado
      Superior, podemos ayudarte a comprender la teoría, resolver
      problemas y preparar tus evaluaciones. Ofrecemos clases
      online y presenciales en Málaga, Nerja y Vélez-Málaga,
      según disponibilidad.
    </p>

    <Link
      href="/reservas?servicio=formacionprofesional"
      className="inline-flex rounded-xl bg-green-500 px-7 py-4 font-bold text-white transition hover:bg-green-600"
    >
      Reservar clases de Química para FP
    </Link>

  </div>
</section>

        {/* SERVICIOS */}

        <section
          className="mb-12 grid gap-8 md:grid-cols-3"
          aria-label="Servicios de clases particulares de Formación Profesional"
        >

          {servicios.map((servicio) => (
            <article
              key={servicio.title}
              className="rounded-3xl bg-white p-8 shadow-xl"
            >

              <div
                className="mb-4 text-5xl"
                aria-hidden="true"
              >
                {servicio.icon}
              </div>

              <h2 className="mb-4 text-xl font-bold text-blue-900">
                {servicio.title}
              </h2>

              <p className="leading-7 text-gray-700">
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

                        <span
                          aria-hidden="true"
                          className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-green-100 text-sm font-bold text-green-800"
                        >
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
              La presencia de cada asignatura depende del ciclo,
              del curso y del plan de estudios. La lista es
              orientativa y no implica que todos estos ciclos
              incluyan las mismas materias. Si no encuentras
              tu ciclo, consúltanos.
            </p>

          </div>

        </section>

        {/* ASIGNATURAS */}

        <section
          className="mb-12 rounded-3xl bg-white p-8 shadow-xl md:p-10"
        >

          <h2 className="mb-6 text-3xl font-bold text-blue-900">
            ¿En qué asignaturas de FP podemos ayudarte?
          </h2>

          <p className="mb-8 text-lg leading-8 text-gray-700">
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

                <span
                  aria-hidden="true"
                  className="font-bold text-green-700"
                >
                  ✓
                </span>

                <span className="leading-7 text-gray-700">
                  {asignatura}
                </span>

              </div>
            ))}

          </div>

          <p className="mt-8 leading-7 text-gray-700">
            También podemos revisar otros módulos profesionales
            relacionados con las ciencias, la tecnología y los
            fundamentos técnicos. Consúltanos tu temario para
            comprobar si podemos ayudarte.
          </p>

        </section>

        {/* METODOLOGÍA */}

        <section
          className="mb-12 rounded-3xl bg-white p-8 shadow-xl md:p-10"
        >

          <h2 className="mb-6 text-3xl font-bold text-blue-900">
            ¿Cómo trabajamos en las clases particulares de FP?
          </h2>

          <p className="mb-8 leading-8 text-gray-700">
            Nuestro objetivo es que comprendas los contenidos de
            cada módulo y puedas aplicar lo aprendido a los
            ejercicios, actividades y evaluaciones de tu ciclo
            formativo.
          </p>

          <div className="grid gap-8 text-gray-700 md:grid-cols-2">

            {[metodologia.slice(0, 4), metodologia.slice(4)].map(
              (grupo, index) => (
                <ul key={index} className="space-y-4">

                  {grupo.map((item) => (
                    <li key={item} className="flex gap-3">
                      <span aria-hidden="true">✅</span>
                      <span>{item}</span>
                    </li>
                  ))}

                </ul>
              )
            )}

          </div>

        </section>

        {/* MODALIDADES */}

        <section
          className="mb-12 rounded-3xl bg-blue-900 p-8 text-white shadow-xl md:p-10"
        >

          <h2 className="mb-6 text-3xl font-bold">
            Clases online y presenciales de Formación Profesional
          </h2>

          <div className="grid gap-8 md:grid-cols-2">

            <article className="rounded-2xl bg-white/10 p-6">

              <div className="mb-4 text-4xl" aria-hidden="true">
                💻
              </div>

              <p className="leading-7 text-white/85">
                Sesiones a distancia con apoyo de pizarra digital
                para explicar contenidos, resolver ejercicios y
                trabajar las dudas de cada asignatura.
              </p>

            </article>

            <article className="rounded-2xl bg-white/10 p-6">

              <div className="mb-4 text-4xl" aria-hidden="true">
                📍
              </div>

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


<p className="mt-8 text-gray-600 leading-7">
  ¿Estudias un grado universitario y necesitas ayuda con
  Química? Descubre nuestras{" "}
  <Link
    href="/clases/universidad"
    className="font-semibold text-blue-800 underline hover:text-blue-600"
  >
    clases particulares de Química para Universidad
  </Link>,
  con modalidad online y presencial en Málaga, Nerja y
  Vélez-Málaga.
</p>


        {/* SEO LOCAL */}

        <section className="mb-12 rounded-3xl bg-white p-8 shadow-xl md:p-10">

          <h2 className="mb-6 text-3xl font-bold text-blue-900">
            Clases particulares de FP en Málaga, Nerja y Vélez-Málaga
          </h2>

          <p className="mb-8 leading-8 text-gray-700">
            En Mente Abierta Academia ofrecemos apoyo académico
            para estudiantes de Formación Profesional que buscan
            reforzar sus asignaturas y preparar sus evaluaciones.
            Disponemos de clases online y opciones presenciales
            en distintas localidades de la provincia de Málaga,
            según disponibilidad.
          </p>

          <div className="grid gap-6 md:grid-cols-3">

            <article className="rounded-2xl bg-blue-50 p-6">

              <h3 className="mb-3 text-xl font-bold text-blue-900">
                FP en Málaga
              </h3>

              <p className="leading-7 text-gray-700">
                Refuerzo de matemáticas, física, química y
                asignaturas técnicas para estudiantes de ciclos
                formativos de Grado Medio y Superior en Málaga.
              </p>

            </article>

            <article className="rounded-2xl bg-blue-50 p-6">

              <h3 className="mb-3 text-xl font-bold text-blue-900">
                FP en Nerja
              </h3>

              <p className="leading-7 text-gray-700">
                Apoyo personalizado para estudiantes de
                Formación Profesional en Nerja, con clases
                adaptadas a sus módulos y necesidades académicas.
              </p>

            </article>

            <article className="rounded-2xl bg-blue-50 p-6">

              <h3 className="mb-3 text-xl font-bold text-blue-900">
                FP en Vélez-Málaga
              </h3>

              <p className="leading-7 text-gray-700">
                Clases particulares para reforzar contenidos
                científicos y técnicos de los ciclos formativos
                en Vélez-Málaga.
              </p>

            </article>

          </div>

        </section>


        {/* CTA RESERVA */}

        <section className="mb-14 text-center">

          <h2 className="mb-5 text-2xl font-bold text-blue-900 md:text-3xl">
            Empieza a preparar tus asignaturas de FP
          </h2>

          <p className="mx-auto mb-7 max-w-2xl text-lg text-gray-700">
            Cuéntanos qué ciclo formativo estás cursando y en qué
            asignatura necesitas ayuda. Adaptaremos las clases
            a tus necesidades.
          </p>

          <Link
            href="/reservas?servicio=formacionprofesional"
            className="inline-block rounded-2xl bg-green-600 px-10 py-5 text-xl font-bold text-white transition hover:bg-green-700"
          >
            Reservar una clase
          </Link>

        </section>

        {/* PREGUNTAS FRECUENTES */}

        <section className="mx-auto mb-14 max-w-5xl">

          <div className="mb-8 text-center">

            <span className="text-sm font-bold uppercase tracking-wide text-green-700">
              Resolvemos tus dudas
            </span>

            <h2 className="mt-3 text-3xl font-bold text-blue-900">
              Preguntas frecuentes sobre las clases particulares de FP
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
          className="rounded-3xl bg-white p-8 shadow-xl md:p-10"
          aria-labelledby="contacto-fp"
        >

          <h2
            id="contacto-fp"
            className="mb-4 text-3xl font-bold text-blue-900"
          >
            Solicita información sobre las clases de FP
          </h2>

          <p className="mb-8 text-lg text-gray-700">
            Si necesitas más información sobre nuestras clases
            de Formación Profesional, quieres consultar
            disponibilidad o deseas recibir asesoramiento
            personalizado, estaremos encantados de ayudarte.
          </p>

          <ContactForm />

        </section>

      </div>

    </main>
  );
}
