
import Image from "next/image";
import Link from "next/link";

export const metadata = {
  title: "Nuestro equipo | Terapia Ocupacional y Academia | Mente Abierta",
  description:
    "Conoce a Sheila y Eduardo, profesionales de Mente Abierta. Terapia ocupacional, integración sensorial, estimulación cognitiva, Química y preparación PAU.",
  openGraph: {
    title: "Nuestro equipo | Mente Abierta",
    description:
      "Profesionales de educación y terapia ocupacional. Conoce nuestra formación, experiencia y metodología personalizada.",
    type: "website",
    locale: "es_ES",
  },
};

const team = [
  {
    name: "Sheila",
    image: "/sheila.jpg",
    alt: "Sheila, graduada en Terapia Ocupacional en Mente Abierta",
    role: "Graduada en Terapia Ocupacional",
    specialty: "Formación completa en Integración Sensorial por USC",
    paragraphs: [
      "Soy Sheila, graduada en Terapia Ocupacional y especializada en Integración Sensorial, con formación completa en este ámbito por la University of Southern California (USC)",
      "Cuento con experiencia en diferentes áreas de la Terapia Ocupacional, especialmente en atención temprana, neurodesarrollo, integración sensorial, envejecimiento, demencias y neurorrehabilitación",
      "Mi trabajo se centra en comprender las necesidades de cada persona y diseñar intervenciones individualizadas que favorezcan su autonomía, participación y calidad de vida",
      "En Mente Abierta apuesto por una atención cercana y personalizada, adaptada a cada etapa de la vida y orientada a conseguir objetivos funcionales en el día a día."
    ],
    tags: [
      "Terapia ocupacional",
      "Integración sensorial",
      "Atención temprana",
      "Estimulación cognitiva",
      "Neurorrehabilitación",
    ],
  },
  {
    name: "Eduardo",
    image: "/eduardo.jpeg",
    alt: "Eduardo, graduado en Química y profesor en Mente Abierta",
    role: "Graduado en Química",
    specialty: "Máster en Profesorado · Profesor de Química y Ciencias",
    paragraphs: [
      "Soy Eduardo, graduado en Química y con Máster en Formación del Profesorado. Cuento con más de ocho años de experiencia impartiendo clases de ciencias y ayudando a estudiantes de diferentes niveles a alcanzar sus objetivos académicos.",
      "Estoy especializado en la enseñanza de Química, Física y Matemáticas, especialmente en Bachillerato y en la preparación de las pruebas de acceso a la universidad (PAU).",
      "Mi metodología se basa en explicar los conceptos de forma clara, trabajar los ejercicios paso a paso y ayudar al alumnado a comprender la materia, no solo a memorizar procedimientos.",
      "En Mente Abierta trabajo para que cada estudiante tenga una preparación adaptada a su nivel, sus dificultades y sus objetivos, con especial atención a la preparación de la PAU."
    ],
    tags: [
      "Química",
      "Bachillerato",
      "Universidad",
      "Preparación PAU",
      "Clases online",
    ],
  },
];

// Datos estructurados para facilitar la comprensión de la página
// por parte de buscadores y sistemas de búsqueda con IA.
const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "#organization",
      name: "Mente Abierta Academia",
      description:
        "Proyecto educativo y de atención especializada que une educación y terapia ocupacional.",
      employee: [
        { "@id": "#sheila" },
        { "@id": "#eduardo" },
      ],
    },
    {
      "@type": "Person",
      "@id": "#sheila",
      name: "Sheila",
      jobTitle: "Graduada en Terapia Ocupacional",
      description:
        "Profesional especializada en integración sensorial, atención temprana, estimulación cognitiva y neurorrehabilitación.",
      worksFor: { "@id": "#organization" },
      image: "/sheila.jpg",
    },
    {
      "@type": "Person",
      "@id": "#eduardo",
      name: "Eduardo",
      jobTitle: "Graduado en Química y profesor",
      description:
        "Profesor de Química y Ciencias con experiencia en Bachillerato, Universidad y preparación de la PAU.",
      worksFor: { "@id": "#organization" },
      image: "/eduardo.jpeg",
    },
  ],
};

