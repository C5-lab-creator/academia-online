
import Link from "next/link";
import ContactForm from "./contactForm";


export const metadata = {
  title:
    "Adaptación del Hogar Online | Terapia Ocupacional en España – Mente Abierta",
  description:
    "Asesoramiento online en adaptación del hogar para personas mayores, discapacidad y movilidad reducida. Terapia Ocupacional, accesibilidad en viviendas, adaptación de baños, eliminación de barreras y productos de apoyo en toda España.",
  keywords: [
    "adaptación del hogar online",
    "asesoramiento adaptación del hogar",
    "terapia ocupacional online",
    "adaptaciones del hogar para personas mayores",
    "adaptación de viviendas para personas con discapacidad",
    "accesibilidad en viviendas",
    "adaptación de baños para personas mayores",
    "adaptación del hogar para movilidad reducida",
    "eliminación de barreras arquitectónicas",
    "productos de apoyo para el hogar",
    "prevención de caídas en el domicilio",
    "autonomía personal en el hogar",
    "asesoramiento en accesibilidad doméstica",
    "terapeuta ocupacional asesoramiento online",
    "adaptaciones domiciliarias en España",
    "adaptaciones del hogar para niños con autismo"
  ],
  openGraph: {
    title:
      "Adaptación del Hogar Online | Terapia Ocupacional – Mente Abierta",
    description:
      "Asesoramiento online de Terapia Ocupacional en accesibilidad, adaptación de viviendas, productos de apoyo y eliminación de barreras para mejorar la autonomía y seguridad en el hogar en toda España.",
    type: "website",
    locale: "es_ES",
  },
};

const servicios = [
  {
    icon: "🏠",
    title: "Valoración del entorno doméstico",
    description:
      "Analizamos las características de la vivienda y las actividades cotidianas para identificar barreras y posibles mejoras en la accesibilidad, la movilidad y la seguridad.",
  },
  {
    icon: "♿",
    title: "Productos de apoyo y recomendaciones",
    description:
      "Orientamos sobre productos de apoyo y soluciones que pueden facilitar tareas diarias como el aseo, el vestido, los desplazamientos y las actividades dentro del hogar.",
  },
  {
    icon: "👨‍👩‍👧",
    title: "Asesoramiento familiar y plan personalizado",
    description:
      "Ofrecemos orientación a familiares y cuidadores y elaboramos recomendaciones adaptadas a las necesidades, capacidades y objetivos de cada persona.",
  },
];

