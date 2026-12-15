
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import ContactForm from "./contact";

export const metadata: Metadata = {
  title:
    "Clases de Español para Extranjeros en Málaga | Mente Abierta",
  description:
    "Aprende español para extranjeros con clases particulares online y presenciales en Málaga, Nerja y Vélez-Málaga. Conversación, gramática, vocabulario y preparación DELE con atención personalizada.",
  keywords: [
    "clases de español para extranjeros",
    "aprender español Málaga",
    "clases de español Málaga",
    "español para extranjeros online",
    "profesor de español para extranjeros",
    "clases de conversación español",
    "preparación DELE",
    "clases de español Nerja",
    "clases de español Vélez-Málaga",
  ],
};

const contenidos = [
  {
    numero: "01",
    titulo: "Gramática y vocabulario",
    descripcion:
      "Aprende las estructuras gramaticales del español, amplía tu vocabulario y mejora la construcción de frases para comunicarte con mayor seguridad.",
  },
  {
    numero: "02",
    titulo: "Conversación y pronunciación",
    descripcion:
      "Practica situaciones reales de comunicación, mejora tu pronunciación y gana fluidez para desenvolverte en conversaciones cotidianas.",
  },
  {
    numero: "03",
    titulo: "Comprensión oral y escrita",
    descripcion:
      "Trabaja la comprensión de textos, audios y conversaciones para entender mejor el español en diferentes contextos.",
  },
  {
    numero: "04",
    titulo: "Expresión oral y escrita",
    descripcion:
      "Desarrolla tu capacidad para expresarte, redactar textos y comunicar ideas de forma clara y natural.",
  },
  {
    numero: "05",
    titulo: "Español para la vida diaria",
    descripcion:
      "Aprende a desenvolverte en situaciones habituales: compras, viajes, gestiones, trabajo y relaciones sociales.",
  },
  {
    numero: "06",
    titulo: "Preparación de exámenes",
    descripcion:
      "Refuerza las distintas destrezas del idioma y practica ejercicios orientados a pruebas oficiales como el DELE, según tus objetivos.",
  },
];

const niveles = [
  {
    nivel: "A1",
    nombre: "Principiante",
    descripcion:
      "Primeros pasos en español: vocabulario básico, presentaciones y expresiones cotidianas.",
  },
  {
    nivel: "A2",
    nombre: "Básico",
    descripcion:
      "Comunicación en situaciones habituales y comprensión de expresiones frecuentes.",
  },
  {
    nivel: "B1",
    nombre: "Intermedio",
    descripcion:
      "Mayor autonomía para conversar, expresar opiniones y desenvolverse en diferentes situaciones.",
  },
  {
    nivel: "B2",
    nombre: "Intermedio alto",
    descripcion:
      "Mejora de la fluidez, comprensión de textos y comunicación con mayor precisión.",
  },
  {
    nivel: "C1",
    nombre: "Avanzado",
    descripcion:
      "Perfeccionamiento de la expresión, riqueza léxica y uso preciso del idioma.",
  },
  {
    nivel: "C2",
    nombre: "Dominio",
    descripcion:
      "Trabajo avanzado de matices lingüísticos, comprensión y expresión en contextos complejos.",
  },
];

