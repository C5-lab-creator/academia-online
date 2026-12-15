
import Link from "next/link";
import Image from "next/image";

export const metadata = {
  title:
    "Terapia Ocupacional en Málaga y Granada | Mente Abierta",
  description:
    "Terapia ocupacional a domicilio y en centros colaboradores en Málaga y Granada. Atención infantil, integración sensorial, neurorrehabilitación, autonomía personal y estimulación cognitiva. Asesoramiento online a familias de toda España.",
  openGraph: {
    title: "Sesiones de Terapia Ocupacional | Mente Abierta",
    description:
      "Atención personalizada en terapia ocupacional en Málaga y Granada. Intervención infantil, adultos, personas mayores y asesoramiento online.",
    type: "website",
    locale: "es_ES",
  },
};

const services = [
  {
    icon: "👴",
    title: "Terapia ocupacional en personas mayores",
    description:
      "Intervenciones dirigidas a favorecer la autonomía personal, mantener las capacidades cognitivas y funcionales y promover un envejecimiento activo. Atención en procesos de deterioro cognitivo y demencias.",
    image: "/demencias.jpeg",
    alt: "Estimulación cognitiva y atención a personas mayores",
    href: "/estimulacioncognitiva/envejecimiento",
    tags: [
      "Envejecimiento activo",
      "Estimulación cognitiva",
      "Demencias",
      "Autonomía personal",
    ],
  },
  {
    icon: "💪",
    title: "Adultos y neurorrehabilitación",
    description:
      "Intervención individualizada para personas con daño cerebral adquirido y enfermedades neurológicas. Trabajamos las capacidades funcionales y la autonomía en las actividades de la vida diaria.",
    image: "/demencias.jpeg",
    alt: "Intervención individualizada en neurorrehabilitación",
    href: "/rehabilitacionfisica/rehabilitacion",
    tags: [
      "Daño cerebral adquirido",
      "Esclerosis múltiple",
      "Párkinson",
      "Autonomía funcional",
    ],
  },
  {
    icon: "🏠",
    title: "Adaptaciones del hogar",
    description:
      "Asesoramiento para adaptar los espacios domésticos, mejorar la accesibilidad y favorecer un entorno más seguro y funcional para personas mayores y personas con diversidad funcional.",
    image: "/demencias.jpeg",
    alt: "Adaptaciones del entorno doméstico para favorecer la autonomía",
    href: "/adaptacioneshogar",
    tags: [
      "Accesibilidad",
      "Seguridad",
      "Autonomía",
      "Adaptación del entorno",
    ],
  },
  {
    icon: "🧠",
    title: "Infancia y adolescencia",
    description:
      "Intervención especializada en las necesidades del desarrollo infantil. Trabajamos habilidades relacionadas con el procesamiento sensorial, la participación en las actividades cotidianas y el desarrollo de la autonomía.",
    image: "/demencias.jpeg",
    alt: "Terapia ocupacional infantil y desarrollo de habilidades",
    href: "/estimulacioncognitiva/neurodesarrollo",
    tags: [
      "Neurodesarrollo",
      "Integración sensorial",
      "TEA",
      "TDAH",
    ],
  },
  {
    icon: "🧘",
    title: "Bienestar y promoción de la salud",
    description:
      "Programas orientados al cuidado corporal, la prevención y la adquisición de hábitos saludables. Incluye actividades como la escuela de espalda y educación postural.",
    image: "/demencias.jpeg",
    alt: "Programa de bienestar y promoción de la salud",
    href: "/rehabilitacionfisica/escuelaespalda",
    tags: [
      "Escuela de espalda",
      "Educación postural",
      "Hábitos saludables",
    ],
  },
];

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "@id": "#terapia-ocupacional",
      name: "Sesiones de Terapia Ocupacional",
      serviceType: "Terapia ocupacional",
      description:
        "Atención individualizada en terapia ocupacional para infancia, adultos y personas mayores. Servicios a domicilio, en centros colaboradores y asesoramiento online a familias.",
      areaServed: [
        {
          "@type": "City",
          name: "Málaga",
        },
        {
          "@type": "City",
          name: "Granada",
        },
        {
          "@type": "Country",
          name: "España",
        },
      ],
      provider: {
        "@type": "Organization",
        name: "Mente Abierta Academia",
      },
      availableChannel: [
        {
          "@type": "ServiceChannel",
          serviceType: "Atención presencial a domicilio y en centros colaboradores",
        },
        {
          "@type": "ServiceChannel",
          serviceType: "Asesoramiento online a familias",
        },
      ],
    },
    {
      "@type": "ItemList",
      name: "Servicios de Terapia Ocupacional de Mente Abierta",
      itemListElement: services.map((service, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: service.title,
        url: service.href,
      })),
    },
  ],
};

