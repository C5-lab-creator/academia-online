
import Link from "next/link";
import Image from "next/image";
import ContactForm from "./contactForm";

export const metadata = {
  title:
    "Clases de Química Farmacéutica Universitaria Online | Mente Abierta",
  description:
    "Clases particulares de Química Farmacéutica para Farmacia, Química, Medicina, Bioquímica y otras carreras universitarias. Química medicinal, relación estructura-actividad, diseño de fármacos, farmacóforos y preparación de exámenes.",
  keywords: [
    "clases particulares de química farmacéutica",
    "clases de química farmacéutica universitaria",
    "química farmacéutica universidad online",
    "profesor particular de química farmacéutica",
    "química medicinal universitaria",
    "clases de química farmacéutica farmacia",
    "química farmacéutica UNED",
    "preparación exámenes química farmacéutica",
    "relación estructura actividad fármacos",
    "diseño y desarrollo de medicamentos",
    "farmacóforos y receptores",
    "propiedades fisicoquímicas de fármacos",
    "clases química farmacéutica Málaga",
    "clases química farmacéutica Nerja",
    "clases química farmacéutica Vélez-Málaga",
  ],
  openGraph: {
    title: "Clases de Química Farmacéutica | Mente Abierta",
    description:
      "Apoyo universitario en Química Farmacéutica para Farmacia y otras carreras científicas y sanitarias. Clases online y preparación de exámenes.",
    type: "website",
    locale: "es_ES",
  },
};

const servicios = [
  {
    icon: "⚗️",
    title: "Clases personalizadas",
    description:
      "Apoyo universitario adaptado a estudiantes de Farmacia, Química, Medicina, Bioquímica, Biotecnología y otras titulaciones relacionadas con las ciencias de la salud.",
  },
  {
    icon: "📚",
    title: "Preparación de exámenes",
    description:
      "Resolución de problemas, interpretación de estructuras químicas, relación estructura-actividad, ejercicios de química medicinal y preparación de parciales y exámenes finales.",
  },
  {
    icon: "💻",
    title: "Clases online",
    description:
      "Clases en directo mediante pizarra digital, explicaciones paso a paso, resolución de dudas y seguimiento personalizado del aprendizaje.",
  },
];

const contenidos = [
  "Fundamentos de Química Farmacéutica y química medicinal.",
  "Estructura química y clasificación de los fármacos.",
  "Grupos funcionales y propiedades químicas de los medicamentos.",
  "Relación estructura-actividad (SAR).",
  "Relación cuantitativa estructura-actividad (QSAR).",
  "Propiedades fisicoquímicas: solubilidad, lipofilia y pKa.",
  "Estereoquímica y actividad farmacológica.",
  "Interacciones fármaco-receptor y mecanismos de acción.",
  "Farmacóforos y reconocimiento molecular.",
  "Diseño, modificación y optimización de fármacos.",
  "Metabolismo de fármacos y biotransformación.",
  "Profármacos y modificaciones estructurales.",
  "Estrategias de desarrollo de nuevos medicamentos.",
  "Relación entre estructura química y propiedades biológicas.",
  "Resolución de problemas y ejercicios universitarios.",
];

const metodologia = [
  "Explicación clara y estructurada de los fundamentos teóricos.",
  "Interpretación de estructuras químicas y grupos funcionales.",
  "Resolución guiada de ejercicios y problemas universitarios.",
  "Comprensión de la relación estructura-actividad de los fármacos.",
  "Preparación específica de parciales y exámenes finales.",
  "Trabajo con ejercicios, boletines y materiales de cada universidad.",
  "Material de apoyo y ejercicios personalizados.",
  "Seguimiento adaptado al ritmo y necesidades de cada estudiante.",
];

