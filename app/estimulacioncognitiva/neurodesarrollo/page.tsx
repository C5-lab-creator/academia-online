
import Link from "next/link";
import Image from "next/image";
import ContactForm from "./contactForm";


export const metadata = {
  title:
    "Terapia Ocupacional Infantil en Málaga y Axarquía | TEA y TDAH",

  description:
    "Terapia ocupacional infantil y adolescente en Málaga y Axarquía. Atención especializada en TEA, TDAH, integración sensorial, autonomía y dificultades del neurodesarrollo. Atención presencial y online.",

  keywords: [
    "terapia ocupacional infantil Málaga",
    "terapeuta ocupacional infantil Málaga",
    "terapia ocupacional Axarquía",
    "terapia ocupacional Vélez-Málaga",
    "terapia ocupacional Torrox",
    "terapia ocupacional Nerja",
    "terapia ocupacional TEA",
    "terapia ocupacional TDAH",
    "terapia ocupacional autismo infantil",
    "integración sensorial niños Málaga",
    "dificultades del neurodesarrollo infantil",
    "estimulación y desarrollo infantil",
    "autonomía personal niños",
    "terapia ocupacional adolescentes",
    "intervención infantil neurodesarrollo",
    "apoyo a familias TEA y TDAH",
  ],

  alternates: {
    canonical:
      "https://academia-menteabierta.com/estimulacioncognitiva/neurodesarrollo",
  },

  openGraph: {
    title:
      "Terapia Ocupacional Infantil en Málaga y Axarquía | Mente Abierta",
    description:
      "Intervención en terapia ocupacional para niños y adolescentes con TEA, TDAH y dificultades del neurodesarrollo. Integración sensorial, autonomía y acompañamiento familiar.",
    url:
      "https://academia-menteabierta.com/estimulacioncognitiva/neurodesarrollo",
    siteName: "Academia Mente Abierta",
    locale: "es_ES",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title:
      "Terapia Ocupacional Infantil | Mente Abierta",
    description:
      "Terapia ocupacional infantil en Málaga y Axarquía. TEA, TDAH, integración sensorial y autonomía.",
  },
};


const faqs = [
  {
    question:
      "¿Qué hace un terapeuta ocupacional con un niño?",
    answer:
      "El terapeuta ocupacional trabaja las habilidades necesarias para que los niños puedan participar en sus actividades cotidianas. Entre ellas se encuentran el vestido, la alimentación, la higiene, el juego, la organización y la participación en el entorno escolar y familiar.",
  },
  {
    question:
      "¿La terapia ocupacional está indicada para niños con TEA?",
    answer:
      "La terapia ocupacional puede ayudar a niños con trastorno del espectro autista a desarrollar habilidades funcionales, trabajar la autonomía, abordar necesidades relacionadas con el procesamiento sensorial y favorecer su participación en las actividades cotidianas.",
  },
  {
    question:
      "¿Cómo puede ayudar la terapia ocupacional a niños con TDAH?",
    answer:
      "La intervención puede trabajar habilidades de organización, planificación, gestión de rutinas, atención durante actividades funcionales y estrategias para facilitar la participación en casa y en el colegio.",
  },
  {
    question:
      "¿Qué son las dificultades de procesamiento sensorial?",
    answer:
      "Son diferencias en la forma de recibir, interpretar y responder a los estímulos del entorno. Pueden influir en la participación del niño en actividades como el juego, el vestido, la alimentación o las rutinas diarias.",
  },
  {
    question:
      "¿Se trabaja también con las familias?",
    answer:
      "Sí. La familia participa en el proceso mediante orientación y asesoramiento para incorporar estrategias y actividades adaptadas a las necesidades del niño en su entorno habitual.",
  },
  {
    question:
      "¿Dónde ofrece Mente Abierta terapia ocupacional infantil?",
    answer:
      "Mente Abierta ofrece atención en Málaga, Nerja, Vélez-Málaga y otras localidades de la Axarquía, según disponibilidad del servicio.",
  },
];