const whatsappUrl =
  "https://wa.me/34604332608?text=Hola,%20me%20gustaría%20recibir%20información%20sobre%20las%20sesiones%20de%20terapia%20ocupacional%20de%20Mente%20Abierta.";

export default function Clases() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-blue-50 via-white to-green-50 px-6 py-12">

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />

      <div className="mx-auto max-w-7xl">

        {/* CABECERA */}

        <header className="mb-12 overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-xl">

          <div className="flex flex-col items-center gap-10 p-8 md:flex-row md:p-12">

            <div className="flex-1">

              <span className="mb-5 inline-flex rounded-full border border-green-200 bg-green-50 px-4 py-2 text-sm font-bold uppercase tracking-wider text-green-800">
                Mente Abierta · Terapia Ocupacional
              </span>

              <h1 className="mb-6 text-3xl font-extrabold leading-tight text-blue-900 md:text-5xl">
                Sesiones de Terapia Ocupacional en Málaga y Granada
              </h1>

              <p className="mb-5 text-lg leading-8 text-gray-600">
                En Mente Abierta ofrecemos sesiones individualizadas
                de terapia ocupacional dirigidas a favorecer la
                autonomía personal, el desarrollo de habilidades
                y la participación en las actividades de la vida diaria.
              </p>

              <p className="mb-7 text-base leading-8 text-gray-600">
                Atendemos a niños, adultos y personas mayores mediante
                intervención a domicilio y en centros colaboradores
                en Málaga y Granada. También ofrecemos asesoramiento
                online a familias de toda España.
              </p>

              <div className="flex flex-wrap gap-3">

                <Link
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-xl bg-green-600 px-6 py-3 font-bold text-white shadow-md transition hover:bg-green-700"
                >
                  Solicitar información
                </Link>

                <a
                  href="#servicios"
                  className="rounded-xl border border-blue-200 px-6 py-3 font-bold text-blue-900 transition hover:bg-blue-50"
                >
                  Ver las sesiones
                </a>

              </div>

            </div>

            <div className="w-full md:w-[42%]">

              <Image
                src="/demencias.jpeg"
                alt="Sesiones individualizadas de terapia ocupacional en Mente Abierta"
                width={550}
                height={420}
                priority
                sizes="(max-width: 768px) 100vw, 42vw"
                className="h-72 w-full rounded-2xl object-cover shadow-lg md:h-96"
              />

            </div>

          </div>
        </header>

        {/* INTRODUCCIÓN */}

        <section className="mb-16">

          <div className="mx-auto max-w-4xl text-center">

            <span className="text-sm font-bold uppercase tracking-[0.2em] text-green-700">
              Atención personalizada
            </span>

            <h2 className="mb-6 mt-3 text-3xl font-extrabold text-blue-900 md:text-4xl">
              Terapia ocupacional adaptada a cada persona
            </h2>

            <p className="text-lg leading-8 text-gray-600">
              La terapia ocupacional busca favorecer la autonomía,
              la funcionalidad y la participación de las personas
              en sus actividades cotidianas. Para ello, tenemos en
              cuenta sus capacidades, necesidades, entorno y objetivos
              individuales.
            </p>

            <p className="mt-5 text-lg leading-8 text-gray-600">
              En Mente Abierta diseñamos intervenciones adaptadas
              a cada etapa de la vida, trabajando conjuntamente
              con las familias cuando es necesario.
            </p>

          </div>

        </section>