const carreras = [
  {
    icon: "💊",
    title: "Farmacia",
    description:
      "Química Farmacéutica, química medicinal, estructura de medicamentos y diseño de fármacos.",
  },
  {
    icon: "🧪",
    title: "Química",
    description:
      "Química aplicada a los medicamentos, propiedades moleculares, síntesis y reactividad.",
  },
  {
    icon: "🩺",
    title: "Medicina",
    description:
      "Fundamentos químicos de los medicamentos, estructuras moleculares y mecanismos de acción.",
  },
  {
    icon: "🔬",
    title: "Bioquímica",
    description:
      "Interacción entre moléculas, receptores biológicos y actividad de los compuestos bioactivos.",
  },
  {
    icon: "🧬",
    title: "Biotecnología",
    description:
      "Diseño de moléculas bioactivas, desarrollo de fármacos y aplicaciones biotecnológicas.",
  },
  {
    icon: "🧫",
    title: "Otras ciencias de la salud",
    description:
      "Apoyo en asignaturas relacionadas con química medicinal y fundamentos químicos de los medicamentos.",
  },
];

const faqs = [
  {
    question:
      "¿Ofrecéis clases de Química Farmacéutica para universidad?",
    answer:
      "Sí. Ofrecemos clases particulares de Química Farmacéutica adaptadas al temario de cada universidad y a las necesidades de cada estudiante.",
  },
  {
    question:
      "¿Para qué carreras universitarias ofrecéis clases?",
    answer:
      "Principalmente para estudiantes de Farmacia, aunque también podemos trabajar contenidos relacionados con Química Farmacéutica para estudiantes de Química, Medicina, Bioquímica, Biotecnología y otras titulaciones científicas y sanitarias.",
  },
  {
    question:
      "¿Preparáis asignaturas de Química Farmacéutica de la UNED?",
    answer:
      "Sí. Podemos trabajar los contenidos de las asignaturas de Química Farmacéutica de la UNED, resolver ejercicios y preparar exámenes según el programa correspondiente.",
  },
  {
    question:
      "¿Qué contenidos se trabajan en las clases?",
    answer:
      "Trabajamos química medicinal, estructura de fármacos, relación estructura-actividad, propiedades fisicoquímicas, estereoquímica, farmacóforos, interacciones fármaco-receptor y diseño de medicamentos, entre otros contenidos.",
  },
  {
    question:
      "¿Las clases son online o presenciales?",
    answer:
      "Ofrecemos clases online y opciones de atención presencial en Málaga, Nerja y Vélez-Málaga, según disponibilidad.",
  },
  {
    question:
      "¿Puedo preparar un examen aunque tenga dificultades con la teoría?",
    answer:
      "Sí. Podemos comenzar reforzando los conceptos fundamentales y continuar con ejercicios, problemas y modelos de examen adaptados al nivel de la asignatura.",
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
                  Química Farmacéutica
                </span>
                para universidad y UNED
              </h1>

              <div className="my-7 h-1 w-20 rounded-full bg-[#91b66c]" />

              <p className="text-lg leading-8 text-slate-600">
                Aprende a comprender la estructura química de los
                medicamentos, la relación estructura-actividad,
                los mecanismos de acción y los fundamentos de la
                química medicinal mediante clases particulares
                adaptadas a tu grado universitario.
              </p>

              <p className="mt-4 leading-7 text-slate-600">
                Ofrecemos apoyo para estudiantes de Farmacia,
                Química, Medicina, Bioquímica, Biotecnología
                y otras titulaciones relacionadas con las ciencias
                químicas y sanitarias.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">

                <Link
                  href="/reservas?servicio=quimicafarmaceutica"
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
                Clases online · Universidad · UNED · Farmacia ·
                Medicina · Química
              </p>

            </div>

            <div className="relative">

              <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-[#dcebd5] to-[#e2edf3] blur-sm" />

              <Image
                src="/quimicafarmaceutica.jpeg"
                alt="Clases particulares de Química Farmacéutica y química medicinal para universidad"
                width={700}
                height={520}
                priority
                sizes="(max-width: 768px) 100vw, 50vw"
                className="relative h-[320px] w-full rounded-[2rem] object-cover shadow-xl md:h-[430px]"
              />

            </div>

          </div>

        </div>

      </section>

      {/* INTRODUCCIÓN */}

      <section className="mx-auto max-w-6xl px-6 py-16">

        <div className="mx-auto max-w-4xl text-center">

          <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#789b70]">
            Apoyo universitario especializado
          </span>

          <h2 className="mt-3 text-3xl font-extrabold text-[#173c58] md:text-4xl">
            Comprende la Química Farmacéutica y aprende a resolver sus ejercicios
          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-600">
            La Química Farmacéutica conecta los conocimientos de
            química orgánica, bioquímica y farmacología para estudiar
            cómo la estructura molecular de los compuestos influye
            en su actividad biológica y terapéutica.
            En nuestras clases combinamos la explicación de los
            fundamentos teóricos con la interpretación de estructuras,
            el razonamiento químico y la resolución de problemas.
          </p>

        </div>

      </section>

      {/* SERVICIOS */}

      <section className="mx-auto max-w-7xl px-6 py-16">

        <div className="mx-auto mb-12 max-w-3xl text-center">

          <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#789b70]">
            Formación universitaria
          </span>

          <h2 className="mt-3 text-3xl font-extrabold text-[#173c58] md:text-4xl">
            Apoyo personalizado en Química Farmacéutica
          </h2>

          <p className="mt-5 text-lg leading-8 text-slate-600">
            Te ayudamos a comprender la asignatura, mejorar tu
            razonamiento químico y afrontar los exámenes con
            mayor seguridad.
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

      {/* CARRERAS UNIVERSITARIAS */}

      <section className="bg-white py-20">

        <div className="mx-auto max-w-7xl px-6">

          <div className="mx-auto mb-12 max-w-3xl text-center">

            <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#789b70]">
              Carreras universitarias
            </span>

            <h2 className="mt-3 text-3xl font-extrabold text-[#173c58] md:text-4xl">
              ¿Para qué grados universitarios ofrecemos clases?
            </h2>

            <p className="mt-5 text-lg leading-8 text-slate-600">
              Adaptamos las clases de Química Farmacéutica a
              diferentes titulaciones universitarias que incluyen
              contenidos de química medicinal, medicamentos y
              compuestos bioactivos.
            </p>

          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

            {carreras.map((carrera) => (

              <article
                key={carrera.title}
                className="rounded-3xl border border-slate-100 bg-[#f6f9f7] p-7 transition hover:-translate-y-1 hover:shadow-lg"
              >

                <div className="mb-4 text-4xl">
                  {carrera.icon}
                </div>

                <h3 className="mb-3 text-xl font-bold text-[#173c58]">
                  {carrera.title}
                </h3>

                <p className="leading-7 text-slate-600">
                  {carrera.description}
                </p>

              </article>

            ))}

          </div>

          <p className="mx-auto mt-8 max-w-4xl text-center text-sm leading-7 text-slate-500">
            También podemos valorar otras titulaciones y asignaturas
            relacionadas. Consulta con nosotros el programa de tu
            universidad para comprobar cómo podemos ayudarte.
          </p>

        </div>

      </section>

      {/* CONTENIDOS */}

      <section
        id="contenidos"
        className="bg-[#f6f9f7] py-20"
      >

        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 md:grid-cols-2">

          <div>

            <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#789b70]">
              Programa de contenidos
            </span>

            <h2 className="mt-3 text-3xl font-extrabold text-[#173c58] md:text-4xl">
              ¿Qué aprenderás en las clases de Química Farmacéutica?
            </h2>

            <p className="mt-6 leading-8 text-slate-600">
              Trabajamos los principales bloques de Química
              Farmacéutica y química medicinal, adaptando las
              explicaciones, los ejercicios y la profundidad
              de los contenidos al temario de tu universidad.
            </p>

            <p className="mt-4 leading-8 text-slate-600">
              Podemos reforzar tanto los fundamentos teóricos
              como la interpretación de estructuras moleculares,
              las relaciones entre estructura y actividad y
              los problemas habituales de evaluación.
            </p>

          </div>

          <div className="rounded-3xl bg-white p-8 shadow-sm md:p-10">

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
              Aprende Química Farmacéutica paso a paso
            </h2>

            <p className="mt-5 leading-8 text-slate-600">
              Nuestro enfoque combina comprensión teórica y
              aplicación práctica para que puedas interpretar
              las estructuras químicas, entender las propiedades
              de los fármacos y resolver los ejercicios de la
              asignatura.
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

            <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#b8d69c]">
              Modalidades
            </span>

            <p className="mt-5 text-lg leading-8 text-white/85">
              Adaptamos las clases a tu disponibilidad y a tus
              necesidades académicas.
            </p>

          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">

            <div className="rounded-2xl border border-white/15 bg-white/10 p-7">

              <div className="mb-4 text-4xl">👤</div>

              <p className="mt-3 leading-7 text-white/80">
                Atención individualizada, resolución de dudas
                y planificación de las sesiones según tus
                objetivos y dificultades.
              </p>

            </div>

            <div className="rounded-2xl border border-white/15 bg-white/10 p-7">

              <div className="mb-4 text-4xl">👥</div>


              <p className="mt-3 leading-7 text-white/80">
                Aprendizaje compartido, explicación de conceptos
                y resolución de ejercicios en grupos.
              </p>

            </div>

          </div>

          <p className="mt-8 text-center text-sm text-white/75">
            Modalidad online. Consulta disponibilidad y opciones
            de atención presencial en Málaga, Nerja y Vélez-Málaga.
          </p>

        </div>

      </section>

      {/* UBICACIÓN */}

      <section className="mx-auto max-w-6xl px-6 py-20">

        <div className="rounded-3xl border border-slate-100 bg-white p-8 shadow-sm md:p-10">

          <h2 className="text-2xl font-extrabold text-[#173c58] md:text-3xl">
            Clases de Química Farmacéutica presenciales en Málaga y modalidad online en toda España
          </h2>

          <p className="mt-5 leading-8 text-slate-600">
            En Mente Abierta ofrecemos apoyo académico en Química
            Farmacéutica mediante clases online para estudiantes
            de toda España y opciones de atención presencial
            disponibles en Málaga, Nerja y Vélez-Málaga.
            Si estudias Farmacia, Química, Medicina, Bioquímica
            o Biotecnología, puedes consultarnos sobre el apoyo
            que necesitas en tu asignatura.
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
            Preguntas frecuentes sobre Química Farmacéutica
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

          <h2 className="text-3xl font-extrabold text-white md:text-4xl">
            ¿Necesitas ayuda con Química Farmacéutica?
          </h2>

          <p className="mt-5 text-lg leading-8 text-white/85">
            Cuéntanos qué asignatura estás cursando, en qué grado
            universitario estudias y cuáles son tus dificultades.
            Te ayudaremos a encontrar la mejor opción para preparar
            tus exámenes.
          </p>

          <Link
            href="/reservas?servicio=quimicafarmaceutica"
            className="mt-8 inline-flex rounded-xl bg-[#91b66c] px-10 py-5 text-lg font-bold text-[#173c58] shadow-lg transition hover:-translate-y-1 hover:bg-[#b3d28b]"
          >
            Reservar una clase →
          </Link>

        </div>

      </section>

      {/* CONTACTO */}

      <section className="mx-auto mb-20 max-w-6xl px-6">

        <div className="rounded-3xl border border-slate-100 bg-white p-8 shadow-[0_10px_45px_rgba(30,64,90,0.06)] md:p-12">

          <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#789b70]">
            Contacta con nosotros
          </span>

          <h2 className="mt-3 text-3xl font-extrabold text-[#173c58]">
            Solicita información sobre nuestras clases
          </h2>

          <p className="mb-8 mt-4 text-lg leading-8 text-slate-600">
            Si tienes dudas sobre las clases de Química
            Farmacéutica, necesitas consultar disponibilidad
            o deseas recibir asesoramiento personalizado,
            estaremos encantados de ayudarte.
          </p>

          <ContactForm />

        </div>

      </section>

    </main>
  );
}