export default function Neurodesarrollo() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-blue-50 via-white to-green-50 py-12 px-6">
      <div className="max-w-7xl mx-auto">

        {/* CABECERA */}

        <section className="bg-white rounded-3xl shadow-xl p-8 mb-12">
          <div className="flex flex-col md:flex-row items-center gap-10">

            <div className="flex-1">

              <p className="text-blue-700 font-semibold mb-3">
                Terapia ocupacional · Infancia · Adolescencia · Neurodesarrollo
              </p>

              <h1 className="text-4xl font-bold text-blue-900 mb-6">
                Terapia ocupacional infanto-juvenil en Málaga y Granada
              </h1>

              <p className="text-gray-700 text-lg leading-8 mb-5">
                En Mente Abierta ofrecemos terapia ocupacional
                infantil y juvenil para niños y adolescentes que
                presentan dificultades en su desarrollo,
                autonomía y participación en las actividades
                de la vida diaria.
              </p>

              <p className="text-gray-700 text-lg leading-8 mb-5">
                Trabajamos con niños con trastorno del espectro
                autista (TEA), trastorno por déficit de atención
                e hiperactividad (TDAH) y otras dificultades
                relacionadas con el neurodesarrollo.
              </p>

              <p className="text-gray-700 leading-8 mb-6">
                Diseñamos intervenciones individualizadas,
                teniendo en cuenta las capacidades, necesidades
                e intereses de cada niño y contando con la
                colaboración de sus familias.
              </p>

              <Link
                href="/reservas?servicio=neurodesarrollo"
                className="inline-block bg-blue-900 hover:bg-blue-700 text-white px-8 py-4 rounded-xl font-semibold transition"
              >
                Solicitar una valoración
              </Link>

            </div>

            <div className="w-full md:w-96">
              <Image
                src="/neurodesarrollo.jpeg"
                alt="Intervención de terapia ocupacional infantil y neurodesarrollo en Mente Abierta"
                width={450}
                height={320}
                priority
                className="rounded-2xl shadow-lg object-cover w-full"
              />
            </div>

          </div>
        </section>

        {/* INTRODUCCIÓN */}

        <section className="mb-14">

          <h2 className="text-3xl font-bold text-blue-900 mb-6">
            ¿Qué es la terapia ocupacional infantil?
          </h2>

          <div className="space-y-5 text-gray-700 text-lg leading-8">

            <p>
              La terapia ocupacional infantil es una disciplina
              que favorece el desarrollo de las habilidades
              necesarias para que los niños puedan desenvolverse
              con mayor autonomía y participar en las actividades
              propias de su edad.
            </p>

            <p>
              Desde la terapia ocupacional se trabajan aspectos
              motores, cognitivos, sensoriales y funcionales que
              pueden influir en actividades como jugar, vestirse,
              comer, asearse, aprender y relacionarse con el
              entorno.
            </p>

            <p>
              Cada niño tiene unas necesidades y capacidades
              diferentes. Por eso, en Mente Abierta planteamos
              objetivos individualizados y actividades
              significativas, adaptadas a su desarrollo y
              contexto familiar.
            </p>

          </div>

        </section>

        {/* SERVICIOS */}

        <section className="mb-14">

          <h2 className="text-3xl font-bold text-blue-900 text-center mb-8">
            ¿Qué trabajamos en terapia ocupacional infantil?
          </h2>

          <div className="grid md:grid-cols-3 gap-8">

            <article className="bg-white rounded-3xl shadow-xl p-8">

              <div className="text-5xl mb-4" aria-hidden="true">
                🎓
              </div>

              <h3 className="text-xl font-bold text-blue-900 mb-4">
                Desarrollo de habilidades y aprendizaje
              </h3>

              <p className="text-gray-700 leading-7">
                Trabajamos habilidades de atención,
                planificación, organización, coordinación
                y resolución de actividades funcionales
                que favorecen la participación en el
                aprendizaje y la vida cotidiana.
              </p>

            </article>

            <article className="bg-white rounded-3xl shadow-xl p-8">

              <div className="text-5xl mb-4" aria-hidden="true">
                🧩
              </div>

              <h3 className="text-xl font-bold text-blue-900 mb-4">
                Procesamiento sensorial y regulación
              </h3>

              <p className="text-gray-700 leading-7">
                Abordamos las necesidades relacionadas
                con el procesamiento sensorial y la
                participación en diferentes entornos,
                utilizando estrategias y actividades
                adaptadas a cada niño.
              </p>

            </article>

            <article className="bg-white rounded-3xl shadow-xl p-8">

              <div className="text-5xl mb-4" aria-hidden="true">
                👨‍👩‍👧
              </div>

              <h3 className="text-xl font-bold text-blue-900 mb-4">
                Asesoramiento familiar
              </h3>

              <p className="text-gray-700 leading-7">
                Orientamos a padres y cuidadores para
                facilitar la autonomía, adaptar las
                rutinas y aplicar estrategias que
                favorezcan la participación del niño
                en su entorno habitual.
              </p>

            </article>

          </div>

        </section>

        {/* ACTIVIDADES DE LA VIDA DIARIA */}

        <section className="bg-white rounded-3xl shadow-xl p-10 mb-12">

          <h2 className="text-3xl font-bold text-blue-900 mb-6">
            Autonomía infantil y actividades de la vida diaria
          </h2>

          <p className="text-gray-700 text-lg leading-8 mb-8">
            Uno de los objetivos fundamentales de la terapia
            ocupacional infantil es facilitar que los niños
            desarrollen habilidades para desenvolverse
            progresivamente con mayor independencia.
          </p>

          <div className="grid md:grid-cols-2 gap-6 text-gray-700">

            <div>
              <h3 className="text-xl font-bold text-blue-900 mb-3">
                Autonomía personal
              </h3>

              <ul className="space-y-3">
                <li>✓ Vestido y desvestido.</li>
                <li>✓ Higiene personal.</li>
                <li>✓ Alimentación.</li>
                <li>✓ Organización de rutinas.</li>
              </ul>
            </div>

            <div>
              <h3 className="text-xl font-bold text-blue-900 mb-3">
                Participación y aprendizaje
              </h3>

              <ul className="space-y-3">
                <li>✓ Juego y actividades de ocio.</li>
                <li>✓ Organización de tareas.</li>
                <li>✓ Coordinación y habilidades manipulativas.</li>
                <li>✓ Participación en el entorno escolar.</li>
              </ul>
            </div>

          </div>

        </section>

        {/* METODOLOGÍA */}

        <section className="bg-white rounded-3xl shadow-xl p-10 mb-12">

          <h2 className="text-3xl font-bold text-blue-900 mb-6">
            ¿Cómo trabajamos en Mente Abierta?
          </h2>

          <p className="text-gray-700 leading-8 mb-8">
            Comenzamos con una valoración individual para
            conocer las capacidades, necesidades, intereses
            y dificultades del niño. A partir de ella
            establecemos objetivos funcionales y diseñamos
            una intervención adaptada.
          </p>

          <div className="grid md:grid-cols-2 gap-8 text-gray-700">

            <ul className="space-y-4">
              <li>✓ Valoración individualizada.</li>
              <li>✓ Identificación de necesidades y capacidades.</li>
              <li>✓ Objetivos funcionales y personalizados.</li>
              <li>✓ Actividades adaptadas a cada niño.</li>
            </ul>

            <ul className="space-y-4">
              <li>✓ Estrategias sensoriales y visuales.</li>
              <li>✓ Trabajo de autonomía personal.</li>
              <li>✓ Orientación y colaboración familiar.</li>
              <li>✓ Seguimiento y adaptación de objetivos.</li>
            </ul>

          </div>

        </section>

        {/* ÁREAS DE INTERVENCIÓN */}

        <section className="bg-blue-900 text-white rounded-3xl shadow-xl p-10 mb-12">

          <h2 className="text-3xl font-bold mb-6">
            Trastornos y dificultades del neurodesarrollo
          </h2>

          <p className="text-blue-100 text-lg leading-8 mb-8">
            La terapia ocupacional puede contribuir al
            desarrollo de habilidades funcionales y a la
            participación de niños y adolescentes con
            diferentes necesidades del neurodesarrollo.
          </p>

          <div className="grid md:grid-cols-2 gap-4 text-lg">

            <p>✔ Trastorno del Espectro Autista (TEA).</p>
            <p>✔ Trastorno por Déficit de Atención e Hiperactividad (TDAH).</p>
            <p>✔ Dificultades de procesamiento sensorial.</p>
            <p>✔ Dificultades de planificación y organización.</p>
            <p>✔ Dificultades de coordinación motora.</p>
            <p>✔ Dificultades en actividades de la vida diaria.</p>
            <p>✔ Necesidades de regulación emocional.</p>
            <p>✔ Dificultades de participación escolar y social.</p>

          </div>

        </section>

        {/* FAMILIAS */}

        <section className="bg-white rounded-3xl shadow-xl p-10 mb-12">

          <h2 className="text-3xl font-bold text-blue-900 mb-6">
            El papel de las familias en la terapia ocupacional infantil
          </h2>

          <p className="text-gray-700 text-lg leading-8 mb-5">
            La colaboración familiar es una parte importante
            del proceso de intervención. Las estrategias
            trabajadas deben tener sentido en la vida cotidiana
            y adaptarse a las rutinas y posibilidades de cada hogar.
          </p>

          <p className="text-gray-700 leading-8">
            Por ello, ofrecemos orientación a las familias
            para comprender las necesidades del niño,
            facilitar su autonomía y favorecer la continuidad
            de los aprendizajes en casa y en otros entornos.
          </p>

        </section>

