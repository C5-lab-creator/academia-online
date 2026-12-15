
import Link from "next/link";
import { createClient } from "@/lib/server";

export const metadata = {
  title:
    "Colaboraciones Educativas y Profesionales en Málaga y Granada | Mente Abierta",
  description:
    "Mente Abierta colabora con asociaciones, centros educativos, entidades y profesionales de Málaga y Granada. Terapia Ocupacional, neurodesarrollo, talleres, estimulación cognitiva y formación especializada.",
  keywords: [
    "colaboraciones educativas Málaga",
    "colaboraciones educativas Granada",
    "colaboraciones profesionales Málaga",
    "colaboraciones profesionales Granada",
    "Terapia Ocupacional Málaga",
    "Terapia Ocupacional Granada",
    "centros educativos Málaga",
    "centros educativos Granada",
    "talleres de estimulación cognitiva",
    "neurodesarrollo",
    "formación para profesionales",
    "colaboraciones con asociaciones",
    "Mente Abierta",
  ],
  alternates: {
    canonical: "https://academia-menteabierta.com/colaboraciones",
  },
  openGraph: {
    title:
      "Colaboraciones Educativas y Profesionales | Mente Abierta",
    description:
      "Desarrollamos proyectos conjuntos con asociaciones, centros educativos, entidades y profesionales de Málaga y Granada.",
    url: "https://academia-menteabierta.com/colaboraciones",
    siteName: "Mente Abierta",
    locale: "es_ES",
    type: "website",
  },
};

const servicios = [
  "Terapia Ocupacional",
  "Autonomía y actividades de la vida diaria",
  "Estrategias ante desafíos sensoriales",
  "Selectividad alimentaria",
  "Neurodesarrollo",
  "Necesidades educativas especiales",
  "Psicomotricidad",
  "Apoyo educativo y refuerzo",
  "Estimulación cognitiva",
  "Acompañamiento en procesos de deterioro cognitivo",
  "Orientación y apoyo a familias",
  "Rehabilitación y promoción de la autonomía",
];

const talleres = [
  "Estimulación cognitiva",
  "Memoria, atención y funciones ejecutivas",
  "Autonomía y habilidades para la vida diaria",
  "Promoción de la salud y escuela de espalda",
  "Organización y planificación",
  "Neurodesarrollo y necesidades educativas especiales",
  "Formación y orientación para familias",
  "Charlas y formación para profesionales",
  "Actividades educativas y apoyo al aprendizaje",
];

const preguntas = [
  {
    pregunta: "¿Con qué entidades puede colaborar Mente Abierta?",
    respuesta:
      "Colaboramos con asociaciones, centros educativos, entidades sociales, profesionales independientes y otros proyectos relacionados con la educación, la salud, el desarrollo y el bienestar de las personas.",
  },
  {
    pregunta: "¿En qué zonas geográficas trabajáis?",
    respuesta:
      "Desarrollamos colaboraciones en las provincias de Málaga y Granada. También estudiamos proyectos online y modalidades combinadas cuando las características de la actividad lo permiten.",
  },
  {
    pregunta: "¿Qué servicios profesionales ofrecéis?",
    respuesta:
      "Ofrecemos Terapia Ocupacional, apoyo al neurodesarrollo, intervención en dificultades sensoriales, estimulación cognitiva, promoción de la autonomía, apoyo educativo y orientación a familias, entre otros servicios.",
  },
  {
    pregunta: "¿Organizáis talleres y formación para entidades?",
    respuesta:
      "Sí. Diseñamos talleres, charlas y actividades adaptadas a las necesidades de cada entidad, dirigidas a personas usuarias, familias, profesionales y grupos.",
  },
  {
    pregunta: "¿Las colaboraciones pueden ser puntuales?",
    respuesta:
      "Sí. Podemos desarrollar actividades puntuales, talleres específicos, intervenciones periódicas o programas de colaboración continuados.",
  },
  {
    pregunta: "¿Se pueden realizar colaboraciones online?",
    respuesta:
      "Estudiamos diferentes modalidades de colaboración, incluyendo intervenciones presenciales, online o combinadas, según las características del proyecto.",
  },
  {
    pregunta: "¿Cómo puedo proponer una colaboración?",
    respuesta:
      "Puedes contactar con Mente Abierta a través de WhatsApp y explicarnos brevemente tu entidad, las personas con las que trabajas y la propuesta que tienes en mente.",
  },
];

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://academia-menteabierta.com/#organization",
      name: "Mente Abierta",
      url: "https://academia-menteabierta.com/",
      description:
        "Mente Abierta desarrolla servicios educativos y especializados relacionados con Terapia Ocupacional, neurodesarrollo, estimulación cognitiva y apoyo a personas y familias.",
      contactPoint: {
        "@type": "ContactPoint",
        telephone: "+34604332608",
        contactType: "Información y colaboraciones",
        availableLanguage: "Spanish",
      },
    },
    {
      "@type": "Service",
      "@id":
        "https://academia-menteabierta.com/colaboraciones#service",
      name: "Colaboraciones educativas y profesionales",
      serviceType:
        "Colaboraciones con asociaciones, centros educativos, entidades y profesionales",
      description:
        "Desarrollo de proyectos conjuntos, servicios de Terapia Ocupacional, neurodesarrollo, estimulación cognitiva, talleres y formación para entidades y profesionales.",
      url: "https://academia-menteabierta.com/colaboraciones",
      provider: {
        "@id": "https://academia-menteabierta.com/#organization",
      },
      areaServed: [
        {
          "@type": "AdministrativeArea",
          name: "Provincia de Málaga",
        },
        {
          "@type": "AdministrativeArea",
          name: "Provincia de Granada",
        },
      ],
      audience: {
        "@type": "Audience",
        audienceType:
          "Asociaciones, centros educativos, entidades sociales y profesionales",
      },
    },
    {
      "@type": "FAQPage",
      mainEntity: preguntas.map((item) => ({
        "@type": "Question",
        name: item.pregunta,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.respuesta,
        },
      })),
    },
  ],
};

