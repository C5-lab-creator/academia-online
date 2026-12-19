
import Link from "next/link";
import Image from "next/image";


export const metadata = {
  title:
    "Rehabilitación Física en Málaga y Axarquía | Terapia Ocupacional",

  description:
    "Rehabilitación física y terapia ocupacional en Nerja y Axarquía. Trabajamos movilidad, equilibrio, coordinación, recuperación funcional y autonomía personal mediante programas individualizados.",

  keywords: [
    "rehabilitación física Málaga",
    "rehabilitación física Axarquía",
    "rehabilitación física Nerja",
    "terapia ocupacional adultos Málaga",
    "terapeuta ocupacional Málaga",
    "recuperación funcional",
    "rehabilitación neurológica",
    "rehabilitación física adultos",
    "mejorar movilidad y equilibrio",
    "entrenamiento de autonomía personal",
    "escuela de espalda Málaga",
    "educación postural",
    "ejercicio terapéutico",
    "coordinación y movilidad funcional",
    "terapia ocupacional adultos Axarquía",
  ],

  alternates: {
    canonical:
      "https://academia-menteabierta.com/rehabilitacionfisica",
  },

  openGraph: {
    title:
      "Rehabilitación Física y Terapia Ocupacional | Mente Abierta",
    description:
      "Programas personalizados de rehabilitación física, recuperación funcional, movilidad, equilibrio, educación postural y autonomía personal en Málaga y Axarquía.",
    url:
      "https://academia-menteabierta.com/rehabilitacionfisica",
    siteName: "Academia Mente Abierta",
    locale: "es_ES",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title:
      "Rehabilitación Física | Academia Mente Abierta",
    description:
      "Terapia ocupacional, recuperación funcional, movilidad, equilibrio y autonomía personal en Málaga y Axarquía.",
  },
};