{/* ASESORAMIENTO ONLINE A FAMILIAS */}

<section className="bg-blue-50 border border-blue-100 rounded-3xl shadow-lg p-8 sm:p-10 mb-12">

  <div className="max-w-4xl mx-auto text-center">

    <span className="inline-block bg-blue-100 text-blue-800 text-sm font-bold px-4 py-2 rounded-full mb-4">
      ACOMPAÑAMIENTO FAMILIAR ONLINE
    </span>

    <h2 className="text-2xl sm:text-3xl font-bold text-blue-900 mb-5">
      ¿Necesitas orientación para acompañar a tu hijo en casa?
    </h2>

    <p className="text-gray-700 text-lg leading-8 mb-5">
      Además de nuestras sesiones de terapia ocupacional infantil,
      ofrecemos asesoramiento online a familias de toda España.
      Te ayudamos a comprender las necesidades de tu hijo y a
      encontrar estrategias prácticas para favorecer su desarrollo,
      autonomía y participación en las actividades cotidianas.
    </p>

    <p className="text-gray-700 leading-7 mb-7">
      Podemos orientarte sobre neurodesarrollo infantil, TEA,
      TDAH, integración sensorial, alimentación, autonomía
      y organización de rutinas familiares.
    </p>

    <Link
      href="/asesoramientofamilias"
      className="inline-flex items-center justify-center bg-blue-900 hover:bg-blue-800 text-white font-bold px-8 py-4 rounded-xl transition-colors"
    >
      Descubre nuestro asesoramiento online →
    </Link>

  </div>