export default async function Colaboraciones() {
  const supabase = await createClient();

  const { data: colaboraciones, error } = await supabase
    .from("collaborations")
    .select("id, nombre, logo_url, activa")
    .eq("activa", true)
    .order("created_at", { ascending: true });

  if (error) {
    console.error("ERROR SUPABASE:", error.message);
  }

  return (
    <main className="min-h-screen overflow-hidden bg-gradient-to-b from-blue-50 via-white to-green-50">

      {/* DATOS ESTRUCTURADOS SEO Y GEO */}

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(
            /</g,
            "\\u003c"
          ),
        }}
      />

      {/* HERO */}

      <section className="relative px-6 pb-20 pt-16 md:pb-24 md:pt-24">
        <div className="mx-auto max-w-7xl">

          <div className="grid items-center gap-12 lg:grid-cols-2">

            <div>

              <span className="mb-6 inline-flex rounded-full bg-green-100 px-5 py-2 text-sm font-semibold text-green-800">
                COLABORACIONES · MENTE ABIERTA
              </span>

              <h1 className="text-4xl font-bold leading-tight tracking-tight text-blue-950 md:text-5xl lg:text-6xl">
                Crecemos cuando{" "}
                <span className="text-green-700">
                  trabajamos juntos
                </span>
              </h1>

              <p className="mt-7 text-lg leading-8 text-gray-600">
                Colaboramos con asociaciones, centros educativos,
                entidades y profesionales para desarrollar proyectos
                educativos, servicios especializados, talleres y
                programas de apoyo adaptados a las necesidades de
                cada colectivo.
              </p>

              <p className="mt-5 text-lg leading-8 text-gray-600">
                Creemos en el trabajo en red, en compartir
                conocimientos y en complementar los recursos
                existentes para ofrecer más oportunidades a las
                personas y sus familias.
              </p>

              <p className="mt-5 text-base leading-7 text-gray-600">
                Desarrollamos colaboraciones con entidades y
                profesionales de Málaga y Granada, así como
                proyectos online que permiten trabajar
                conjuntamente más allá de la ubicación geográfica.
              </p>

              <div className="mt-9 flex flex-wrap gap-4">

                <a
                  href="#contacto"
                  className="rounded-2xl bg-blue-900 px-8 py-4 font-bold text-white shadow-lg transition hover:-translate-y-1 hover:bg-blue-800"
                >
                  Proponer una colaboración
                </a>

                <a
                  href="#servicios"
                  className="rounded-2xl border border-blue-200 bg-white px-8 py-4 font-bold text-blue-900 transition hover:bg-blue-50"
                >
                  Conocer propuestas
                </a>

              </div>

            </div>

            <div className="relative">

              <div className="absolute -right-8 -top-8 h-48 w-48 rounded-full bg-green-100 blur-3xl" />

              <div className="absolute -bottom-8 -left-8 h-48 w-48 rounded-full bg-blue-100 blur-3xl" />

              <div className="relative rounded-[2rem] border border-white bg-white p-5 shadow-2xl md:p-8">

                <div className="rounded-3xl bg-gradient-to-br from-blue-900 to-blue-700 p-8 text-white md:p-10">

                  <div className="mb-8 flex h-16 w-16 items-center justify-center rounded-2xl bg-white/15 text-3xl">
                    🤝
                  </div>

                  <p className="text-sm font-semibold uppercase tracking-widest text-blue-200">
                    Nuestra filosofía
                  </p>

                  <p className="mt-5 leading-7 text-blue-100">
                    No se trata de hacer lo mismo.
                    Se trata de sumar. Unimos conocimientos, experiencia y recursos
                    para construir respuestas más completas y
                    adaptadas a cada persona.
                  </p>

                  <div className="mt-8 grid grid-cols-2 gap-3">

                    {[
                      ["🌱", "Crecimiento"],
                      ["💚", "Compromiso"],
                      ["🧩", "Cooperación"],
                      ["✨", "Oportunidades"],
                    ].map(([icon, title]) => (
                      <div
                        key={title}
                        className="rounded-2xl bg-white/10 p-4"
                      >
                        <p className="text-2xl">{icon}</p>
                        <p className="mt-2 text-sm font-semibold">
                          {title}
                        </p>
                      </div>
                    ))}

                  </div>

                </div>
              </div>
            </div>

          </div>
        </div>
      </section>


      {/* INTRODUCCIÓN */}

      <section className="px-6 py-16">
        <div className="mx-auto max-w-5xl text-center">

          <span className="text-sm font-bold uppercase tracking-widest text-green-700">
            Una forma de trabajar diferente
          </span>

          <h2 className="mt-4 text-3xl font-bold text-blue-950 md:text-4xl">
            Colaboraciones que generan nuevas posibilidades
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-gray-600">
            Cada entidad tiene su propia realidad, sus recursos
            y sus necesidades. Por eso, en Mente Abierta no
            ofrecemos colaboraciones cerradas: escuchamos,
            analizamos cada propuesta y diseñamos conjuntamente
            la forma de aportar valor.
          </p>

          <div className="mt-12 grid gap-6 sm:grid-cols-3">

            {[
              {
                icon: "🎯",
                title: "Adaptación",
                text: "Propuestas diseñadas según las necesidades de cada entidad.",
              },
              {
                icon: "🤝",
                title: "Coordinación",
                text: "Trabajo conjunto con los profesionales y recursos existentes.",
              },
              {
                icon: "🌿",
                title: "Continuidad",
                text: "Desde actividades puntuales hasta proyectos estables.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-3xl border border-gray-100 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="text-4xl">{item.icon}</div>

                <h3 className="mt-5 text-xl font-bold text-blue-950">
                  {item.title}
                </h3>

                <p className="mt-3 leading-7 text-gray-600">
                  {item.text}
                </p>
              </div>
            ))}

          </div>
        </div>
      </section>


      {/* ENTIDADES COLABORADORAS */}

      {colaboraciones && colaboraciones.length > 0 && (
        <section className="px-6 py-16">
          <div className="mx-auto max-w-7xl rounded-[2rem] bg-white px-6 py-12 shadow-lg md:px-12">

            <div className="mx-auto mb-12 max-w-3xl text-center">

              <span className="text-sm font-bold uppercase tracking-widest text-green-700">
                Trabajo en red
              </span>

              <h2 className="mt-4 text-3xl font-bold text-blue-950 md:text-4xl">
                Entidades y profesionales colaboradores
              </h2>

              <p className="mt-5 text-lg leading-8 text-gray-600">
                Creemos en el valor de compartir experiencias,
                conocimientos y recursos. Estas son algunas de
                las entidades y profesionales con los que
                colaboramos.
              </p>

            </div>

            <div className="grid grid-cols-2 items-center gap-5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">

              {colaboraciones.map((item) => (
                <div
                  key={item.id}
                  className="flex min-h-[155px] flex-col items-center justify-center rounded-2xl border border-gray-100 bg-gray-50 p-5 transition hover:-translate-y-1 hover:bg-white hover:shadow-lg"
                >

                  {item.logo_url ? (
                    <img
                      src={item.logo_url}
                      alt={`Logotipo de ${item.nombre}, entidad colaboradora de Mente Abierta`}
                      loading="lazy"
                      className="mb-4 h-24 w-full object-contain"
                    />
                  ) : (
                    <div className="mb-4 flex h-24 w-full items-center justify-center rounded-xl bg-white text-sm text-gray-400">
                      Sin logotipo
                    </div>
                  )}

                  <h3 className="text-center text-sm font-semibold text-gray-800">
                    {item.nombre}
                  </h3>

                </div>
              ))}

            </div>
          </div>
        </section>
      )}


      {/* SERVICIOS */}

      <section id="servicios" className="px-6 py-20">
        <div className="mx-auto max-w-7xl">

          <div className="mx-auto mb-14 max-w-3xl text-center">

            <span className="text-sm font-bold uppercase tracking-widest text-green-700">
              Qué podemos aportar
            </span>

            <h2 className="mt-4 text-3xl font-bold text-blue-950 md:text-4xl">
              Servicios especializados para entidades y profesionales
            </h2>

            <p className="mt-5 text-lg leading-8 text-gray-600">
              Ponemos nuestros conocimientos y experiencia al
              servicio de proyectos que buscan mejorar la autonomía,
              el desarrollo, el aprendizaje y la calidad de vida
              de las personas.
            </p>

          </div>

          <div className="grid gap-8 lg:grid-cols-2">

            <article className="rounded-[2rem] border border-blue-100 bg-white p-8 shadow-lg md:p-10">

              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-100 text-3xl">
                🧠
              </div>

              <h3 className="mt-6 text-2xl font-bold text-blue-950">
                Servicios y apoyo especializado
              </h3>

              <p className="mt-4 leading-7 text-gray-600">
                Podemos colaborar con vuestra entidad mediante
                intervenciones profesionales puntuales o continuadas,
                adaptadas a las características de las personas
                usuarias y a los objetivos del proyecto.
              </p>

              <ul className="mt-7 grid gap-3 sm:grid-cols-2">

                {servicios.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm leading-6 text-gray-700"
                  >
                    <span className="mt-1 font-bold text-green-600">
                      ✓
                    </span>
                    {item}
                  </li>
                ))}

              </ul>

            </article>


            <article className="rounded-[2rem] border border-green-100 bg-white p-8 shadow-lg md:p-10">

              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-green-100 text-3xl">
                🌱
              </div>

              <h3 className="mt-6 text-2xl font-bold text-blue-950">
                Talleres, actividades y formación
              </h3>

              <p className="mt-4 leading-7 text-gray-600">
                Diseñamos experiencias educativas y formativas
                para grupos, familias, profesionales y personas
                usuarias, teniendo en cuenta sus intereses y
                necesidades.
              </p>

              <ul className="mt-7 space-y-4">

                {talleres.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-gray-700"
                  >
                    <span className="mt-1 font-bold text-green-600">
                      ✓
                    </span>
                    <span className="leading-6">{item}</span>
                  </li>
                ))}

              </ul>

              <div className="mt-8 rounded-2xl bg-green-50 p-5">

                <p className="font-semibold text-green-900">
                  Formación adaptada a cada grupo
                </p>

                <p className="mt-2 text-sm leading-6 text-green-800">
                  Podemos adaptar contenidos, duración,
                  metodología y formato a los objetivos
                  de vuestra entidad.
                </p>

              </div>

            </article>

          </div>
        </div>
      </section>


      {/* PROYECTOS */}

      <section className="px-6 py-16">
        <div className="mx-auto max-w-7xl">

          <div className="grid items-center gap-10 rounded-[2rem] bg-blue-950 p-8 text-white shadow-xl md:grid-cols-2 md:p-14">

            <div>

              <span className="text-sm font-bold uppercase tracking-widest text-green-300">
                Construimos juntos
              </span>

              <h2 className="mt-5 text-3xl font-bold leading-tight md:text-4xl">
                Proyectos y colaboraciones a medida
              </h2>

              <p className="mt-6 leading-8 text-blue-100">
                Estamos abiertos a desarrollar iniciativas conjuntas
                con asociaciones, centros educativos, entidades
                sociales y profesionales que compartan nuestra
                preocupación por el desarrollo y el bienestar
                de las personas.
              </p>

              <p className="mt-5 leading-8 text-blue-100">
                Podemos participar en proyectos desde su diseño
                inicial, aportar profesionales especializados o
                desarrollar actividades concretas dentro de
                programas que ya estén en funcionamiento.
              </p>

            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

              {[
                "Programas específicos",
                "Colaboraciones profesionales",
                "Actividades periódicas",
                "Proyectos educativos",
                "Intervenciones puntuales",
                "Formación especializada",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/10 p-5"
                >
                  <span className="text-xl text-green-300">✦</span>
                  <span className="font-semibold">{item}</span>
                </div>
              ))}

            </div>
          </div>
        </div>
      </section>


      {/* MODALIDAD */}

      <section className="px-6 py-16">
        <div className="mx-auto max-w-6xl text-center">

          <h2 className="text-3xl font-bold text-blue-950 md:text-4xl">
            Una colaboración flexible
          </h2>

          <p className="mx-auto mt-5 max-w-3xl text-lg leading-8 text-gray-600">
            Cada proyecto requiere una forma de trabajo diferente.
            Estudiamos la modalidad más adecuada en función de
            los objetivos, las personas participantes y las
            características de cada entidad.
          </p>

          <div className="mt-10 grid gap-6 md:grid-cols-3">

            {[
              {
                icon: "🏢",
                title: "Presencial",
                text: "Actividades e intervenciones en las instalaciones de la entidad o en los espacios acordados.",
              },
              {
                icon: "💻",
                title: "Online",
                text: "Formación, orientación y actividades que puedan desarrollarse a distancia.",
              },
              {
                icon: "🔄",
                title: "Combinada",
                text: "Combinación de actividades presenciales y online según las necesidades del proyecto.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-3xl bg-white p-8 shadow-md transition hover:-translate-y-1 hover:shadow-xl"
              >
                <span className="text-4xl">{item.icon}</span>

                <h3 className="mt-5 text-xl font-bold text-blue-950">
                  {item.title}
                </h3>

                <p className="mt-3 leading-7 text-gray-600">
                  {item.text}
                </p>
              </div>
            ))}

          </div>
        </div>
      </section>


      {/* PREGUNTAS FRECUENTES */}

      <section className="px-6 py-20">
        <div className="mx-auto max-w-4xl">

          <div className="mb-12 text-center">

            <span className="text-sm font-bold uppercase tracking-widest text-green-700">
              Resolvemos tus dudas
            </span>

            <h2 className="mt-4 text-3xl font-bold text-blue-950 md:text-4xl">
              Preguntas frecuentes sobre nuestras colaboraciones
            </h2>

            <p className="mt-5 leading-7 text-gray-600">
              Información sobre los servicios, talleres y proyectos
              que podemos desarrollar junto a otras entidades.
            </p>

          </div>

          <div className="space-y-4">

            {preguntas.map((item) => (
              <details
                key={item.pregunta}
                className="group rounded-2xl border border-gray-100 bg-white p-6 shadow-sm open:shadow-md"
              >

                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-blue-950">

                  <span>{item.pregunta}</span>

                  <span className="text-xl text-green-700 transition group-open:rotate-45">
                    +
                  </span>

                </summary>

                <p className="mt-5 border-t border-gray-100 pt-4 leading-7 text-gray-600">
                  {item.respuesta}
                </p>

              </details>
            ))}

          </div>
        </div>
      </section>


      {/* CTA FINAL */}

      <section id="contacto" className="px-6 pb-20 pt-8">

        <div className="mx-auto max-w-6xl overflow-hidden rounded-[2rem] bg-gradient-to-br from-green-700 to-green-600 px-7 py-14 text-center text-white shadow-xl md:px-16 md:py-20">

          <span className="text-sm font-bold uppercase tracking-widest text-green-100">
            Estamos abiertos a nuevas ideas
          </span>

          <h2 className="mx-auto mt-5 max-w-3xl text-3xl font-bold md:text-5xl">
            ¿Tienes una propuesta de colaboración?
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-green-50">
            Nos encantará conocer vuestra entidad, vuestro
            trabajo y las necesidades de las personas con
            las que colaboráis. Hablemos de cómo podemos
            unir esfuerzos y desarrollar nuevas oportunidades.
          </p>

          <a
            href="https://wa.me/34604332608?text=Hola,%20me%20gustar%C3%ADa%20proponer%20una%20colaboraci%C3%B3n%20con%20Mente%20Abierta."
            target="_blank"
            rel="noopener noreferrer"
            className="mt-9 inline-flex items-center justify-center rounded-2xl bg-white px-9 py-5 text-lg font-bold text-green-800 shadow-lg transition hover:-translate-y-1 hover:bg-green-50"
          >
            Hablemos de una colaboración →
          </a>

          <p className="mt-6 text-sm text-green-100">
            Mente Abierta · Colaboración, compromiso y trabajo en red.
          </p>

        </div>

      </section>

    </main>
  );
}
