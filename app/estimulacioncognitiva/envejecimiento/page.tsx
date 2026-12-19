
import Link from "next/link";
import Image from "next/image";
import ContactForm from "./contactForm";


export const metadata = {
  title:
    "Terapia Ocupacional para Mayores en Málaga y Axarquía | Mente Abierta",

  description:
    "Terapia ocupacional para personas mayores en Nerja y Axarquía. Intervención en Alzheimer, demencias y deterioro cognitivo, estimulación cognitiva, autonomía personal y actividades de la vida diaria. Atención presencial y a domicilio.",

  keywords: [
    "terapia ocupacional para mayores Málaga",
    "terapeuta ocupacional personas mayores",
    "terapia ocupacional Axarquía",
    "terapia ocupacional Nerja",
    "terapia ocupacional Vélez-Málaga",
    "terapia ocupacional Torrox",
    "terapia ocupacional a domicilio Málaga",
    "terapia ocupacional Alzheimer",
    "terapia ocupacional demencias",
    "terapia ocupacional deterioro cognitivo",
    "autonomía personal personas mayores",
    "estimulación cognitiva personas mayores",
    "actividades de la vida diaria mayores",
    "intervención geriátrica terapia ocupacional",
    "atención domiciliaria personas mayores",
    "apoyo a familiares de personas con demencia",
    "asesoramiento a familiares de personas con demencia",
    "envejecimiento activo y saludable",
  ],

  alternates: {
    canonical:
      "https://academia-menteabierta.com/estimulacioncognitiva/envejecimiento",
  },

  openGraph: {
    title:
      "Terapia Ocupacional para Mayores | Mente Abierta",
    description:
      "Atención en terapia ocupacional para personas mayores. Alzheimer, demencias, deterioro cognitivo, estimulación cognitiva y autonomía personal en Nerja y Axarquía.",
    url:
      "https://academia-menteabierta.com/estimulacioncognitiva/envejecimiento",
    siteName: "Academia Mente Abierta",
    locale: "es_ES",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title:
      "Terapia Ocupacional para Mayores | Mente Abierta",
    description:
      "Terapia ocupacional, autonomía y estimulación cognitiva para mayores en Málaga y Axarquía.",
  },
};


