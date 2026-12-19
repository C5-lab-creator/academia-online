

import Link from "next/link";
import Image from "next/image";
import ContactForm from "./contactForm";

export const metadata = {
  title:
    "Clases de Química Orgánica Universitaria Online | Mente Abierta",
  description:
    "Clases particulares de Química Orgánica I, II y III para universidad y UNED. Aprende mecanismos de reacción, estereoquímica, formulación y síntesis orgánica. Clases online en toda España y presenciales en Málaga.",
  keywords: [
    "clases particulares de química orgánica",
    "clases de química orgánica universitaria",
    "profesor particular de química orgánica",
    "clases de química orgánica online",
    "química orgánica universidad online",
    "clases de química orgánica UNED",
    "preparación exámenes química orgánica",
    "problemas de química orgánica resueltos",
    "mecanismos de reacción química orgánica",
    "estereoquímica universitaria",
    "síntesis orgánica universitaria",
    "formulación orgánica",
    "clases química orgánica Málaga",
    "clases química orgánica Nerja",
    "clases química orgánica Vélez-Málaga",
  ],
};

const servicios = [
  {
    icon: "🧪",
    title: "Clases personalizadas",
    description:
      "Apoyo universitario adaptado a estudiantes de Química, Farmacia, Biología, Medicina y otros grados con asignaturas de Química Orgánica.",
  },
  {
    icon: "📚",
    title: "Preparación de exámenes",
    description:
      "Resolución de problemas, mecanismos de reacción, formulación, nomenclatura y preparación de parciales y exámenes finales.",
  },
  {
    icon: "💻",
    title: "Clases online",
    description:
      "Clases en directo mediante pizarra digital, explicaciones paso a paso y seguimiento personalizado del aprendizaje.",
  },
];

// GRADOS UNIVERSITARIOS RELACIONADOS

const gradosRelacionados = [
  {
    icon: "🧪",
    title: "Química",
    description:
      "Estructura de compuestos orgánicos, mecanismos de reacción, síntesis y reactividad química.",
  },
  {
    icon: "💊",
    title: "Farmacia",
    description:
      "Química Orgánica aplicada a medicamentos, principios activos, grupos funcionales y síntesis de fármacos.",
  },
  {
    icon: "🩺",
    title: "Medicina",
    description:
      "Fundamentos de química orgánica, biomoléculas y estructuras químicas de interés biológico.",
  },
  {
    icon: "🔬",
    title: "Bioquímica",
    description:
      "Estructura y reactividad de biomoléculas, grupos funcionales y transformaciones químicas.",
  },
  {
    icon: "🧬",
    title: "Biotecnología",
    description:
      "Química de biomoléculas, compuestos orgánicos y procesos relacionados con aplicaciones biotecnológicas.",
  },
  {
    icon: "🐾",
    title: "Veterinaria",
    description:
      "Fundamentos de química orgánica relacionados con biomoléculas, metabolismo y procesos biológicos.",
  },
  {
    icon: "🌱",
    title: "Ciencias Ambientales",
    description:
      "Química de compuestos orgánicos, contaminantes, reacciones y procesos químicos ambientales.",
  },
  {
    icon: "⚙️",
    title: "Ingeniería Química",
    description:
      "Reactividad de compuestos orgánicos, transformaciones químicas y fundamentos de síntesis.",
  },
  {
    icon: "🌿",
    title: "Biología",
    description:
      "Química de los seres vivos, estructura molecular y fundamentos químicos de los procesos biológicos.",
  },
];

const contenidos = [
  "Estructura y enlace de los compuestos orgánicos.",
  "Formulación y nomenclatura de compuestos orgánicos.",
  "Estereoquímica e isomería.",
  "Mecanismos de reacción orgánica.",
  "Reacciones de sustitución y eliminación.",
  "Reacciones de adición y oxidación.",
  "Química de grupos funcionales.",
  "Síntesis orgánica y resolución de problemas.",
];

const metodologia = [
  "Explicación clara y estructurada de los conceptos teóricos.",
  "Resolución guiada de ejercicios y problemas universitarios.",
  "Comprensión de los mecanismos de reacción paso a paso.",
  "Preparación específica de parciales y exámenes finales.",
  "Material de apoyo y ejercicios personalizados.",
  "Seguimiento adaptado al ritmo de cada estudiante.",
];