{/* SERVICIOS */}

<section id="servicios" className="mb-20 scroll-mt-24">

  <div className="mb-12 text-center">

    <span className="text-sm font-bold uppercase tracking-[0.2em] text-green-700">
      Nuestras especialidades
    </span>

    <h2 className="mb-4 mt-3 text-3xl font-extrabold text-blue-900 md:text-4xl">
      ¿A quién se dirigen nuestras sesiones?
    </h2>

    <p className="mx-auto max-w-3xl text-lg leading-relaxed text-gray-600">
      Conoce las diferentes áreas de intervención de terapia
      ocupacional y descubre qué tipo de acompañamiento
      puede adaptarse mejor a tus necesidades.
    </p>

  </div>

  <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">

    {services.map((service) => (

      <Link
        key={service.title}
        href={service.href}
        className="group flex flex-col overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-lg transition duration-300 hover:-translate-y-2 hover:shadow-2xl focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-green-400"
        aria-label={`Conoce nuestro servicio de ${service.title}`}
      >

        {/* IMAGEN / ICONO */}

        <div className="relative flex h-36 items-center justify-center bg-gradient-to-br from-blue-50 to-green-50 transition group-hover:from-blue-100 group-hover:to-green-100">

          <span
            className="text-6xl transition duration-300 group-hover:scale-110"
            aria-hidden="true"
          >
            {service.icon}
          </span>

        </div>

        {/* CONTENIDO */}

        <div className="flex flex-1 flex-col p-7">

          <h3 className="mb-4 text-xl font-extrabold leading-snug text-blue-900 transition group-hover:text-green-700">
            {service.title}
          </h3>

          <p className="flex-1 text-base leading-7 text-gray-600">
            {service.description}
          </p>

          {/* KEYWORDS */}

          <div className="mb-6 mt-6 flex flex-wrap gap-2">

            {service.tags.map((tag) => (

              <span
                key={tag}
                className="rounded-full border border-green-100 bg-green-50 px-3 py-1.5 text-xs font-medium text-green-800"
              >
                {tag}
              </span>

            ))}

          </div>

          {/* ENLACE VISUAL */}

          <span className="inline-flex items-center font-bold text-blue-800 transition group-hover:text-green-700">
            Conoce este servicio
            <span className="ml-2 transition-transform group-hover:translate-x-2" aria-hidden="true">
              →
            </span>
          </span>

        </div>

      </Link>

    ))}

  </div>