export default function Envejecimiento() {
  const faqs = [
    {
      question: "¿Qué es la terapia ocupacional para personas mayores?",
      answer:
        "Es una intervención orientada a mantener o mejorar la autonomía y la participación en las actividades cotidianas. Se trabajan las capacidades cognitivas, funcionales y las habilidades necesarias para desenvolverse en el día a día.",
    },
    {
      question: "¿Se puede trabajar con personas con Alzheimer o demencia?",
      answer:
        "Sí. La intervención puede adaptarse a personas con enfermedad de Alzheimer y otras demencias, teniendo en cuenta sus capacidades, necesidades, historia personal y situación funcional.",
    },
    {
      question: "¿En qué consiste la estimulación cognitiva?",
      answer:
        "Incluye actividades adaptadas para trabajar capacidades como la memoria, la atención, el lenguaje, la orientación y las funciones ejecutivas, de acuerdo con la valoración individual.",
    },
    {
      question: "¿La atención puede realizarse en el domicilio?",
      answer:
        "Sí. Además de la atención presencial, ofrecemos intervención a domicilio. El trabajo en el entorno habitual permite abordar actividades cotidianas y necesidades concretas de la persona.",
    },
    {
      question: "¿También se orienta a los familiares y cuidadores?",
      answer:
        "Sí. La intervención contempla orientación a familiares y cuidadores para facilitar el acompañamiento, adaptar las actividades diarias y abordar las necesidades que puedan surgir.",
    },
    {
      question: "¿En qué zonas se presta el servicio?",
      answer:
        "El servicio está dirigido a personas de Málaga, Nerja y Vélez-Málaga, así como a otras localidades de la Axarquía según disponibilidad.",
    },
  ];

  return (
    <main className="min-h-screen bg-gradient-to-b from-blue-50 via-white to-green-50 py-12 px-6">
      <div className="max-w-7xl mx-auto">

        {/* CABECERA */}
        <section className="bg-white rounded-3xl shadow-xl p-8 mb-12">
          <div className="flex flex-col md:flex-row items-center gap-10">
            <div className="flex-1">
              <p className="text-blue-700 font-semibold mb-3">
                Terapia ocupacional · Personas mayores · Estimulación cognitiva
              </p>

              <h1 className="text-4xl font-bold text-blue-900 mb-6">
                Terapia ocupacional para personas mayores en Málaga y Granada
              </h1>

              <p className="text-gray-700 text-lg leading-8 mb-5">
                En Mente Abierta acompañamos a personas mayores que desean
                mantener sus capacidades, conservar su autonomía y participar
                en las actividades de su vida diaria. Trabajamos tanto el
                envejecimiento saludable como las necesidades que pueden
                aparecer ante el deterioro cognitivo y las enfermedades
                neurológicas.
              </p>

              <p className="text-gray-700 leading-7 mb-6">
                La intervención está dirigida por terapeutas
                ocupacionales, y se adapta a las capacidades, necesidades y
                entorno de cada persona. Ofrecemos atención presencial y
                también a domicilio en Málaga, Granada y localidades de la Axarquía.
              </p>

              <Link
                href="/reservas?servicio=estimulacioncognitiva"
                className="inline-block bg-blue-900 hover:bg-blue-700 text-white px-8 py-4 rounded-xl font-semibold transition"
              >
                Solicitar una valoración
              </Link>
            </div>

            <div className="w-full md:w-96">
              <Image
                src="/envejecimiento.jpeg"
                alt="Terapia ocupacional y envejecimiento activo para personas mayores"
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
          <h2 className="text-3xl font-bold text-blue-900 mb-5">
            Atención al envejecimiento normal y patológico
          </h2>

          <p className="text-gray-700 leading-8 mb-4">
            El envejecimiento puede implicar cambios en la memoria, la
            atención, la movilidad y la capacidad para realizar actividades
            cotidianas. Cuando aparecen dificultades cognitivas o funcionales,
            una intervención adaptada puede ayudar a conservar habilidades,
            favorecer la autonomía y facilitar la participación en el entorno.
          </p>

          <p className="text-gray-700 leading-8">
            Desde la terapia ocupacional abordamos a la persona de forma
            integral, teniendo en cuenta sus capacidades, preferencias,
            rutinas y necesidades. El objetivo es trabajar habilidades
            significativas para su vida diaria y orientar también a quienes
            participan en sus cuidados.
          </p>
        </section>

        {/* SERVICIOS */}
        <section className="mb-14">
          <h2 className="text-3xl font-bold text-blue-900 text-center mb-8">
            Servicios de terapia ocupacional para mayores
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            <article className="bg-white rounded-3xl shadow-xl p-8">
              <div className="text-5xl mb-4" aria-hidden="true">🧠</div>
              <h3 className="text-xl font-bold text-blue-900 mb-4">
                Estimulación cognitiva
              </h3>
              <p className="text-gray-700 leading-7">
                Actividades individualizadas para trabajar la memoria, la
                atención, el lenguaje, la orientación y las funciones
                ejecutivas, adaptadas al nivel y las necesidades de cada
                persona.
              </p>
            </article>

            <article className="bg-white rounded-3xl shadow-xl p-8">
              <div className="text-5xl mb-4" aria-hidden="true">🧑‍🦯</div>
              <h3 className="text-xl font-bold text-blue-900 mb-4">
                Autonomía y actividades de la vida diaria
              </h3>
              <p className="text-gray-700 leading-7">
                Intervención sobre las habilidades necesarias para realizar
                actividades cotidianas, mantener la independencia y favorecer
                la participación en el entorno habitual.
              </p>
            </article>

            <article className="bg-white rounded-3xl shadow-xl p-8">
              <div className="text-5xl mb-4" aria-hidden="true">👨‍👩‍👧</div>
              <h3 className="text-xl font-bold text-blue-900 mb-4">
                Asesoramiento a familiares y cuidadores
              </h3>
              <p className="text-gray-700 leading-7">
                Orientación para comprender las necesidades de la persona,
                adaptar las rutinas y facilitar el acompañamiento en las
                actividades de la vida diaria.
              </p>
            </article>
          </div>
        </section>

        {/* METODOLOGÍA */}
        <section className="bg-white rounded-3xl shadow-xl p-10 mb-12">
          <h2 className="text-3xl font-bold text-blue-900 mb-6">
            ¿Cómo es una intervención de terapia ocupacional?
          </h2>

          <p className="text-gray-700 leading-8 mb-8">
            Sheila, terapeuta ocupacional, realiza una valoración individual
            para conocer las capacidades, dificultades, hábitos y necesidades
            de la persona. A partir de esta información se plantean objetivos
            personalizados y un plan de intervención adaptado.
          </p>

          <div className="grid md:grid-cols-2 gap-8 text-gray-700">
            <ul className="space-y-4">
              <li>✓ Valoración inicial individual.</li>
              <li>✓ Identificación de necesidades y capacidades.</li>
              <li>✓ Definición de objetivos personalizados.</li>
              <li>✓ Seguimiento y adaptación de la intervención.</li>
            </ul>

            <ul className="space-y-4">
              <li>✓ Actividades de estimulación cognitiva.</li>
              <li>✓ Entrenamiento de habilidades funcionales.</li>
              <li>✓ Promoción de la autonomía personal.</li>
              <li>✓ Orientación a familiares y cuidadores.</li>
            </ul>
          </div>
        </section>

        {/* ÁREAS DE INTERVENCIÓN */}
        <section className="bg-blue-900 text-white rounded-3xl shadow-xl p-10 mb-12">
          <h2 className="text-3xl font-bold mb-6">
            ¿En qué situaciones podemos intervenir?
          </h2>

          <p className="text-blue-100 leading-8 mb-6">
            La terapia ocupacional puede adaptarse a distintas situaciones
            relacionadas con el envejecimiento, el deterioro cognitivo y las
            alteraciones neurológicas.
          </p>

          <div className="grid md:grid-cols-2 gap-4 text-lg">
            <p>✔ Envejecimiento saludable.</p>
            <p>✔ Deterioro cognitivo leve.</p>
            <p>✔ Enfermedad de Alzheimer.</p>
            <p>✔ Otras demencias.</p>
            <p>✔ Enfermedad de Parkinson.</p>
            <p>✔ Daño cerebral adquirido.</p>
            <p>✔ Esclerosis múltiple.</p>
            <p>✔ Otras enfermedades neurológicas.</p>
          </div>
        </section>

        {/* ATENCIÓN A DOMICILIO */}
        <section className="bg-white rounded-3xl shadow-xl p-10 mb-12">
          <h2 className="text-3xl font-bold text-blue-900 mb-5">
            Terapia ocupacional a domicilio en Málaga y Axarquía
          </h2>

          <p className="text-gray-700 leading-8 mb-4">
            Para las personas que necesitan o prefieren recibir la intervención
            en su entorno habitual, también ofrecemos atención a domicilio.
            Trabajar en casa permite tener en cuenta las rutinas, los espacios
            y las actividades que forman parte del día a día.
          </p>

          <p className="text-gray-700 leading-8">
            Prestamos atención en Málaga, Nerja y Vélez-Málaga, y puedes
            consultarnos la disponibilidad para otras localidades de la
            Axarquía.
          </p>
        </section>

        {/* PREGUNTAS FRECUENTES */}
        <section className="mb-14">
          <h2 className="text-3xl font-bold text-blue-900 mb-8">
            Preguntas frecuentes sobre terapia ocupacional para mayores
          </h2>

          <div className="space-y-5">
            {faqs.map((faq, index) => (
              <article
                key={index}
                className="bg-white rounded-2xl shadow-md p-6"
              >
                <h3 className="text-lg font-bold text-blue-900 mb-3">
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
            ¿Buscas terapia ocupacional para una persona mayor?
          </h2>

          <p className="text-gray-700 text-lg mb-8 max-w-3xl mx-auto">
            Si necesitas orientación sobre estimulación cognitiva, autonomía
            personal o acompañamiento ante el deterioro cognitivo, contacta
            con Mente Abierta y cuéntanos tu situación.
          </p>

          <Link
            href="/reservas?servicio=estimulacioncognitiva"
            className="inline-block bg-green-600 hover:bg-green-700 text-white text-xl font-bold px-10 py-5 rounded-2xl transition"
          >
            Solicitar una valoración
          </Link>
        </section>

        {/* CONTACTO */}
        <section className="bg-white rounded-3xl shadow-xl p-10">
          <h2 className="text-3xl font-bold text-blue-900 mb-4">
            Contacta con Mente Abierta
          </h2>

          <p className="text-gray-700 text-lg mb-8">
            Si deseas conocer nuestros servicios de terapia ocupacional para
            personas mayores o necesitas información sobre la atención a
            domicilio, estaremos encantados de atenderte.
          </p>

          <ContactForm />
        </section>

      </div>
    </main>
  );
}