</section>

        {/* LOCALIZACIÓN */}

        <section className="bg-white rounded-3xl shadow-xl p-10 mb-12">

          <h2 className="text-3xl font-bold text-blue-900 mb-6">
            Terapia ocupacional infantil en Málaga y Granada
          </h2>

          <p className="text-gray-700 text-lg leading-8 mb-6">
            En Mente Abierta ofrecemos servicios de terapia
            ocupacional infantil y atención al neurodesarrollo
            en Málaga, Granada y localidades de la Axarquía, según disponibilidad del servicio. La intervención puede realizarse de forma presencial u online, adaptándose a las necesidades de cada familia.
          </p>

          <div className="grid md:grid-cols-2 gap-4 text-gray-700 text-lg">
            <p>📍 Málaga.</p>
            <p>📍 Granada.</p>
            <p>📍 Vélez-Málaga.</p>
            <p>📍 Otras localidades de la Axarquía.</p>
          </div>

          <p className="text-gray-700 leading-7 mt-6">
            Consulta la disponibilidad y las modalidades de
            atención para conocer las opciones existentes.
          </p>

        </section>

        {/* PREGUNTAS FRECUENTES */}

        <section className="mb-14">

          <h2 className="text-3xl font-bold text-blue-900 mb-8">
            Preguntas frecuentes sobre terapia ocupacional infantil
          </h2>

          <div className="space-y-5">

            {faqs.map((faq) => (
              <article
                key={faq.question}
                className="bg-white rounded-2xl shadow-md p-6"
              >
                <h3 className="text-xl font-bold text-blue-900 mb-3">
                  {faq.question}
                </h3>

                <p className="text-gray-700 leading-7">
                  {faq.answer}
                </p>
              </article>
            ))}

          </div>

        </section>

        {/* CTA */}

        <section className="text-center mb-14">

          <h2 className="text-3xl font-bold text-blue-900 mb-5">
            ¿Buscas terapia ocupacional para tu hijo?
          </h2>

          <p className="text-gray-700 text-lg mb-8 max-w-3xl mx-auto">
            En Mente Abierta podemos orientarte sobre las
            necesidades de tu hijo y las posibilidades de
            intervención desde la terapia ocupacional.
          </p>

          <Link
            href="/reservas?servicio=neurodesarrollo"
            className="inline-block bg-green-600 hover:bg-green-700 text-white text-xl font-bold px-10 py-5 rounded-2xl transition"
          >
            Solicitar una valoración
          </Link>

        </section>

        {/* CONTACTO */}

        <section
          id="contacto"
          className="bg-white rounded-3xl shadow-xl p-10"
        >

          <h2 className="text-3xl font-bold text-blue-900 mb-4">
            Contacta con Mente Abierta
          </h2>

          <p className="text-gray-700 text-lg mb-8">
            Si necesitas información sobre terapia ocupacional
            infantil, TEA, TDAH o dificultades del neurodesarrollo,
            estaremos encantados de escucharte y orientarte.
          </p>

          <ContactForm />

        </section>

      </div>
    </main>
  );
}
