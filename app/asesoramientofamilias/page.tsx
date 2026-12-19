import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";

export const metadata: Metadata = {
  title:
    "Asesoramiento Familiar Online | Terapia Ocupacional – Academia Mente Abierta",

  description:
    "¿Tienes dudas sobre el desarrollo de tu hijo? Asesoramiento familiar online con terapeuta ocupacional. TEA, TDAH, integración sensorial, alimentación y autonomía. Atención en toda España.",

  keywords: [
    "asesoramiento familiar online",
    "asesoramiento familias terapia ocupacional",
    "terapia ocupacional online",
    "terapeuta ocupacional online",
    "orientación familiar online",
    "asesoramiento desarrollo infantil",
    "asesoramiento infantil online",
    "orientación familiar TEA",
    "asesoramiento familias TDAH",
    "integración sensorial infantil",
    "procesamiento sensorial infantil",
    "selectividad alimentaria infantil",
    "autonomía infantil",
    "neurodesarrollo infantil",
    "asesoramiento padres e hijos",
    "consulta terapia ocupacional online",
    "Academia Mente Abierta",
  ],

  alternates: {
    canonical: "/asesoramientofamilias",
  },

  openGraph: {
    title: "Asesoramiento Familiar Online | Academia Mente Abierta",
    description:
      "Orientación profesional online para familias sobre desarrollo infantil, TEA, TDAH, integración sensorial, alimentación y autonomía.",
    url: "/asesoramientofamilias",
    siteName: "Academia Mente Abierta",
    locale: "es_ES",
    type: "website",
    images: [
      {
        url: "/asesoramiento.jpeg",
        width: 700,
        height: 520,
        alt: "Asesoramiento familiar online en Terapia Ocupacional",
      },
    ],
  },

  robots: {
    index: true,
    follow: true,
  },
};


const whatsappUrl =
  "https://wa.me/34604332608?text=Hola,%20me%20gustaría%20recibir%20información%20sobre%20el%20asesoramiento%20online%20en%20Terapia%20Ocupacional.";

const areas = [
  {
    title: "Neurodesarrollo infantil",
    description:
      "Orientación sobre el desarrollo de tu hijo y cómo acompañarlo en sus diferentes etapas.",
  },
  {
    title: "TEA y TDAH",
    description:
      "Estrategias para comprender y acompañar las necesidades de niños con TEA o TDAH.",
  },
  {
    title: "Integración sensorial",
    description:
      "Pautas para comprender las necesidades sensoriales y facilitar la participación en el día a día.",
  },
  {
    title: "Alimentación y selectividad alimentaria",
    description:
      "Orientación para abordar las dificultades relacionadas con la alimentación.",
  },
  {
    title: "Autonomía y actividades cotidianas",
    description:
      "Ideas para favorecer la independencia en el vestido, higiene, juego y otras actividades.",
  },
  {
    title: "Rutinas familiares",
    description:
      "Estrategias prácticas para organizar las rutinas y facilitar la participación familiar.",
  },
];

const pasos = [
  {
    number: "01",
    title: "Contacta con nosotros",
    description:
      "Cuéntanos brevemente vuestra situación y qué os gustaría mejorar.",
  },
  {
    number: "02",
    title: "Valoramos vuestras necesidades",
    description:
      "Conocemos vuestras preocupaciones y los objetivos que queréis trabajar.",
  },
  {
    number: "03",
    title: "Realizamos la sesión online",
    description:
      "Te ofrecemos orientación profesional y estrategias adaptadas a vuestro contexto.",
  },
  {
    number: "04",
    title: "Aplicamos las estrategias en casa",
    description:
      "Te llevas propuestas prácticas para incorporarlas a vuestro día a día.",
  },
];

const faqs = [
  {
    question: "¿El asesoramiento está disponible en toda España?",
    answer:
      "Sí. Al realizarse de forma online, podemos atender a familias independientemente de dónde residan.",
  },
  {
    question: "¿Necesito tener un diagnóstico?",
    answer:
      "No. Puedes solicitar orientación aunque todavía no exista un diagnóstico. Podemos hablar de vuestras preocupaciones y necesidades.",
  },
  {
    question: "¿A quién va dirigido?",
    answer:
      "Está dirigido principalmente a familias que desean comprender mejor las necesidades de sus hijos y recibir orientación para el día a día.",
  },
  {
    question: "¿El asesoramiento online sustituye a una intervención presencial?",
    answer:
      "No necesariamente. El asesoramiento permite orientar y ofrecer estrategias, pero no sustituye una valoración presencial cuando esta sea necesaria. También ofrecemos sesiones presenciales en Málaga, Nerja y Vélez-Málaga. ",
  },
];