const faqs = [
  {
    question: "¿Ofrecéis clases de Química Orgánica para universidad?",
    answer:
      "Sí. Ofrecemos apoyo en Química Orgánica I, II y III para estudiantes universitarios de diferentes grados, adaptando las clases al temario y nivel de cada estudiante.",
  },
  {
    question: "¿Preparáis asignaturas de Química Orgánica de la UNED?",
    answer:
      "Sí. Podemos trabajar los contenidos de Química Orgánica de la UNED, resolver problemas y preparar los exámenes según el programa de cada asignatura.",
  },
  {
    question: "¿Las clases son online o presenciales?",
    answer:
      "Ofrecemos clases online. Consulta con nosotros las opciones de atención presencial disponibles en Málaga, Nerja y Vélez-Málaga.",
  },
  {
    question: "¿Qué contenidos se trabajan en las clases?",
    answer:
      "Trabajamos formulación, nomenclatura, estereoquímica, mecanismos de reacción, grupos funcionales, reactividad y síntesis orgánica, entre otros contenidos.",
  },
  {
    question: "¿En qué carreras universitarias se estudia Química Orgánica?",
    answer:
      "Química Orgánica aparece en diferentes grados, como Química, Farmacia, Biología, Bioquímica, Biotecnología, Medicina, Veterinaria e Ingeniería Química. Los contenidos y la denominación de las asignaturas dependen de cada universidad.",
  },
];