export default function AdaptacionesHogar() {
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Adaptaciones del hogar",
    serviceType: "Asesoramiento en accesibilidad y adaptación del entorno doméstico",
    description:
      "Valoración del entorno doméstico y asesoramiento personalizado para favorecer la autonomía, la accesibilidad y la seguridad de personas mayores y personas con discapacidad.",
    provider: {
      "@type": "Organization",
      name: "Mente Abierta Academia",
    },
    audience: {
      "@type": "Audience",
      audienceType:
        "Personas mayores, personas con discapacidad, familiares y cuidadores",
    },
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-blue-50 via-white to-green-50 py-12 px-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(serviceSchema).replace(/</g, "\\u003c"),
        }}
      />

      <div className="max-w-7xl mx-auto">
        {/* CABECERA */}

        <section className="bg-white rounded-3xl shadow-xl p-8 md:p-12 mb-12">
          <div className="max-w-4xl mx-auto text-center">
            <span className="inline-block text-sm font-semibold text-green-700 bg-green-50 px-4 py-2 rounded-full mb-5">
              Terapia Ocupacional
            </span>

            <h1 className="text-3xl md:text-5xl font-bold text-blue-900 mb-6">
              Adaptaciones del hogar para mejorar la autonomía y la seguridad
            </h1>

            <p className="text-gray-700 text-lg leading-8 mb-8">
              El entorno en el que vivimos influye directamente en nuestra
              capacidad para realizar las actividades de la vida diaria.
              Mediante la valoración del hogar y el asesoramiento personalizado,
              ayudamos a identificar barreras y proponer soluciones que
              faciliten la autonomía, la accesibilidad y el bienestar en casa.
            </p>

            <p className="text-gray-700 leading-7 mb-8">
              Este servicio está dirigido a personas mayores, personas con
              discapacidad y familias que desean adaptar su vivienda a sus
              necesidades y circunstancias.
            </p>

            <Link
              href="/reservas?servicio=adaptacioneshogar"
              className="inline-flex items-center justify-center bg-blue-900 hover:bg-blue-700 text-white px-8 py-4 rounded-xl font-semibold transition"
            >
              Solicitar una valoración
            </Link>
          </div>
        </section>

        {/* SERVICIOS */}

        <section className="mb-14" aria-labelledby="servicios-title">
          <div className="text-center mb-8">
            <h2
              id="servicios-title"
              className="text-3xl font-bold text-blue-900 mb-4"
            >
              ¿En qué consiste el servicio?
            </h2>

            <p className="text-gray-700 text-lg leading-7 max-w-3xl mx-auto">
              Estudiamos las necesidades de cada persona y proponemos
              recomendaciones prácticas para que su vivienda responda mejor
              a sus capacidades y actividades cotidianas.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {servicios.map((servicio) => (
              <article
                key={servicio.title}
                className="bg-white rounded-3xl shadow-xl p-8"
              >
                <div
                  className="text-5xl mb-5"
                  aria-hidden="true"
                >
                  {servicio.icon}
                </div>

                <h3 className="text-xl font-bold text-blue-900 mb-4">
                  {servicio.title}
                </h3>

                <p className="text-gray-700 leading-7">
                  {servicio.description}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* EJEMPLOS DE ADAPTACIONES */}

        <section className="bg-white rounded-3xl shadow-xl p-8 md:p-10 mb-12">
          <h2 className="text-3xl font-bold text-blue-900 mb-6">
            ¿Qué aspectos del hogar se pueden mejorar?
          </h2>

          <p className="text-gray-700 leading-7 mb-6">
            Cada vivienda y cada persona presentan necesidades diferentes.
            Algunos aspectos que pueden valorarse durante el asesoramiento son:
          </p>

          <div className="grid md:grid-cols-2 gap-6 text-gray-700">
            <ul className="space-y-4">
              <li>✅ Eliminación o reducción de barreras arquitectónicas.</li>
              <li>✅ Accesibilidad en entradas, pasillos y zonas de paso.</li>
              <li>✅ Seguridad en el baño y otras zonas de riesgo.</li>
              <li>✅ Organización del mobiliario y los espacios de uso diario.</li>
            </ul>

            <ul className="space-y-4">
              <li>✅ Recomendaciones sobre productos de apoyo.</li>
              <li>✅ Adaptación del entorno para facilitar las transferencias.</li>
              <li>✅ Estrategias para favorecer la autonomía personal.</li>
              <li>✅ Orientación a familiares y personas cuidadoras.</li>
            </ul>
          </div>
        </section>

        {/* METODOLOGÍA */}

        <section className="bg-white rounded-3xl shadow-xl p-8 md:p-10 mb-12">
          <h2 className="text-3xl font-bold text-blue-900 mb-8">
            ¿Cómo trabajamos?
          </h2>

          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-xl font-bold text-blue-900 mb-3">
                1. Valoración inicial
              </h3>
              <p className="text-gray-700 leading-7">
                Conocemos las necesidades, capacidades y dificultades de la
                persona, así como las características de su entorno doméstico.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-bold text-blue-900 mb-3">
                2. Identificación de necesidades
              </h3>
              <p className="text-gray-700 leading-7">
                Identificamos las barreras que pueden dificultar las
                actividades cotidianas y los aspectos del hogar que conviene
                mejorar.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-bold text-blue-900 mb-3">
                3. Recomendaciones personalizadas
              </h3>
              <p className="text-gray-700 leading-7">
                Proponemos soluciones y estrategias adaptadas a cada situación,
                teniendo en cuenta las prioridades y posibilidades de la
                persona y su familia.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-bold text-blue-900 mb-3">
                4. Orientación y seguimiento
              </h3>
              <p className="text-gray-700 leading-7">
                Ofrecemos orientación para aplicar las recomendaciones y
                revisar las necesidades que puedan surgir durante el proceso.
              </p>
            </div>
          </div>
        </section>

        {/* CTA */}

        <section className="text-center mb-14 px-4">
          <h2 className="text-3xl font-bold text-blue-900 mb-5">
            Un hogar adaptado puede facilitar el día a día
          </h2>

          <p className="text-gray-700 text-lg leading-7 max-w-3xl mx-auto mb-8">
            Si necesitas orientación para mejorar la accesibilidad y la
            seguridad de una vivienda, podemos ayudarte a valorar las
            necesidades y estudiar posibles soluciones.
          </p>

          <Link
            href="/reservas?servicio=adaptacioneshogar"
            className="inline-flex items-center justify-center bg-green-600 hover:bg-green-700 text-white text-lg font-bold px-10 py-5 rounded-2xl transition"
          >
            Solicitar una valoración
          </Link>
        </section>

        {/* CONTACTO */}

        <section className="bg-white rounded-3xl shadow-xl p-8 md:p-10">
          <h2 className="text-3xl font-bold text-blue-900 mb-4">
            ¿Necesitas más información?
          </h2>

          <p className="text-gray-700 text-lg leading-7 mb-8">
            Si quieres conocer mejor nuestro servicio de adaptación del hogar
            o necesitas asesoramiento sobre accesibilidad, productos de apoyo
            y autonomía personal, ponte en contacto con nosotros. Estaremos
            encantados de escuchar tu caso y orientarte.
          </p>

          <ContactForm />
        </section>
      </div>
    </main>
  );
}