export default function Equipo() {
  return (
    <main className="min-h-screen bg-[#f6f9f7] text-slate-700">

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />

      {/* CABECERA */}
      <header className="relative overflow-hidden bg-gradient-to-br from-[#eaf3f5] via-white to-[#edf5ec]">
        <div className="absolute -top-32 -right-24 h-80 w-80 rounded-full bg-green-200/30 blur-3xl" />
        <div className="absolute -bottom-32 -left-24 h-80 w-80 rounded-full bg-blue-200/30 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-6 py-20 md:py-28">
          <div className="mx-auto max-w-4xl text-center">

            <span className="mb-6 inline-flex items-center rounded-full border border-green-200 bg-white/80 px-5 py-2 text-sm font-semibold tracking-wide text-green-800 shadow-sm">
              MENTE ABIERTA ACADEMIA
            </span>

            <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-[#173c58] sm:text-5xl md:text-6xl">
              Nuestro equipo de profesionales.
              <span className="block text-[#729d68]">
                Educación y terapia ocupacional.
              </span>
            </h1>

            <div className="mx-auto my-7 h-1 w-20 rounded-full bg-[#91b66c]" />

            <p className="mx-auto max-w-2xl text-lg leading-relaxed text-slate-600 md:text-xl">
              Conoce a los profesionales que forman Mente Abierta.
              Un equipo comprometido con el aprendizaje, el desarrollo
              cognitivo y la atención personalizada en cada etapa de la vida.
            </p>

          </div>
        </div>
      </header>

      {/* QUIÉNES SOMOS */}
      <section
        aria-labelledby="quienes-somos"
        className="mx-auto max-w-6xl px-6 py-16 md:py-20"
      >
        <div className="overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-[0_10px_45px_rgba(30,64,90,0.06)]">

          <div className="grid md:grid-cols-[5px_1fr]">
            <div className="bg-gradient-to-b from-[#719b72] to-[#b4ce8c]" />

            <div className="p-8 md:p-12">

              <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#789b70]">
                Quiénes somos
              </span>

              <h2
                id="quienes-somos"
                className="mb-7 mt-3 text-3xl font-bold text-[#173c58] md:text-4xl"
              >
                Un proyecto que une educación y terapia ocupacional
              </h2>

              <div className="space-y-5 text-base leading-8 text-slate-600 md:text-lg">

                <p>
                  En Mente Abierta creemos que cada persona tiene
                  capacidades, necesidades y objetivos diferentes.
                  Por eso, ofrecemos un acompañamiento personalizado
                  que combina la educación y la terapia ocupacional.
                </p>

                <p>
                  Desde nuestra área académica ayudamos a estudiantes
                  de Bachillerato y Universidad a comprender las materias,
                  reforzar sus conocimientos y preparar sus objetivos
                  académicos, especialmente en Química y preparación PAU.
                </p>

                <p>
                  Desde el área de terapia ocupacional trabajamos
                  el desarrollo, mantenimiento y recuperación de
                  capacidades mediante intervenciones individualizadas,
                  integración sensorial y estimulación cognitiva.
                </p>

                <p>
                  Ofrecemos atención presencial y online, según las
                  características de cada servicio y las necesidades
                  de cada persona.
                </p>

                <p className="font-medium text-[#315c4a]">
                  Nuestro compromiso es ofrecer una atención cercana,
                  profesional y adaptada a cada persona, favoreciendo
                  el aprendizaje, la autonomía y el desarrollo de su potencial.
                </p>

              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/terapiaocupacional"
                  className="rounded-full bg-[#173c58] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#285b60]"
                >
                  Conoce Terapia Ocupacional
                </Link>

                <Link
                  href="/academia"
                  className="rounded-full border border-[#719b72] px-6 py-3 text-sm font-semibold text-[#42684c] transition hover:bg-[#f1f7ed]"
                >
                  Conoce Academia
                </Link>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* PROFESIONALES */}
      <section
        aria-labelledby="equipo-profesional"
        className="mx-auto max-w-7xl px-6 pb-24"
      >

        <div className="mb-12 text-center">

          <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#789b70]">
            Las personas detrás del proyecto
          </span>

          <h2
            id="equipo-profesional"
            className="mt-3 text-3xl font-extrabold text-[#173c58] md:text-4xl"
          >
            Conoce a nuestro equipo
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-slate-500">
            Formación, experiencia y vocación para acompañarte
            en tus objetivos académicos y personales.
          </p>

        </div>

        <div className="grid items-stretch gap-8 lg:grid-cols-2">

          {team.map((person) => (
            <article
              key={person.name}
              className="group flex flex-col overflow-hidden rounded-[2rem] border border-slate-100 bg-white shadow-[0_12px_40px_rgba(30,64,90,0.07)] transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_20px_55px_rgba(30,64,90,0.13)]"
            >

              <div className="h-2 bg-gradient-to-r from-[#719b72] via-[#9dbb83] to-[#d5e6c0]" />

              <div className="flex flex-1 flex-col p-7 sm:p-10">

                <div className="mb-7 flex justify-center">
                  <div className="rounded-[2rem] bg-gradient-to-br from-[#dcebd5] to-[#e2edf3] p-2 shadow-inner">
                    <Image
                      src={person.image}
                      alt={person.alt}
                      width={260}
                      height={260}
                      sizes="(max-width: 640px) 192px, 224px"
                      className="h-48 w-48 rounded-[1.5rem] object-cover sm:h-56 sm:w-56"
                    />
                  </div>
                </div>

                <div className="mb-8 text-center">

                  <h3 className="text-3xl font-extrabold tracking-tight text-[#173c58]">
                    {person.name}
                  </h3>

                  <div className="mx-auto my-4 h-1 w-12 rounded-full bg-[#91b66c]" />

                  <p className="text-lg font-bold text-[#648b65]">
                    {person.role}
                  </p>

                  <p className="mt-2 text-sm leading-relaxed text-slate-500">
                    {person.specialty}
                  </p>

                </div>

                <div className="flex-1 space-y-5 border-t border-slate-100 pt-7">

                  {person.paragraphs.map((paragraph, index) => (
                    <p
                      key={index}
                      className="text-base leading-8 text-slate-600"
                    >
                      {paragraph}
                    </p>
                  ))}

                </div>

                <div className="mt-8 border-t border-slate-100 pt-7">

                  <h4 className="mb-4 text-xs font-bold uppercase tracking-[0.15em] text-slate-400">
                    Áreas de especialización
                  </h4>

                  <div className="flex flex-wrap gap-2">
                    {person.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-[#dcebd5] bg-[#f1f7ed] px-4 py-2 text-sm font-medium text-[#42684c]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                </div>

              </div>
            </article>
          ))}

        </div>
      </section>

      {/* ENLACES A SERVICIOS */}
      <section className="mx-6 mb-12 rounded-3xl bg-gradient-to-r from-[#173c58] to-[#285b60] px-6 py-16 text-center shadow-lg md:mx-auto md:max-w-7xl md:py-20">

        <div className="mx-auto max-w-3xl">

          <p className="mt-6 text-lg leading-relaxed text-white md:text-xl">
            En Mente Abierta creemos en tu potencial.. Educación, terapia ocupacional y atención personalizada
            para ayudarte a avanzar y alcanzar tus objetivos.
          </p>

          <div className="mx-auto mt-8 h-1 w-16 rounded-full bg-[#b3d28b]" />

          <Link
            href="/sesiones"
            className="mt-9 inline-flex rounded-full bg-white px-8 py-4 font-bold text-[#173c58] shadow-md transition hover:-translate-y-1 hover:bg-[#edf5ec]"
          >
            Descubre nuestras sesiones
          </Link>

        </div>
      </section>

    </main>
  );
}
