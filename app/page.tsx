import Link from "next/link";
import Image from "next/image";
import OpinionesTemp from "./components/OpinionesTemp";
import {
  FlaskConical,
  Atom,
  Puzzle,
  Leaf,
} from "lucide-react";
import ScrollReveal from "./components/ScrollReveal";

export const metadata = {
  title:
    "Mente Abierta | Academia Online y Terapia Ocupacional",

  description:
    "Mente Abierta ofrece clases particulares de Química y Matemáticas, preparación PAU y apoyo académico, además de Terapia Ocupacional para infancia, adultos y mayores en Málaga y Granada.",

  alternates: {
    canonical: "https://www.academia-menteabierta.com/",
  },

  openGraph: {
    title: "Mente Abierta | Academia y Terapia Ocupacional",
    description:
      "Formación académica personalizada y Terapia Ocupacional especializada. Atención online, presencial y a domicilio según el servicio.",
    url: "https://academia-menteabierta.com/",
    siteName: "Academia Mente Abierta",
    locale: "es_ES",
    type: "website",
    images: [
      {
        url: "/logo.png",
        width: 1200,
        height: 630,
        alt: "Academia Mente Abierta",
      },
    ],
  },
};

const ventajas = [
  {
    icon: "🎓",
    bg: "bg-blue-50",
    text: "Especialistas en Selectividad (PAU), Química, Física y Matemáticas.",
  },
  {
    icon: "🧠",
    bg: "bg-green-50",
    text: "Terapia ocupacional para infancia, adultos y personas mayores.",
  },
  {
    icon: "👨‍🏫",
    bg: "bg-yellow-50",
    text: "Atención al alumnado con necesidades educativas especiales.",
  },
  {
    icon: "🤝",
    bg: "bg-purple-50",
    text: "Asesoramiento y apoyo online a familias de toda España.",
  },
  {
    icon: "📍",
    bg: "bg-cyan-50",
    text: "Terapia ocupacional presencial en Málaga y Granada.",
  },
  {
    icon: "🏠",
    bg: "bg-orange-50",
    text: "Atención a domicilio y en centros colaboradores.",
  },
  {
    icon: "💻",
    bg: "bg-indigo-50",
    text: "Formación académica online y atención personalizada.",
  },
  {
    icon: "⭐",
    bg: "bg-pink-50",
    text: "Profesionales especializados y programas individualizados.",
  },
];