export default function Universidad() {
  return (
    <main className="min-h-screen bg-[#f6f9f7] text-slate-700">

      {/* HERO */}

      <section className="relative overflow-hidden bg-gradient-to-br from-[#eaf3f5] via-white to-[#edf5ec]">

        <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-green-200/30 blur-3xl" />

        <div className="absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-blue-200/30 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-6 py-16 md:py-24">

          <div className="grid items-center gap-12 md:grid-cols-2">

            <div>

              <span className="inline-flex rounded-full border border-green-200 bg-white/80 px-5 py-2 text-sm font-bold text-green-800">
                CLASES UNIVERSITARIAS · MENTE ABIERTA
              </span>

              <h1 className="mt-7 text-4xl font-extrabold leading-tight tracking-tight text-[#173c58] md:text-5xl">
                Clases particulares de
                <span className="block text-[#729d68]">
                  Química Orgánica
                </span>
                para universidad y UNED
              </h1>

              <div className="my-7 h-1 w-20 rounded-full bg-[#91b66c]" />

              <p className="text-lg leading-8 text-slate-600">
                Aprende a comprender los mecanismos de reacción, la
                estereoquímica y la síntesis orgánica con clases particulares
                adaptadas a tu nivel, grado universitario y necesidades
                académicas.
              </p>

              <p className="mt-4 leading-7 text-slate-600">
                Refuerzo universitario, resolución de ejercicios y
                preparación de exámenes con atención personalizada.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">

                <Link
                  href="/reservas?servicio=quimicaorganica"
                  className="rounded-xl bg-[#173c58] px-8 py-4 font-bold text-white shadow-lg transition hover:-translate-y-1 hover:bg-[#285b60]"
                >
                  Reservar una clase →
                </Link>

                <a
                  href="#contenidos"
                  className="rounded-xl border border-[#173c58]/20 bg-white px-8 py-4 font-semibold text-[#173c58] transition hover:bg-green-50"
                >
                  Ver contenidos
                </a>

              </div>

              <p className="mt-6 text-sm text-slate-500">
                Clases online · Universidad · UNED · Atención personalizada
              </p>

            </div>

            <div className="relative">

              <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-[#dcebd5] to-[#e2edf3] blur-sm" />

              <Image
                src="/quimicaorganica.jpeg"
                alt="Clases particulares de Química Orgánica para estudiantes universitarios"
                width={700}
                height={520}
                priority
                className="relative h-[320px] w-full rounded-[2rem] object-cover shadow-xl md:h-[430px]"
                sizes="(max-width: 768px) 100vw, 50vw"
              />

            </div>

          </div>

        </div>

      </section>

      {/* SERVICIOS */}

      <section className="mx-auto max-w-7xl px-6 py-20">

        <div className="mx-auto mb-12 max-w-3xl text-center">

          <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#789b70]">
            Formación universitaria
          </span>

          <h2 className="mt-3 text-3xl font-extrabold text-[#173c58] md:text-4xl">
            Apoyo personalizado en Química Orgánica
          </h2>

          <p className="mt-5 text-lg leading-8 text-slate-600">
            Te ayudamos a comprender la asignatura, mejorar tu razonamiento
            químico y afrontar los exámenes con mayor seguridad.
          </p>

        </div>

        <div className="grid gap-8 md:grid-cols-3">

          {servicios.map((servicio) => (

            <article
              key={servicio.title}
              className="rounded-3xl border border-slate-100 bg-white p-8 shadow-[0_10px_35px_rgba(30,64,90,0.06)] transition duration-300 hover:-translate-y-2 hover:shadow-xl"
            >

              <div className="mb-5 text-5xl">
                {servicio.icon}
              </div>

              <h3 className="mb-4 text-xl font-bold text-[#173c58]">
                {servicio.title}
              </h3>

              <p className="leading-8 text-slate-600">
                {servicio.description}
              </p>

            </article>

          ))}

        </div>

      </section>

      {/* GRADOS UNIVERSITARIOS RELACIONADOS */}

      <section className="mx-auto max-w-7xl px-6 pb-20">

        <div className="overflow-hidden rounded-[2rem] border border-[#e4ecdf] bg-white p-8 shadow-[0_10px_35px_rgba(30,64,90,0.06)] md:p-12">

          <div className="mx-auto max-w-3xl text-center">

            <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#789b70]">
              Orientación académica
            </span>

            <h2 className="mt-3 text-3xl font-extrabold text-[#173c58] md:text-4xl">
              ¿En qué carreras universitarias se estudia Química Orgánica?
            </h2>

            <p className="mt-5 text-lg leading-8 text-slate-600">
              La Química Orgánica es una asignatura fundamental en numerosos
              grados universitarios relacionados con las ciencias, la salud
              y la investigación. Ofrecemos apoyo académico adaptado a los
              contenidos de cada titulación.
            </p>

          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

            {gradosRelacionados.map((grado) => (

              <article
                key={grado.title}
                className="rounded-3xl border border-[#edf1ee] bg-[#f6f9f7] p-6 transition duration-300 hover:-translate-y-1 hover:bg-[#eff5ed] hover:shadow-md"
              >

                <div className="mb-4 text-4xl">
                  {grado.icon}
                </div>

                <h3 className="mb-3 text-lg font-bold text-[#173c58]">
                  {grado.title}
                </h3>

                <p className="text-sm leading-7 text-slate-600">
                  {grado.description}
                </p>

              </article>

            ))}

          </div>

          <p className="mt-8 text-center text-sm leading-6 text-slate-500">
            También podemos valorar otras titulaciones y asignaturas
            relacionadas. Consulta con nosotros el programa de tu
            universidad para comprobar cómo podemos ayudarte.
          </p>

        </div>

      </section>

      {/* CONTENIDOS */}

      <section
        id="contenidos"
        className="bg-white py-20"
      >

        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 md:grid-cols-2">

          <div>

            <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#789b70]">
              Programa de contenidos
            </span>

            <h2 className="mt-3 text-3xl font-extrabold text-[#173c58] md:text-4xl">
              ¿Qué aprenderás en las clases de Química Orgánica?
            </h2>

            <p className="mt-6 leading-8 text-slate-600">
              Trabajamos los principales bloques de Química Orgánica,
              adaptando las explicaciones y los ejercicios al temario
              de tu universidad o centro de estudios.
            </p>

          </div>

          <div className="rounded-3xl bg-[#f3f7f1] p-8 md:p-10">

            <ul className="space-y-4">

              {contenidos.map((contenido) => (

                <li
                  key={contenido}
                  className="flex items-start gap-3 text-slate-700"
                >

                  <span className="mt-1 font-bold text-[#729d68]">
                    ✓
                  </span>

                  <span className="leading-7">
                    {contenido}
                  </span>

                </li>

              ))}

            </ul>

          </div>

        </div>

      </section>

      {/* METODOLOGÍA */}

      <section className="mx-auto max-w-7xl px-6 py-20">

        <div className="rounded-[2rem] border border-slate-100 bg-white p-8 shadow-sm md:p-12">

          <div className="max-w-3xl">

            <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#789b70]">
              Nuestra metodología
            </span>

            <h2 className="mt-3 text-3xl font-extrabold text-[#173c58] md:text-4xl">
              Aprende Química Orgánica paso a paso
            </h2>

            <p className="mt-5 leading-8 text-slate-600">
              Nuestro enfoque combina comprensión teórica y aplicación
              práctica para que puedas entender por qué se producen las
              reacciones y cómo resolver los ejercicios.
            </p>

          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2">

            {metodologia.map((item, index) => (

              <div
                key={item}
                className="flex gap-4 rounded-2xl bg-[#f6f9f7] p-5"
              >

                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#e1edd9] font-bold text-[#42684c]">
                  {index + 1}
                </span>

                <p className="leading-7 text-slate-700">
                  {item}
                </p>

              </div>

            ))}

          </div>

        </div>

      </section>

      {/* MODALIDADES */}

      <section className="bg-gradient-to-r from-[#173c58] to-[#285b60] py-16 text-white">

        <div className="mx-auto max-w-6xl px-6">

          <div className="mx-auto max-w-3xl text-center">

            <p className="mt-5 text-lg leading-8 text-white/85">
              Elige la modalidad que mejor se adapte a tus necesidades
              académicas y disponibilidad.
            </p>

          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">

            <div className="rounded-2xl border border-white/15 bg-white/10 p-7">

              <div className="mb-4 text-4xl">👤</div>

              <p className="mt-3 leading-7 text-white/80">
                Atención individualizada, resolución de dudas y planificación
                de las clases según tus objetivos.
              </p>

            </div>

            <div className="rounded-2xl border border-white/15 bg-white/10 p-7">

              <div className="mb-4 text-4xl">👥</div>

              <p className="mt-3 leading-7 text-white/80">
                Aprendizaje compartido y resolución de ejercicios en grupos
                reducidos.
              </p>

            </div>

          </div>

          <p className="mt-8 text-center text-sm text-white/75">
            Modalidad online. Consulta disponibilidad y opciones de atención
            presencial en Málaga, Nerja y Vélez-Málaga.
          </p>

        </div>

      </section>

      {/* UBICACIÓN Y SEO LOCAL */}

      <section className="mx-auto max-w-6xl px-6 py-20">

        <div className="rounded-3xl border border-slate-100 bg-white p-8 shadow-sm md:p-10">

          <h2 className="text-2xl font-extrabold text-[#173c58] md:text-3xl">
            Clases de Química Orgánica. Online toda España y presencial en Málaga
          </h2>

          <p className="mt-5 leading-8 text-slate-600">
            En Mente Abierta ofrecemos apoyo académico en Química Orgánica
            mediante clases online y opciones de atención presencial
            disponibles en Málaga, Nerja y Vélez-Málaga. Consulta las
            modalidades y disponibilidad para encontrar la opción que
            mejor se adapte a tus necesidades.
          </p>

        </div>

      </section>

      {/* PREGUNTAS FRECUENTES */}

      <section className="mx-auto max-w-5xl px-6 pb-20">

        <div className="mb-10 text-center">

          <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#789b70]">
            Resolvemos tus dudas
          </span>

          <h2 className="mt-3 text-3xl font-extrabold text-[#173c58] md:text-4xl">
            Preguntas frecuentes sobre Química Orgánica
          </h2>

        </div>

        <div className="space-y-4">

          {faqs.map((faq) => (

            <article
              key={faq.question}
              className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm"
            >

              <h3 className="text-lg font-bold text-[#173c58]">
                {faq.question}
              </h3>

              <p className="mt-3 leading-7 text-slate-600">
                {faq.answer}
              </p>

            </article>

          ))}

        </div>

      </section>

      {/* CTA */}

      <section className="mx-6 mb-16 rounded-[2rem] bg-gradient-to-r from-[#173c58] to-[#285b60] px-6 py-16 text-center shadow-xl md:mx-auto md:max-w-7xl">

        <div className="mx-auto max-w-3xl">


          <p className="mt-5 text-lg leading-8 text-white/85">
            Cuéntanos qué asignatura estás cursando y cuáles son tus
            dificultades. Te ayudaremos a encontrar la mejor opción
            para preparar tus exámenes.
          </p>

          <Link
            href="/reservas?servicio=quimicaorganica"
            className="mt-8 inline-flex rounded-xl bg-[#91b66c] px-10 py-5 text-lg font-bold text-[#173c58] shadow-lg transition hover:-translate-y-1 hover:bg-[#b3d28b]"
          >
            Reservar una clase →
          </Link>

        </div>

      </section>

      {/* CONTACTO */}

      <section className="mx-auto mb-20 max-w-6xl px-6">

        <div className="rounded-3xl border border-slate-100 bg-white p-8 shadow-[0_10px_45px_rgba(30,64,90,0.06)] md:p-12">

          <h2 className="text-3xl font-extrabold text-[#173c58]">
            Solicita información sobre nuestras clases
          </h2>

          <p className="mb-8 mt-4 text-lg leading-8 text-slate-600">
            Si tienes dudas sobre las clases de Química Orgánica, necesitas
            consultar disponibilidad o deseas recibir asesoramiento
            personalizado, estaremos encantados de ayudarte.
          </p>

          <ContactForm />

        </div>

      </section>

    </main>
  );
}