export default function RehabilitacionFisica() {
  return (
    <main className="max-w-7xl mx-auto px-6 py-8">

      {/* PRESENTACIÓN PRINCIPAL */}

      <header className="mb-12">
        <h1 className="text-3xl md:text-4xl font-bold text-center text-blue-900 mb-8">
          Rehabilitación física y mejora de la autonomía funcional
        </h1>

        <div className="max-w-5xl mx-auto space-y-5 text-gray-700 text-base md:text-lg">

          <p>
            En <strong>Mente Abierta</strong> ofrecemos programas de
            rehabilitación física y terapia ocupacional dirigidos a
            personas que desean mejorar sus capacidades físicas,
            mantener su independencia o recuperar habilidades
            necesarias para desenvolverse en su vida cotidiana.
          </p>

          <p>
            Trabajamos con personas que presentan dificultades de
            movilidad, alteraciones del equilibrio, enfermedades
            neurológicas, limitaciones articulares o cambios en su
            capacidad funcional relacionados con el envejecimiento.
          </p>

          <p>
            Diseñamos intervenciones individualizadas, teniendo en
            cuenta las capacidades, necesidades y objetivos de cada
            persona. Trabajamos aspectos como la fuerza, el equilibrio,
            la coordinación, la movilidad y el control postural,
            siempre orientados a favorecer la autonomía en las
            actividades de la vida diaria.
          </p>

          <p>
            La intervención se adapta a cada situación y puede
            desarrollarse mediante atención presencial u online,
            según las necesidades de la persona y la idoneidad
            de la modalidad.
          </p>

        </div>
      </header>

      {/* SERVICIOS */}

      <section
        aria-labelledby="servicios-rehabilitacion"
        className="mb-14"
      >
        <h2
          id="servicios-rehabilitacion"
          className="text-2xl md:text-3xl font-bold text-blue-900 text-center mb-8"
        >
          Nuestros programas de rehabilitación y autonomía
        </h2>

        {/* REHABILITACIÓN FÍSICA */}

        <article className="bg-white rounded-3xl shadow-xl p-6 md:p-8 mb-10">

          <div className="flex flex-col md:flex-row items-center gap-8">

            <div className="flex-1">

              <Link href="/rehabilitacionfisica/rehabilitacion">
                <h3 className="text-2xl md:text-3xl font-bold text-blue-900 mb-6 hover:text-blue-600 transition">
                  Rehabilitación física y neurológica
                </h3>
              </Link>

              <p className="text-gray-700 mb-5">
                Programas individualizados dirigidos a personas que
                presentan alteraciones de la movilidad, dificultades
                de equilibrio o limitaciones funcionales derivadas
                de diferentes patologías o situaciones de salud.
              </p>

              <h4 className="font-bold text-lg text-blue-900 mb-3">
                ¿En qué consiste la intervención?
              </h4>

              <ul className="list-disc pl-6 space-y-3 text-gray-700">

                <li>
                  <strong>Valoración funcional:</strong> identificación
                  de las capacidades, dificultades y objetivos
                  individuales para orientar la intervención.
                </li>

                <li>
                  <strong>Intervención en patologías neurológicas:</strong>
                  atención a personas con:
                  <ul className="list-disc pl-6 mt-2 space-y-1">
                    <li>Daño cerebral adquirido.</li>
                    <li>Enfermedad de Parkinson.</li>
                    <li>Esclerosis múltiple.</li>
                    <li>Otras enfermedades neurológicas.</li>
                  </ul>
                </li>

                <li>
                  <strong>Trabajo de capacidades funcionales:</strong>
                  movilidad, equilibrio, coordinación, fuerza
                  y control postural.
                </li>

                <li>
                  <strong>Intervención en limitaciones físicas:</strong>
                  programas adaptados a personas con:
                  <ul className="list-disc pl-6 mt-2 space-y-1">
                    <li>Artritis y artrosis.</li>
                    <li>Dolores musculares y articulares.</li>
                    <li>Lesiones y limitaciones funcionales.</li>
                  </ul>
                </li>

                <li>
                  <strong>Autonomía en la vida diaria:</strong>
                  trabajo orientado a facilitar la realización
                  de actividades cotidianas.
                </li>

                <li>
                  <strong>Orientación a familias:</strong>
                  asesoramiento para favorecer el acompañamiento
                  y la continuidad de las pautas en el domicilio.
                </li>

              </ul>

              <Link
                href="/rehabilitacionfisica/rehabilitacion"
                className="inline-block mt-6 text-blue-800 font-semibold hover:underline"
              >
                Conoce nuestro programa de rehabilitación →
              </Link>

            </div>

            <div className="w-full md:w-96 flex justify-center">
              <Image
                src="/rehabilitacion.jpeg"
                alt="Programa de rehabilitación física y trabajo de capacidades funcionales"
                width={450}
                height={300}
                className="rounded-2xl shadow-lg object-cover w-full"
              />
            </div>

          </div>
        </article>

        {/* ESCUELA DE ESPALDA */}

        <article className="bg-white rounded-3xl shadow-xl p-6 md:p-8">

          <div className="flex flex-col md:flex-row items-center gap-8">

            <div className="flex-1">

              <Link href="/rehabilitacionfisica/escuelaespalda">
                <h3 className="text-2xl md:text-3xl font-bold text-blue-900 mb-6 hover:text-blue-600 transition">
                  Escuela de espalda, prevención y bienestar físico
                </h3>
              </Link>

              <p className="text-gray-700 mb-5">
                Programas de educación, movimiento y entrenamiento
                funcional orientados a favorecer el cuidado de la
                espalda, promover hábitos saludables y mantener
                las capacidades físicas.
              </p>

              <h4 className="font-bold text-lg text-blue-900 mb-3">
                ¿Qué trabajamos?
              </h4>

              <ul className="list-disc pl-6 space-y-3 text-gray-700">

                <li>
                  Educación postural y conocimiento del propio cuerpo.
                </li>

                <li>
                  Ejercicio adaptado y entrenamiento funcional.
                </li>

                <li>
                  Movilidad y flexibilidad.
                </li>

                <li>
                  Hábitos saludables y cuidado de la espalda.
                </li>

                <li>
                  Promoción del envejecimiento activo y mantenimiento
                  de las capacidades físicas.
                </li>

                <li>
                  Orientación a familias para favorecer la aplicación
                  de las pautas en el entorno cotidiano.
                </li>

              </ul>

              <Link
                href="/rehabilitacionfisica/escuelaespalda"
                className="inline-block mt-6 text-blue-800 font-semibold hover:underline"
              >
                Descubre nuestra escuela de espalda →
              </Link>

            </div>

            <div className="w-full md:w-96 flex justify-center">
              <Image
                src="/escuelaespalda.jpeg"
                alt="Programa de escuela de espalda y bienestar físico"
                width={450}
                height={300}
                className="rounded-2xl shadow-lg object-cover w-full"
              />
            </div>

          </div>
        </article>

      </section>

      {/* METODOLOGÍA */}

      <section className="bg-blue-50 rounded-3xl p-8 mb-12">

        <h2 className="text-2xl md:text-3xl font-bold text-blue-900 mb-6 text-center">
          Una intervención adaptada a cada persona
        </h2>

        <div className="max-w-4xl mx-auto space-y-4 text-gray-700">

          <p>
            En Mente Abierta entendemos que cada persona tiene unas
            necesidades, capacidades y objetivos diferentes. Por
            eso planteamos intervenciones individualizadas y centradas
            en la persona.
          </p>

          <p>
            La finalidad es favorecer la participación en las
            actividades cotidianas, mantener o mejorar la autonomía
            personal y promover el bienestar y la calidad de vida.
          </p>

          <p>
            La modalidad presencial u online se determina teniendo
            en cuenta las características de cada intervención y
            las necesidades de la persona.
          </p>

        </div>

      </section>

      {/* PREGUNTAS FRECUENTES */}

      <section
        aria-labelledby="preguntas-rehabilitacion"
        className="mb-12"
      >

        <h2
          id="preguntas-rehabilitacion"
          className="text-2xl md:text-3xl font-bold text-blue-900 mb-8 text-center"
        >
          Preguntas frecuentes sobre rehabilitación física y autonomía
        </h2>

        <div className="max-w-4xl mx-auto space-y-6">

          <article>
            <h3 className="font-bold text-lg text-blue-900 mb-2">
              ¿A quién se dirigen los programas de rehabilitación física?
            </h3>
            <p className="text-gray-700">
              Se dirigen a personas que presentan dificultades de
              movilidad, equilibrio o autonomía funcional, así como
              a personas con patologías neurológicas, limitaciones
              físicas o necesidades relacionadas con el envejecimiento.
            </p>
          </article>

          <article>
            <h3 className="font-bold text-lg text-blue-900 mb-2">
              ¿Qué es la rehabilitación neurológica?
            </h3>
            <p className="text-gray-700">
              Es un proceso de intervención dirigido a personas
              que presentan alteraciones funcionales relacionadas
              con enfermedades o lesiones del sistema nervioso.
              Puede trabajar capacidades como la movilidad,
              la coordinación, el equilibrio y la autonomía
              en las actividades cotidianas.
            </p>
          </article>

          <article>
            <h3 className="font-bold text-lg text-blue-900 mb-2">
              ¿Qué es una escuela de espalda?
            </h3>
            <p className="text-gray-700">
              Es un programa de educación y ejercicio orientado
              a mejorar el conocimiento del cuidado de la espalda,
              fomentar hábitos saludables y trabajar las capacidades
              físicas mediante actividades adaptadas.
            </p>
          </article>

          <article>
            <h3 className="font-bold text-lg text-blue-900 mb-2">
              ¿Se puede realizar la intervención online?
            </h3>
            <p className="text-gray-700">
              Sí, determinadas intervenciones pueden realizarse
              online cuando las características y necesidades de
              la persona permiten esta modalidad. La idoneidad
              se determina individualmente.
            </p>
          </article>

          <article>
            <h3 className="font-bold text-lg text-blue-900 mb-2">
              ¿Cómo puedo solicitar información?
            </h3>
            <p className="text-gray-700">
              Puedes contactar con Mente Abierta para explicar
              tus necesidades y recibir información sobre los
              servicios y modalidades de atención disponibles.
            </p>
          </article>

        </div>
      </section>

      {/* CONTACTO */}

      <section className="text-center bg-blue-900 text-white rounded-3xl p-8 md:p-12">

        <h2 className="text-2xl md:text-3xl font-bold mb-4">
          ¿Necesitas mejorar tu autonomía y bienestar físico?
        </h2>

        <p className="max-w-3xl mx-auto mb-6 text-blue-50">
          En Mente Abierta podemos orientarte sobre nuestros
          programas de rehabilitación física, intervención
          funcional y escuela de espalda.
        </p>

        <Link
          href="/contacto"
          className="inline-block bg-white text-blue-900 font-bold px-8 py-3 rounded-xl hover:bg-blue-100 transition"
        >
          Solicitar información
        </Link>

      </section>

    </main>
  );
}