export default function AsesoramientoOnline() {
  return (
    <main className="bg-white text-gray-800">
      {/* HERO */}
      <section className="bg-gradient-to-br from-blue-50 via-white to-blue-100">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14 sm:py-20">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">
            <div>
              <span className="inline-block bg-blue-100 text-blue-800 text-sm font-bold px-4 py-2 rounded-full mb-5">
                ASESORAMIENTO ONLINE · TODA ESPAÑA
              </span>

              <h1 className="text-3xl sm:text-5xl font-bold text-blue-950 leading-tight mb-6">
                Asesoramiento online en Terapia Ocupacional para familias
              </h1>

              <p className="text-lg text-gray-700 leading-8 mb-7">
                Te acompañamos para comprender mejor las necesidades de
                tu hijo o familiar y encontrar estrategias prácticas que
                podáis aplicar en vuestro día a día, desde cualquier lugar
                de España.
              </p>

              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center bg-blue-700 hover:bg-blue-800 text-white font-bold px-7 py-4 rounded-xl transition-colors"
                >
                  Solicitar información
                </a>

                <Link
                  href="/reservas?servicio=asesoramientoafamilias"
                  className="inline-flex items-center justify-center bg-white hover:bg-blue-50 text-blue-900 border-2 border-blue-700 font-bold px-7 py-4 rounded-xl transition-colors"
                >
                  Reservar sesión
                </Link>
              </div>
            </div>

            <div className="relative w-full">
              <Image
                src="/asesoramiento.jpeg"
                alt="Asesoramiento online en Terapia Ocupacional para familias"
                width={700}
                height={520}
                priority
                className="w-full h-auto rounded-3xl shadow-lg object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* INTRODUCCIÓN */}
      <section className="max-w-5xl mx-auto px-5 sm:px-8 py-14 sm:py-20 text-center">
        <h2 className="text-2xl sm:text-4xl font-bold text-blue-950 mb-6">
          No tienes que resolver todas tus dudas sin ayuda
        </h2>
        <p className="text-gray-700 text-lg leading-8">
          A veces surgen dudas sobre el desarrollo, la conducta, la
          alimentación, el procesamiento sensorial o la autonomía de
          nuestros hijos. Desde Terapia Ocupacional podemos ayudarte a
          comprender mejor estas situaciones y ofrecerte herramientas
          adaptadas a vuestra realidad familiar.
        </p>
      </section>

      {/* ÁREAS DE ASESORAMIENTO */}
      <section className="bg-blue-50 py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-2xl sm:text-4xl font-bold text-blue-950 mb-5">
              ¿Sobre qué podemos orientarte?
            </h2>
            <p className="text-gray-700 text-lg leading-7">
              Abordamos diferentes necesidades relacionadas con el
              desarrollo, la autonomía y la participación en las
              actividades cotidianas.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {areas.map((area) => (
              <article
                key={area.title}
                className="bg-white rounded-2xl p-6 shadow-sm border border-blue-100"
              >
                <h3 className="text-xl font-bold text-blue-900 mb-3">
                  {area.title}
                </h3>
                <p className="text-gray-700 leading-7">
                  {area.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* A QUIÉN VA DIRIGIDO */}
      <section className="max-w-6xl mx-auto px-5 sm:px-8 py-14 sm:py-20">
        <div className="grid lg:grid-cols-2 gap-10 items-center">
          <div>
            <h2 className="text-2xl sm:text-4xl font-bold text-blue-950 mb-6">
              ¿A quién va dirigido?
            </h2>
            <p className="text-gray-700 leading-8 mb-5">
              Este servicio está pensado para madres, padres y familiares
              que necesitan orientación profesional para acompañar mejor
              a sus hijos o familiares.
            </p>
            <ul className="space-y-3 text-gray-700">
              <li>✓ Familias con dudas sobre el desarrollo infantil.</li>
              <li>✓ Familias de niños con TEA o TDAH.</li>
              <li>✓ Familias que observan dificultades sensoriales.</li>
              <li>✓ Familias preocupadas por la alimentación.</li>
              <li>✓ Familias que desean favorecer la autonomía.</li>
              <li>✓ Personas que buscan pautas para su vida cotidiana.</li>
            </ul>
          </div>

          <div className="bg-blue-50 rounded-3xl p-7 sm:p-10">
            <h3 className="text-2xl font-bold text-blue-950 mb-4">
              Un acompañamiento adaptado a vuestra realidad
            </h3>
            <p className="text-gray-700 leading-8">
              Cada familia tiene unas necesidades, unas rutinas y unas
              circunstancias diferentes. Por eso, buscamos propuestas
              realistas, individualizadas y que puedan llevarse a la
              práctica en casa.
            </p>
          </div>
        </div>
      </section>

{/* ENLACE A SESIONES INFANTILES */}
<section className="bg-white py-14 sm:py-16">
  <div className="max-w-6xl mx-auto px-5 sm:px-8">
    <div className="bg-blue-50 border border-blue-100 rounded-3xl p-7 sm:p-10">
      <div className="grid lg:grid-cols-2 gap-8 items-center">

        <div>
          <span className="inline-block bg-blue-100 text-blue-800 text-sm font-bold px-4 py-2 rounded-full mb-4">
            TERAPIA OCUPACIONAL INFANTIL
          </span>

          <h2 className="text-2xl sm:text-3xl font-bold text-blue-950 mb-5">
            ¿Buscas sesiones de Terapia Ocupacional para tu hijo?
          </h2>

          <p className="text-gray-700 leading-8 mb-5">
            Además del asesoramiento online a familias, ofrecemos
            sesiones de intervención infantil para acompañar a niños
            con dificultades en su desarrollo, autonomía, procesamiento
            sensorial y participación en las actividades cotidianas.
          </p>

          <p className="text-gray-700 leading-8 mb-7">
            Trabajamos de forma individualizada para favorecer el
            desarrollo de habilidades y potenciar la autonomía
            infantil mediante actividades adaptadas a las necesidades
            de cada niño.
          </p>

          <Link
            href="/estimulacioncognitiva/neurodesarrollo"
            className="inline-flex items-center justify-center bg-blue-700 hover:bg-blue-800 text-white font-bold px-7 py-4 rounded-xl transition-colors"
          >
            Descubre nuestras sesiones infantiles →
          </Link>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-sm">
          <h3 className="text-xl font-bold text-blue-900 mb-4">
            ¿En qué podemos ayudar a tu hijo?
          </h3>

          <ul className="space-y-3 text-gray-700 leading-7">
            <li>✓ Desarrollo y neurodesarrollo infantil.</li>
            <li>✓ Integración y procesamiento sensorial.</li>
            <li>✓ Autonomía en las actividades cotidianas.</li>
            <li>✓ Habilidades motoras y coordinación.</li>
            <li>✓ Participación en el juego y aprendizaje.</li>
            <li>✓ Acompañamiento en dificultades del desarrollo.</li>
          </ul>
        </div>

      </div>
    </div>
  </div>
</section>

      {/* CÓMO FUNCIONA */}
      <section className="bg-blue-50 py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-4xl font-bold text-blue-950 mb-5">
              ¿Cómo funciona el asesoramiento online?
            </h2>
            <p className="text-gray-700 text-lg">
              Un proceso sencillo para acompañarte y resolver tus dudas.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {pasos.map((paso) => (
              <article
                key={paso.number}
                className="bg-white rounded-2xl p-6 shadow-sm"
              >
                <span className="text-3xl font-bold text-blue-300">
                  {paso.number}
                </span>
                <h3 className="text-xl font-bold text-blue-900 my-3">
                  {paso.title}
                </h3>
                <p className="text-gray-700 leading-7">
                  {paso.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* PREGUNTAS FRECUENTES */}
      <section className="max-w-4xl mx-auto px-5 sm:px-8 py-14 sm:py-20">
        <h2 className="text-2xl sm:text-4xl font-bold text-blue-950 text-center mb-10">
          Preguntas frecuentes
        </h2>

        <div className="space-y-6">
          {faqs.map((faq) => (
            <article
              key={faq.question}
              className="border-b border-gray-200 pb-6"
            >
              <h3 className="text-lg sm:text-xl font-bold text-blue-900 mb-3">
                {faq.question}
              </h3>
              <p className="text-gray-700 leading-7">
                {faq.answer}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* LLAMADA A LA ACCIÓN */}
      <section className="bg-blue-900 py-14 sm:py-20">
        <div className="max-w-4xl mx-auto px-5 sm:px-8 text-center">
          <h2 className="text-2xl sm:text-4xl font-bold text-white mb-6">
            Estamos aquí para acompañaros
          </h2>
          <p className="text-blue-100 text-lg leading-8 mb-8">
            Si necesitas orientación sobre Terapia Ocupacional,
            desarrollo infantil o las necesidades de tu familia,
            contacta con nosotros.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-3">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center bg-white text-blue-900 hover:bg-blue-50 font-bold px-8 py-4 rounded-xl transition-colors"
            >
              Contactar por WhatsApp
            </a>

            <Link
              href="/reservas?servicio=asesoramientoafamilias"
              className="inline-flex items-center justify-center bg-blue-700 text-white hover:bg-blue-600 border-2 border-white font-bold px-8 py-4 rounded-xl transition-colors"
            >
              Reservar sesión
            </Link>
          </div>
        </div>
      </section>

      {/* VOLVER */}
      <div className="text-center py-8">
        <Link
          href="/terapiaocupacional"
          className="text-blue-700 hover:text-blue-900 font-semibold underline"
        >
          ← Volver a Terapia Ocupacional
        </Link>
      </div>
    </main>
  );
}