export default function Idiomas() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-blue-50 via-white to-green-50">

      {/* HERO */}

      <section className="mx-auto max-w-7xl px-6 pb-16 pt-12">

        <div className="grid items-center gap-12 rounded-3xl bg-white p-8 shadow-lg md:grid-cols-2 md:p-12">

          <div>

            <span className="mb-5 inline-flex rounded-full bg-green-100 px-4 py-2 text-sm font-semibold text-green-800">
              Idiomas · Formación personalizada
            </span>

            <h1 className="mb-6 text-4xl font-extrabold leading-tight text-blue-950 md:text-5xl">
              Clases de{" "}
              <span className="text-green-600">
                Español para Extranjeros
              </span>
            </h1>

            <p className="mb-5 text-lg leading-relaxed text-gray-600">
              En Mente Abierta ofrecemos clases particulares de español
              para extranjeros, dirigidas a personas que desean aprender
              el idioma desde cero, mejorar su nivel o ganar seguridad
              al comunicarse en español.
            </p>

            <p className="mb-8 leading-relaxed text-gray-600">
              Trabajamos la conversación, gramática, vocabulario,
              comprensión y expresión, adaptando las clases al nivel
              y los objetivos de cada estudiante. Ofrecemos atención
              online y presencial en Málaga, Nerja y Vélez-Málaga.
            </p>

            <div className="flex flex-col gap-3 sm:flex-row">

              <Link
                href="/reservas?servicio=idiomas"
                className="rounded-xl bg-blue-900 px-7 py-4 text-center font-semibold text-white transition hover:bg-blue-800"
              >
                Reservar una clase
              </Link>

              <a
                href="#contenidos"
                className="rounded-xl border-2 border-green-600 px-7 py-4 text-center font-semibold text-green-700 transition hover:bg-green-50"
              >
                Ver qué aprenderás
              </a>

            </div>

          </div>

          <div className="relative min-h-[300px] overflow-hidden rounded-2xl md:min-h-[470px]">

            <Image
              src="/espanol-extranjeros.jpeg"
              alt="Clases particulares de español para extranjeros"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />

          </div>

        </div>

      </section>

      {/* SERVICIOS */}

      <section className="mx-auto max-w-7xl px-6 py-12">

        <div className="mx-auto mb-12 max-w-3xl text-center">

          <span className="font-semibold uppercase tracking-wider text-green-700">
            ¿Cómo podemos ayudarte?
          </span>

          <h2 className="mb-4 mt-3 text-3xl font-bold text-blue-950 md:text-4xl">
            Aprende español a tu ritmo
          </h2>

          <p className="text-gray-600">
            Diseñamos clases adaptadas a tus necesidades para que puedas
            aprender español de forma práctica, progresiva y eficaz.
          </p>

        </div>

        <div className="grid gap-6 md:grid-cols-3">

          <article className="rounded-2xl border border-blue-100 bg-white p-7 shadow-md transition hover:-translate-y-1 hover:shadow-xl">

            <div className="mb-5 text-5xl">📚</div>

            <h3 className="mb-3 text-xl font-bold text-blue-950">
              Clases personalizadas
            </h3>

            <p className="leading-relaxed text-gray-600">
              Adaptamos las sesiones al nivel, ritmo de aprendizaje
              y objetivos de cada estudiante, tanto si empieza desde
              cero como si desea perfeccionar su español.
            </p>

          </article>

          <article className="rounded-2xl border border-blue-100 bg-white p-7 shadow-md transition hover:-translate-y-1 hover:shadow-xl">

            <div className="mb-5 text-5xl">🗣️</div>

            <h3 className="mb-3 text-xl font-bold text-blue-950">
              Conversación y comunicación
            </h3>

            <p className="leading-relaxed text-gray-600">
              Practicamos conversaciones reales, pronunciación
              y vocabulario para mejorar tu capacidad de comunicarte
              con naturalidad y confianza.
            </p>

          </article>

          <article className="rounded-2xl border border-blue-100 bg-white p-7 shadow-md transition hover:-translate-y-1 hover:shadow-xl">

            <div className="mb-5 text-5xl">💻</div>

            <h3 className="mb-3 text-xl font-bold text-blue-950">
              Clases online y presenciales
            </h3>

            <p className="leading-relaxed text-gray-600">
              Aprende desde casa o mediante clases presenciales,
              con materiales adaptados y seguimiento individualizado.
            </p>

          </article>

        </div>

      </section>

      {/* CONTENIDOS */}

      <section id="contenidos" className="bg-white py-16">

        <div className="mx-auto max-w-7xl px-6">

          <div className="mx-auto mb-10 max-w-3xl text-center">

            <span className="font-semibold uppercase tracking-wider text-green-700">
              Contenidos de las clases
            </span>

            <h2 className="mb-4 mt-3 text-3xl font-bold text-blue-950 md:text-4xl">
              ¿Qué aprenderás en nuestras clases de español?
            </h2>

            <p className="text-gray-600">
              Trabajamos las principales competencias lingüísticas
              para ayudarte a comprender, hablar, leer y escribir
              en español con mayor confianza.
            </p>

          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

            {contenidos.map((contenido) => (

              <article
                key={contenido.numero}
                className="rounded-2xl border border-green-100 bg-green-50/60 p-6 transition hover:border-green-300 hover:shadow-md"
              >

                <span className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-green-100 font-bold text-green-700">
                  {contenido.numero}
                </span>

                <h3 className="mb-3 font-bold text-blue-950">
                  {contenido.titulo}
                </h3>

                <p className="text-sm leading-relaxed text-gray-600">
                  {contenido.descripcion}
                </p>

              </article>

            ))}

          </div>

        </div>

      </section>

      {/* NIVELES */}

      <section className="mx-auto max-w-7xl px-6 py-16">

        <div className="mx-auto mb-10 max-w-3xl text-center">

          <span className="font-semibold uppercase tracking-wider text-green-700">
            Todos los niveles
          </span>

          <h2 className="mb-4 mt-3 text-3xl font-bold text-blue-950 md:text-4xl">
            Clases de español desde A1 hasta C2
          </h2>

          <p className="text-gray-600">
            Adaptamos el contenido y la dificultad de las sesiones
            a tu nivel actual, siguiendo como referencia los niveles
            del Marco Común Europeo de Referencia para las Lenguas.
          </p>

        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

          {niveles.map((nivel) => (

            <article
              key={nivel.nivel}
              className="rounded-2xl border border-slate-100 bg-white p-7 shadow-md transition hover:-translate-y-1 hover:shadow-lg"
            >

              <div className="mb-4 flex items-center gap-4">

                <span className="flex h-14 w-14 items-center justify-center rounded-xl bg-blue-900 text-xl font-extrabold text-white">
                  {nivel.nivel}
                </span>

                <h3 className="text-lg font-bold text-blue-950">
                  {nivel.nombre}
                </h3>

              </div>

              <p className="leading-relaxed text-gray-600">
                {nivel.descripcion}
              </p>

            </article>

          ))}

        </div>

      </section>

      {/* METODOLOGÍA */}

      <section className="bg-white py-16">

        <div className="mx-auto max-w-7xl px-6">

          <div className="grid gap-10 md:grid-cols-2 md:items-center">

            <div>

              <span className="font-semibold uppercase tracking-wider text-green-700">
                Nuestra metodología
              </span>

              <h2 className="mb-6 mt-3 text-3xl font-bold text-blue-950 md:text-4xl">
                Aprende español de forma práctica y personalizada
              </h2>

              <p className="mb-5 leading-relaxed text-gray-600">
                Nuestro objetivo es que puedas utilizar el español
                en situaciones reales, no solamente estudiar reglas
                gramaticales. Por eso combinamos explicaciones,
                actividades prácticas y ejercicios de comunicación.
              </p>

              <p className="leading-relaxed text-gray-600">
                Cada clase se adapta a tus dificultades y objetivos,
                favoreciendo un aprendizaje progresivo y una mayor
                autonomía en el uso del idioma.
              </p>

            </div>

            <div className="rounded-3xl bg-blue-950 p-8 text-white shadow-xl md:p-10">

              <h3 className="mb-7 text-2xl font-bold">
                ¿Cómo trabajamos?
              </h3>

              <ul className="space-y-5">

                {[
                  ["Valoración inicial", "Conocemos tu nivel y tus objetivos."],
                  ["Plan personalizado", "Organizamos los contenidos según tus necesidades."],
                  ["Práctica continua", "Trabajamos conversación, gramática y comprensión."],
                  ["Seguimiento", "Revisamos tus avances y adaptamos las clases."],
                ].map(([titulo, descripcion]) => (

                  <li key={titulo} className="flex gap-4">

                    <span className="mt-1 font-bold text-green-400">✓</span>

                    <div>
                      <h4 className="font-semibold">{titulo}</h4>
                      <p className="mt-1 text-sm leading-relaxed text-blue-100">
                        {descripcion}
                      </p>
                    </div>

                  </li>

                ))}

              </ul>

            </div>

          </div>

        </div>

      </section>

      {/* MODALIDADES */}

      <section className="bg-blue-900 py-16 text-white">

        <div className="mx-auto max-w-7xl px-6">

          <div className="mx-auto mb-10 max-w-3xl text-center">

            <span className="font-semibold uppercase tracking-wider text-green-300">
              Cómo puedes aprender
            </span>

            <p className="leading-relaxed text-blue-100">
              Clases online y presenciales de español. Elige la modalidad que mejor se adapte a tus necesidades,
              disponibilidad y objetivos de aprendizaje.
            </p>

          </div>

          <div className="grid gap-6 md:grid-cols-2">

            <article className="rounded-2xl bg-white/10 p-8">

              <div className="mb-4 text-4xl">🏡</div>

              <p className="leading-relaxed text-blue-100">
                Clases presenciales. Atención presencial en Málaga, Nerja y Vélez-Málaga,
                según disponibilidad y características del servicio.
              </p>

            </article>

            <article className="rounded-2xl bg-white/10 p-8">

              <div className="mb-4 text-4xl">💻</div>

              <p className="leading-relaxed text-blue-100">
                Clases online. Aprende español desde cualquier lugar mediante sesiones
                online personalizadas y materiales adaptados a tu nivel.
              </p>

            </article>

          </div>

        </div>

      </section>

      {/* CTA FINAL */}

      <section className="mx-auto max-w-7xl px-6 py-16">

        <div className="rounded-3xl bg-gradient-to-r from-[#173c58] to-[#285b60] px-8 py-14 text-center text-white shadow-xl md:px-16">

          <span className="font-semibold uppercase tracking-wider text-green-200">
            Empieza a aprender español
          </span>

          <p className="mx-auto mb-8 max-w-2xl leading-relaxed text-blue-50">
            ¿Quieres mejorar tu español?Cuéntanos cuál es tu nivel y qué quieres conseguir.
            Te ayudaremos a encontrar las clases que mejor se adapten
            a tus objetivos.
          </p>

          <Link
            href="/reservas?servicio=idiomas"
            className="inline-flex rounded-xl bg-green-500 px-8 py-4 font-bold text-white transition hover:-translate-y-1 hover:bg-green-600"
          >
            Reservar una clase
          </Link>

        </div>

      </section>

      {/* CONTACTO */}

      <section className="mx-auto max-w-7xl px-6 pb-20">

        <div className="grid gap-10 rounded-3xl bg-white p-8 shadow-lg md:grid-cols-2 md:p-12">

          <div>

            <span className="font-semibold uppercase tracking-wider text-green-700">
              Estamos aquí para ayudarte
            </span>

            <h2 className="mb-5 mt-3 text-3xl font-bold text-blue-950">
              ¿Necesitas más información?
            </h2>

            <p className="mb-5 leading-relaxed text-gray-600">
              Si tienes dudas sobre nuestras clases de español para
              extranjeros, los niveles, la metodología o la disponibilidad,
              ponte en contacto con nosotros.
            </p>

            <p className="leading-relaxed text-gray-600">
              Estaremos encantados de orientarte y ayudarte a encontrar
              la formación más adecuada para ti.
            </p>

          </div>

          <div>
            <ContactForm />
          </div>

        </div>

      </section>

    </main>
  );
}