export default function Home() {
  return (
    <main className="bg-gray-50 overflow-x-hidden">

      <OpinionesTemp />

      {/* HERO */}

      <section className="w-full max-w-[1700px] mx-auto px-4 sm:px-8 py-6 sm:py-12">

        <div className="bg-white rounded-2xl sm:rounded-3xl shadow-xl border border-gray-100 overflow-hidden p-5 sm:p-8 lg:p-12">

          {/* TÍTULO */}

          <div className="mb-8 sm:mb-12 w-full min-w-0">

            <div className="md:hidden w-full">

              <div className="flex items-center justify-center gap-3">

                <div className="bg-sky-100 rounded-full p-2.5">
                  <FlaskConical className="w-8 h-8 text-sky-600" />
                </div>

                <div className="bg-green-100 rounded-full p-2.5">
                  <Puzzle className="w-8 h-8 text-green-600" />
                </div>

              </div>

<h1 className="text-center font-extrabold text-blue-900 leading-tight">
  Academia Mente Abierta
  <span className="block mt-2 text-xl sm:text-2xl">
    Academia online y Terapia Ocupacional
  </span>
</h1>

            </div>

            <div className="hidden md:flex items-center justify-center gap-4 w-full">

              <div className="bg-sky-100 rounded-full p-4">
                <FlaskConical className="w-12 h-12 lg:w-16 lg:h-16 text-sky-600" />
              </div>

              <h1
                className="text-center font-extrabold text-blue-900 leading-tight whitespace-nowrap"
                style={{ fontSize: "clamp(1.8rem, 4vw, 3rem)" }}
              >
                ACADEMIA MENTE ABIERTA
              </h1>

              <div className="bg-green-100 rounded-full p-4">
                <Puzzle className="w-12 h-12 lg:w-16 lg:h-16 text-green-600" />
              </div>

            </div>

            {/* ESPECIALIDADES */}

            <div className="mt-5 sm:mt-6 space-y-4 sm:space-y-5 text-center text-blue-900">

              <h2 className="font-bold leading-snug text-base sm:text-xl lg:text-[2rem]">

                <span className="block">
                  ACADEMIA
                </span>

                <span className="block text-sm sm:text-lg lg:text-[1.6rem] font-semibold text-blue-800">
                  Especialistas en Selectividad, PAU y Ciencias
                </span>

              </h2>

              <h2 className="font-bold leading-snug text-base sm:text-xl lg:text-[2rem]">

                <span className="block">
                  TERAPIA OCUPACIONAL
                </span>

                <span className="block text-sm sm:text-lg lg:text-[1.6rem] font-semibold text-blue-800">
                  Atención presencial en Málaga y Granada
                </span>

              </h2>

              <p className="text-sm sm:text-lg font-medium text-green-800">
                Atención a domicilio y en centros colaboradores ·
                Asesoramiento online a familias de toda España
              </p>

            </div>

          </div>

          {/* CONTENIDO PRINCIPAL */}

          <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-12">

            <div className="flex-1 min-w-0">

              <p className="mb-4 sm:mb-5 text-base sm:text-lg text-gray-700 leading-7 sm:leading-8">

                En Academia Mente Abierta ofrecemos formación académica
                y servicios especializados de terapia ocupacional,
                con atención personalizada y adaptada a las necesidades
                de cada persona y familia.

              </p>
              <h2 className="text-xl sm:text-2xl font-bold text-blue-900 mb-3">
                Academia y formación académica
              </h2>

              <p className="mb-4 sm:mb-5 text-base sm:text-lg text-gray-700 leading-7 sm:leading-8">

                En el ámbito educativo impartimos clases de
                Química, Física y Matemáticas, así como preparación
                personalizada para Selectividad (PAU).

                Ofrecemos apoyo académico adaptado al nivel,
                ritmo y objetivos de cada estudiante.

              </p>

              <h2 className="text-xl sm:text-2xl font-bold text-blue-900 mb-3">
                Terapia Ocupacional en Málaga y Granada
              </h2>

              <p className="mb-4 sm:mb-5 text-base sm:text-lg text-gray-700 leading-7 sm:leading-8">

                Ofrecemos servicios de terapia ocupacional presencial
                en Málaga y Granada, con desplazamiento al domicilio
                de las personas usuarias y atención en centros
                colaboradores.

                Trabajamos con niños, adolescentes, adultos y personas
                mayores para favorecer la autonomía personal,
                el desarrollo y la participación en las actividades
                de la vida diaria.

              </p>

              <p className="mb-4 sm:mb-5 text-base sm:text-lg text-gray-700 leading-7 sm:leading-8">

                Nuestras áreas de intervención incluyen el
                neurodesarrollo, autismo, integración sensorial,
                dificultades de alimentación, estimulación cognitiva,
                deterioro cognitivo, demencias y neurorrehabilitación.

              </p>

              <h2 className="text-xl sm:text-2xl font-bold text-blue-900 mb-3">
                Asesoramiento y apoyo online a familias de toda España
              </h2>

              <p className="mb-4 sm:mb-5 text-base sm:text-lg text-gray-700 leading-7 sm:leading-8">

                También ofrecemos asesoramiento y acompañamiento
                online a familias de cualquier punto de España.

                Orientamos a madres, padres y familiares sobre
                autonomía personal, desarrollo infantil,
                necesidades sensoriales, actividades de la vida
                diaria y estrategias para favorecer el bienestar
                y la participación de sus familiares.

              </p>


              <div className="bg-blue-50 border-l-4 border-blue-700 rounded-xl p-4 sm:p-6 mt-6 sm:mt-8">

                <p className="font-semibold italic text-base sm:text-lg text-blue-900 leading-7">

                  "Un mismo espacio donde la excelencia académica,
                  la intervención especializada y el acompañamiento
                  personalizado se unen para ayudarte a alcanzar
                  tus objetivos."

                </p>

              </div>

            </div>

            <div className="hidden lg:flex w-full lg:w-2/5 justify-center lg:self-start">

              <Image
                src="/logo.png"
                alt="Academia Mente Abierta"
                width={450}
                height={450}
                priority
                className="rounded-3xl shadow-xl object-cover w-full max-w-md"
              />

            </div>

          </div>

        </div>

      </section>


{/* TARJETAS PRINCIPALES */}
<section className="max-w-7xl mx-auto px-4 sm:px-6 pb-10 sm:pb-16">
  <div className="text-center mb-8 sm:mb-12">
    <span className="text-sm font-bold uppercase tracking-widest text-green-700">
      Nuestros servicios
    </span>
    <h2 className="text-3xl sm:text-4xl font-extrabold text-blue-900 mt-3">
      ¿Cómo podemos ayudarte?
    </h2>
    <p className="text-gray-600 text-base sm:text-lg mt-4 max-w-3xl mx-auto leading-7">
      En Academia Mente Abierta ofrecemos formación académica y
      terapia ocupacional con atención personalizada y adaptada
      a las necesidades de cada persona.
    </p>
  </div>

  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">

    {/* TARJETA ACADEMIA */}
    <Link
      href="/academia"
      className="group flex flex-col bg-white rounded-3xl shadow-xl
      border border-blue-100 overflow-hidden hover:shadow-2xl
      lg:hover:-translate-y-2 transition-all duration-300
      focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-300"
    >
      <div className="h-2 bg-gradient-to-r from-sky-400 via-blue-600 to-indigo-600" />

      <div className="p-6 sm:p-9 flex flex-col flex-1">

        <div className="flex items-center justify-between gap-4 mb-7">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-blue-600">
              Formación académica
            </span>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-blue-900 mt-2">
              Academia online
            </h3>
            <div className="w-16 h-1 bg-blue-600 rounded-full mt-3" />
          </div>

          <div className="flex gap-2 shrink-0">
            <div className="bg-sky-100 rounded-2xl p-3 sm:p-4">
              <FlaskConical className="w-8 h-8 sm:w-10 sm:h-10 text-sky-600" />
            </div>
            <div className="bg-blue-100 rounded-2xl p-3 sm:p-4">
              <Atom className="w-8 h-8 sm:w-10 sm:h-10 text-blue-700" />
            </div>
          </div>
        </div>

        <p className="text-gray-700 leading-7 mb-6">
          Clases particulares online y preparación personalizada
          para estudiantes que quieren mejorar sus resultados
          académicos y alcanzar sus objetivos.
        </p>

        <h4 className="font-bold text-blue-900 mb-4 text-lg">
          ¿Qué ofrecemos?
        </h4>

        <ul className="grid sm:grid-cols-2 gap-3 text-gray-700 mb-7">
          {[
            "Preparación para Selectividad (PAU)",
            "Clases de Química",
            "Clases de Física",
            "Clases de Matemáticas",
            "Apoyo académico personalizado",
            "Seguimiento del aprendizaje",
            "Apoyo universitario y preparación de exámenes",
          ].map((item) => (
            <li key={item} className="flex items-start gap-2 text-sm sm:text-base">
              <span className="text-blue-600 font-bold">✓</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <div className="mt-auto rounded-2xl bg-blue-50 border border-blue-100 p-4 mb-6">
          <p className="font-semibold text-blue-900 mb-1">
            Clases online desde cualquier lugar
          </p>
          <p className="text-sm text-gray-600 leading-6">
            Enseñanza individualizada, metodología práctica
            y atención adaptada al ritmo de cada estudiante.
          </p>
        </div>

        <span className="flex justify-center items-center min-h-[52px]
          bg-blue-700 group-hover:bg-blue-800 text-white px-6 py-3
          rounded-xl font-bold transition">
          Descubrir nuestra academia →
        </span>
      </div>
    </Link>

    {/* TARJETA TERAPIA OCUPACIONAL */}
    <Link
      href="/terapiaocupacional"
      className="group flex flex-col bg-white rounded-3xl shadow-xl
      border border-green-100 overflow-hidden hover:shadow-2xl
      lg:hover:-translate-y-2 transition-all duration-300
      focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-green-300"
    >
      <div className="h-2 bg-gradient-to-r from-green-400 via-green-600 to-lime-500" />

      <div className="p-6 sm:p-9 flex flex-col flex-1">

        <div className="flex items-center justify-between gap-4 mb-7">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-green-700">
              Salud y autonomía personal
            </span>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-blue-900 mt-2">
              Terapia ocupacional
            </h3>
            <div className="w-16 h-1 bg-green-600 rounded-full mt-3" />
          </div>

          <div className="flex gap-2 shrink-0">
            <div className="bg-green-100 rounded-2xl p-3 sm:p-4">
              <Puzzle className="w-8 h-8 sm:w-10 sm:h-10 text-green-600" />
            </div>
            <div className="bg-lime-100 rounded-2xl p-3 sm:p-4">
              <Leaf className="w-8 h-8 sm:w-10 sm:h-10 text-lime-600" />
            </div>
          </div>
        </div>

        <p className="text-gray-700 leading-7 mb-6">
          Intervención individualizada para niños, adultos y
          personas mayores, orientada a mejorar la autonomía,
          la participación y la calidad de vida.
        </p>

        <h4 className="font-bold text-blue-900 mb-4 text-lg">
          Áreas de intervención
        </h4>

        <ul className="grid sm:grid-cols-2 gap-3 text-gray-700 mb-7">
          {[
            "Terapia ocupacional infantil",
            "Integración sensorial",
            "Neurodesarrollo y autismo",
            "Estimulación cognitiva",
            "Demencias y envejecimiento",
            "Neurorrehabilitación",
            "Rehabilitación física",
            "Adaptaciones del hogar"
          ].map((item) => (
            <li key={item} className="flex items-start gap-2 text-sm sm:text-base">
              <span className="text-green-600 font-bold">✓</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <div className="space-y-3 mb-6">
          <div className="rounded-xl bg-green-50 border border-green-100 p-4">
            <p className="font-bold text-green-900 mb-1">
              📍 Atención presencial
            </p>
            <p className="text-sm text-gray-700 leading-6">
              Málaga y Granada. Nos desplazamos a domicilios
              y trabajamos en centros colaboradores.
            </p>
          </div>

          <div className="rounded-xl bg-blue-50 border border-blue-100 p-4">
            <p className="font-bold text-blue-900 mb-1">
              💻 Asesoramiento online a familias
            </p>
            <p className="text-sm text-gray-700 leading-6">
              Orientación y apoyo a familias de toda España.
            </p>
          </div>
        </div>

        <span className="flex justify-center items-center min-h-[52px]
          bg-green-700 group-hover:bg-green-800 text-white px-6 py-3
          rounded-xl font-bold transition mt-auto">
          Descubrir terapia ocupacional →
        </span>
      </div>
    </Link>

  </div>
</section>


      {/* VENTAJAS */}

      <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-12 sm:pb-16">

        <ScrollReveal>

          <div className="bg-white rounded-2xl sm:rounded-3xl shadow-xl border border-gray-100 p-5 sm:p-10">

            <h2 className="text-2xl sm:text-3xl font-bold text-center text-blue-900 mb-6 sm:mb-10 leading-tight">
              ¿Por qué elegir Mente Abierta?
            </h2>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">

              {ventajas.map((v) => (

                <div
                  key={v.icon}
                  className={`${v.bg} rounded-xl sm:rounded-2xl p-3 sm:p-6 text-center hover:shadow-lg transition`}
                >

                  <div className="text-3xl sm:text-4xl mb-2 sm:mb-4">
                    {v.icon}
                  </div>

                  <p className="font-medium text-gray-700 text-sm sm:text-base leading-snug">
                    {v.text}
                  </p>

                </div>

              ))}

            </div>

          </div>

        </ScrollReveal>

      </section>

    </main>
  );
}