</section>

        {/* MODALIDADES */}

        <section className="mb-20 rounded-3xl border border-green-100 bg-white p-8 shadow-lg md:p-12">

          <div className="mx-auto max-w-4xl text-center">

            <span className="text-sm font-bold uppercase tracking-[0.2em] text-green-700">
              Cómo trabajamos
            </span>

            <h2 className="mb-6 mt-3 text-3xl font-extrabold text-blue-900 md:text-4xl">
              Atención presencial y asesoramiento online
            </h2>

            <p className="mb-10 text-lg leading-8 text-gray-600">
              Adaptamos la modalidad de atención a las características
              de cada servicio y a las necesidades de cada persona
              y familia.
            </p>

          </div>

          <div className="grid gap-8 md:grid-cols-3">

            <div className="rounded-2xl bg-blue-50 p-7 text-center">

              <div className="mb-4 text-4xl">🏡</div>

              <h3 className="mb-3 text-xl font-bold text-blue-900">
                Atención a domicilio
              </h3>

              <p className="leading-7 text-gray-600">
                Intervenciones en el entorno habitual de la persona,
                en Málaga y Granada, según disponibilidad y
                características del servicio.
              </p>

            </div>

            <div className="rounded-2xl bg-green-50 p-7 text-center">

              <div className="mb-4 text-4xl">🤝</div>

              <h3 className="mb-3 text-xl font-bold text-blue-900">
                Centros colaboradores
              </h3>

              <p className="leading-7 text-gray-600">
                Atención presencial en centros colaboradores
                de Málaga y Granada.
              </p>

            </div>

            <div className="rounded-2xl bg-blue-50 p-7 text-center">

              <div className="mb-4 text-4xl">💻</div>

              <h3 className="mb-3 text-xl font-bold text-blue-900">
                Asesoramiento online
              </h3>

              <p className="leading-7 text-gray-600">
                Orientación y asesoramiento a familias de toda España
                mediante sesiones online adaptadas a sus necesidades.
              </p>

            </div>

          </div>

        </section>

        {/* METODOLOGÍA */}

        <section className="mb-20">

          <div className="mx-auto max-w-4xl text-center">

            <span className="text-sm font-bold uppercase tracking-[0.2em] text-green-700">
              Nuestro enfoque
            </span>

            <h2 className="mb-6 mt-3 text-3xl font-extrabold text-blue-900 md:text-4xl">
              ¿Cómo trabajamos en Mente Abierta?
            </h2>

            <p className="mb-12 text-lg leading-8 text-gray-600">
              Cada persona tiene unas necesidades y objetivos propios.
              Por eso, nuestro trabajo parte de conocer su situación
              y adaptar la intervención a sus características.
            </p>

          </div>

          <div className="grid gap-6 md:grid-cols-3">

            <div className="rounded-2xl border border-slate-100 bg-white p-7 shadow-md">

              <span className="text-3xl font-extrabold text-green-600">
                01
              </span>

              <h3 className="mb-3 mt-4 text-xl font-bold text-blue-900">
                Conocemos tus necesidades
              </h3>

              <p className="leading-7 text-gray-600">
                Conocemos la situación, las capacidades y los objetivos
                de cada persona y su familia.
              </p>

            </div>

            <div className="rounded-2xl border border-slate-100 bg-white p-7 shadow-md">

              <span className="text-3xl font-extrabold text-green-600">
                02
              </span>

              <h3 className="mb-3 mt-4 text-xl font-bold text-blue-900">
                Diseñamos la intervención
              </h3>

              <p className="leading-7 text-gray-600">
                Establecemos objetivos individualizados y seleccionamos
                las actividades y estrategias más adecuadas.
              </p>

            </div>

            <div className="rounded-2xl border border-slate-100 bg-white p-7 shadow-md">

              <span className="text-3xl font-extrabold text-green-600">
                03
              </span>

              <h3 className="mb-3 mt-4 text-xl font-bold text-blue-900">
                Acompañamos el proceso
              </h3>

              <p className="leading-7 text-gray-600">
                Realizamos un seguimiento y adaptamos los objetivos
                según la evolución y las necesidades de cada persona.
              </p>

            </div>

          </div>

        </section>

        {/* CTA FINAL */}

        <section className="rounded-3xl bg-gradient-to-r from-[#173c58] to-[#285b60] px-6 py-16 text-center shadow-xl md:py-20">

          <div className="mx-auto max-w-3xl">

            <span className="text-sm font-bold uppercase tracking-[0.2em] text-green-200">
              Estamos aquí para ayudarte
            </span>

            <h2 className="mb-6 mt-4 text-3xl font-extrabold leading-tight text-white md:text-4xl">
              ¿Buscas terapia ocupacional en Málaga o Granada?
            </h2>

            <p className="mb-9 text-lg leading-8 text-white">
              Cuéntanos tu situación y te orientaremos sobre los
              servicios y modalidades de atención que pueden
              adaptarse mejor a tus necesidades o las de tu familia.
            </p>

            <Link
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex rounded-2xl bg-green-500 px-9 py-5 text-lg font-bold text-white shadow-lg transition hover:-translate-y-1 hover:bg-green-600"
            >
              Solicitar asesoramiento por WhatsApp
            </Link>

            <p className="mt-6 text-sm text-blue-100">
              Atención presencial en Málaga y Granada.
              Asesoramiento online a familias de toda España.
            </p>

          </div>

        </section>

      </div>

    </main>
  );
}
