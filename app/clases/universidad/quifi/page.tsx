

import Link from "next/link";
import Image from "next/image";
import ContactForm from "./contactForm";

export const metadata = {
  title:
    "Clases de Química Física para Universidad y UNED | Mente Abierta",
  description:
    "Clases particulares de Química Física para universidad y UNED. Refuerzo de termodinámica, cinética química, equilibrio químico, electroquímica y mecánica cuántica. Clases online en toda España y presenciales en Málaga.",
  keywords: [
    "clases particulares de química física",
    "clases de química física universitaria",
    "química física universidad online",
    "profesor particular de química física",
    "clases particulares química física online",
    "clases de química física UNED",
    "preparación exámenes química física",
    "problemas de química física resueltos",
    "termodinámica química universitaria",
    "cinética química universitaria",
    "equilibrio químico universidad",
    "electroquímica universitaria",
    "mecánica cuántica química",
    "clases química física Málaga",
    "clases química física Nerja",
    "clases química física Vélez-Málaga",
  ],
};

const grados = [
  "Grado en Química",
  "Grado en Ingeniería Química",
  "Grado en Bioquímica",
  "Grado en Farmacia",
  "Grado en Biotecnología",
  "Grado en Física",
  "Grado en Biología",
  "Grado en Ciencias Ambientales",
  "Grado en Ciencia y Tecnología de los Alimentos",
  "Grado en Ingeniería de Materiales",
  "Grado en Nanociencia y Nanotecnología",
  "Grado en Ciencias del Mar",
];

const contenidos = [
  {
    icon: "🌡️",
    title: "Termodinámica química",
    description:
      "Estudio de la energía y de los cambios que experimentan los sistemas químicos, así como de los criterios que permiten analizar la espontaneidad de los procesos.",
    temas: [
      "Sistemas termodinámicos y variables de estado.",
      "Trabajo, calor y primer principio de la termodinámica.",
      "Entalpía y capacidad calorífica.",
      "Entropía y segundo principio de la termodinámica.",
      "Energía libre de Gibbs y espontaneidad.",
      "Ciclos termodinámicos y aplicaciones químicas.",
    ],
  },
  {
    icon: "⚗️",
    title: "Cinética química",
    description:
      "Análisis de la velocidad de las reacciones químicas y de los factores que influyen en los mecanismos de reacción.",
    temas: [
      "Velocidad de reacción y ecuaciones cinéticas.",
      "Órdenes de reacción y constantes cinéticas.",
      "Integración de leyes de velocidad.",
      "Vida media y tiempo de reacción.",
      "Energía de activación y ecuación de Arrhenius.",
      "Mecanismos de reacción y etapas elementales.",
      "Catálisis homogénea y heterogénea.",
    ],
  },
  {
    icon: "⚖️",
    title: "Equilibrio químico",
    description:
      "Comprensión de los sistemas en equilibrio y resolución de problemas relacionados con la composición y evolución de las reacciones.",
    temas: [
      "Constantes de equilibrio Kc y Kp.",
      "Cociente de reacción.",
      "Relación entre energía libre y equilibrio.",
      "Principio de Le Châtelier.",
      "Equilibrios homogéneos y heterogéneos.",
      "Influencia de la temperatura y la presión.",
    ],
  },
  {
    icon: "🔋",
    title: "Electroquímica",
    description:
      "Estudio de las transformaciones químicas asociadas a la transferencia de electrones y de su relación con la energía eléctrica.",
    temas: [
      "Reacciones de oxidación-reducción.",
      "Ajuste de reacciones redox.",
      "Potenciales estándar de electrodo.",
      "Pilas electroquímicas y fuerza electromotriz.",
      "Ecuación de Nernst.",
      "Electrólisis y leyes de Faraday.",
      "Relación entre electroquímica y termodinámica.",
    ],
  },
  {
    icon: "🔬",
    title: "Fundamentos de mecánica cuántica",
    description:
      "Introducción a los principios cuánticos necesarios para describir el comportamiento de partículas y sistemas a escala microscópica.",
    temas: [
      "Cuantización de la energía.",
      "Dualidad onda-partícula.",
      "Ecuación de Schrödinger.",
      "Función de onda y densidad de probabilidad.",
      "Operadores y valores propios.",
      "Partícula en una caja y oscilador armónico.",
    ],
  },
  {
    icon: "📐",
    title: "Estructura atómica y molecular",
    description:
      "Aplicación de los principios cuánticos al estudio de átomos, moléculas y sus propiedades.",
    temas: [
      "Átomo de hidrógeno y orbitales atómicos.",
      "Números cuánticos y niveles energéticos.",
      "Configuración electrónica.",
      "Enlace químico desde la perspectiva cuántica.",
      "Orbitales moleculares.",
      "Espectros atómicos y moleculares.",
    ],
  },
  {
    icon: "💧",
    title: "Disoluciones y propiedades coligativas",
    description:
      "Estudio de las propiedades físicas de las disoluciones y de los fenómenos relacionados con la concentración y la actividad química.",
    temas: [
      "Concentración y composición de disoluciones.",
      "Potencial químico y actividad.",
      "Presión de vapor y ley de Raoult.",
      "Propiedades coligativas.",
      "Descenso crioscópico y aumento ebulloscópico.",
      "Presión osmótica.",
    ],
  },
  {
    icon: "📊",
    title: "Equilibrios de fases",
    description:
      "Análisis de los cambios de fase y de las condiciones de equilibrio entre diferentes estados de la materia.",
    temas: [
      "Diagramas de fases.",
      "Regla de las fases de Gibbs.",
      "Ecuación de Clapeyron y Clausius-Clapeyron.",
      "Equilibrio líquido-vapor.",
      "Transiciones de fase.",
      "Diagramas de fases de sustancias puras.",
    ],
  },
  {
    icon: "📝",
    title: "Problemas y preparación de exámenes",
    description:
      "Aplicación de los conocimientos teóricos mediante ejercicios numéricos, razonamiento matemático y resolución de modelos de examen.",
    temas: [
      "Problemas de termodinámica y equilibrio.",
      "Ejercicios de cinética química.",
      "Cálculos electroquímicos.",
      "Resolución de problemas de mecánica cuántica.",
      "Interpretación de gráficas y resultados.",
      "Preparación de parciales y exámenes finales.",
    ],
  },
];

export default function Universidad() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-[#f0f6fa] via-white to-[#f1f7ef]">

      {/* HERO */}

      <section className="px-6 pt-12 pb-16">
        <div className="max-w-7xl mx-auto">

          <div className="relative overflow-hidden bg-white rounded-[2rem] shadow-xl border border-slate-100">

            <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-[#173c58] via-[#729d68] to-[#b4cf91]" />

            <div className="grid md:grid-cols-2 gap-10 items-center p-8 md:p-12">

              <div>

                <span className="inline-flex rounded-full bg-green-50 border border-green-100 px-4 py-2 text-sm font-bold text-green-800 mb-6">
                  MENTE ABIERTA ACADEMIA
                </span>

                <h1 className="text-4xl md:text-5xl font-extrabold leading-tight text-[#173c58] mb-6">
                  Clases particulares de
                  <span className="block text-[#729d68]">
                    Química Física
                  </span>
                  para Universidad y UNED
                </h1>

                <p className="text-lg text-slate-600 leading-8 mb-6">
                  ¿Necesitas ayuda con Química Física? En Mente Abierta
                  ofrecemos clases particulares para estudiantes
                  universitarios, adaptadas a las asignaturas de cada
                  grado y a las necesidades de cada estudiante.
                </p>

                <p className="text-base text-slate-600 leading-8 mb-8">
                  Trabajamos la comprensión de los principios
                  fisicoquímicos, la resolución de problemas y la
                  preparación de exámenes mediante explicaciones
                  claras y una metodología práctica y personalizada.
                </p>

                <div className="flex flex-col sm:flex-row gap-4">

                  <Link
                    href="/reservas?servicio=quimicafisica"
                    className="inline-flex justify-center items-center bg-[#173c58] hover:bg-[#285b60] text-white px-8 py-4 rounded-xl font-bold transition shadow-lg"
                  >
                    Reservar una clase
                  </Link>

                  <Link
                    href="#contacto"
                    className="inline-flex justify-center items-center border-2 border-[#729d68] text-[#42684c] hover:bg-green-50 px-8 py-4 rounded-xl font-bold transition"
                  >
                    Solicitar información
                  </Link>

                </div>

              </div>

              <div className="relative">

                <div className="absolute -inset-4 bg-gradient-to-br from-green-100 to-blue-100 rounded-[2rem] blur-xl opacity-70" />

                <Image
                  src="/quimicafisica.jpeg"
                  alt="Clases particulares de Química Física para estudiantes universitarios"
                  width={700}
                  height={520}
                  priority
                  className="relative w-full h-[300px] md:h-[420px] object-cover rounded-[1.5rem] shadow-xl"
                />

              </div>

            </div>
          </div>
        </div>
      </section>

      {/* INTRODUCCIÓN */}

      <section className="max-w-6xl mx-auto px-6 py-10">

        <div className="max-w-4xl mx-auto text-center">

          <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#729d68]">
            Apoyo universitario especializado
          </span>

          <h2 className="text-3xl md:text-4xl font-extrabold text-[#173c58] mt-4 mb-6">
            Aprende Química Física con una metodología adaptada a ti
          </h2>

          <p className="text-lg text-slate-600 leading-8">
            La Química Física requiere comprender conceptos teóricos
            y saber aplicarlos a problemas y ejercicios. Por eso,
            nuestras clases combinan explicaciones paso a paso,
            razonamiento matemático y resolución práctica de ejercicios
            para ayudarte a avanzar con seguridad durante el curso.
          </p>

        </div>

      </section>



{/* GRADOS UNIVERSITARIOS RELACIONADOS */}

<section className="max-w-7xl mx-auto px-6 py-12">

  <div className="bg-white rounded-[2rem] shadow-lg border border-slate-100 p-8 md:p-12">

    <div className="text-center mb-10">

      <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#729d68]">
        Titulaciones universitarias
      </span>

      <h2 className="text-3xl md:text-4xl font-extrabold text-[#173c58] mt-4 mb-5">
        ¿En qué carreras universitarias se estudia Química Física?
      </h2>

      <p className="text-lg text-slate-600 leading-8 max-w-3xl mx-auto">
        La Química Física está presente en diferentes grados universitarios
        de ciencias, ingeniería y ciencias de la salud. Estos son algunos
        de los estudios en los que se trabajan sus fundamentos y aplicaciones.
      </p>

    </div>

    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">

      {[
        {
          icon: "🧪",
          title: "Química",
          description:
            "Termodinámica, cinética química, equilibrio, electroquímica y fundamentos de estructura molecular."
        },
        {
          icon: "💊",
          title: "Farmacia",
          description:
            "Fundamentos fisicoquímicos de medicamentos, disoluciones, equilibrio y propiedades de la materia."
        },
        {
          icon: "⚛️",
          title: "Física",
          description:
            "Principios de mecánica cuántica, termodinámica, estructura atómica e interacción entre partículas."
        },
        {
          icon: "🔬",
          title: "Bioquímica",
          description:
            "Termodinámica de procesos biológicos, equilibrio químico y fundamentos energéticos de las biomoléculas."
        },
        {
          icon: "🧬",
          title: "Biotecnología",
          description:
            "Cinética de procesos, equilibrio químico y principios fisicoquímicos aplicados a sistemas biológicos."
        },
        {
          icon: "⚗️",
          title: "Ingeniería Química",
          description:
            "Termodinámica aplicada, equilibrio de fases, cinética de reacciones y procesos químicos."
        },
        {
          icon: "🌱",
          title: "Ciencias Ambientales",
          description:
            "Equilibrios químicos, propiedades de disoluciones y procesos fisicoquímicos en el medio ambiente."
        },
        {
          icon: "🩺",
          title: "Medicina",
          description:
            "Fundamentos fisicoquímicos de procesos biológicos, disoluciones y equilibrio ácido-base."
        },
        {
          icon: "🐾",
          title: "Veterinaria",
          description:
            "Principios de química, termodinámica y equilibrio aplicados a sistemas biológicos."
        },
        {
          icon: "🥼",
          title: "Ciencia y Tecnología de los Alimentos",
          description:
            "Propiedades fisicoquímicas de los alimentos, equilibrio de fases y fenómenos de transferencia."
        },
        {
          icon: "🔩",
          title: "Ingeniería de Materiales",
          description:
            "Termodinámica de materiales, diagramas de fases y transformaciones fisicoquímicas."
        },
        {
          icon: "🌊",
          title: "Ciencias del Mar",
          description:
            "Equilibrios químicos en medios acuáticos, propiedades de disoluciones y procesos termodinámicos."
        }
      ].map((grado) => (

        <article
          key={grado.title}
          className="rounded-3xl bg-[#f5f8f7] border border-slate-100 p-6 hover:shadow-md hover:-translate-y-1 transition duration-300"
        >

          <div className="text-3xl mb-4">
            {grado.icon}
          </div>

          <h3 className="text-base font-bold text-[#173c58] mb-3">
            {grado.title}
          </h3>

          <p className="text-sm text-slate-600 leading-6">
            {grado.description}
          </p>

        </article>

      ))}

    </div>

    <p className="text-sm text-slate-500 text-center mt-8 leading-6">
      Los contenidos y la denominación de las asignaturas pueden variar
      según la universidad y el plan de estudios de cada titulación.
    </p>

  </div>

</section>



      {/* CONTENIDOS AMPLIADOS */}

      <section className="max-w-7xl mx-auto px-6 py-16">

        <div className="text-center mb-12">

          <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#729d68]">
            Contenidos
          </span>

          <h2 className="text-3xl md:text-4xl font-extrabold text-[#173c58] mt-3">
            ¿Qué trabajamos en las clases de Química Física?
          </h2>

          <p className="text-slate-600 text-lg mt-4 max-w-3xl mx-auto">
            Adaptamos las sesiones al temario de tu asignatura,
            grado universitario y necesidades académicas. Reforzamos
            tanto la comprensión de los fundamentos teóricos como
            su aplicación en problemas y ejercicios.
          </p>

        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

          {contenidos.map((item) => (

            <article
              key={item.title}
              className="bg-white rounded-3xl p-8 border border-slate-100 shadow-md hover:shadow-xl hover:-translate-y-1 transition duration-300"
            >

              <div className="text-4xl mb-5">
                {item.icon}
              </div>

              <h3 className="text-xl font-bold text-[#173c58] mb-4">
                {item.title}
              </h3>

              <p className="text-slate-600 leading-7 mb-5">
                {item.description}
              </p>

              <ul className="space-y-3 text-slate-600">

                {item.temas.map((tema) => (
                  <li key={tema} className="flex gap-2 leading-6">
                    <span className="text-[#729d68] font-bold">✓</span>
                    <span>{tema}</span>
                  </li>
                ))}

              </ul>

            </article>

          ))}

        </div>

      </section>

      {/* QUÉ OFRECEMOS */}

      <section className="bg-white py-16">

        <div className="max-w-7xl mx-auto px-6">

          <div className="text-center mb-12">

            <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#729d68]">
              Nuestros servicios
            </span>

            <h2 className="text-3xl md:text-4xl font-extrabold text-[#173c58] mt-3">
              Clases particulares de Química Física
            </h2>

          </div>

          <div className="grid md:grid-cols-3 gap-8">

            <article className="rounded-3xl bg-[#f5f8fa] p-8 border border-slate-100">

              <div className="text-5xl mb-5">🎓</div>

              <h3 className="text-xl font-bold text-[#173c58] mb-4">
                Clases personalizadas
              </h3>

              <p className="text-slate-600 leading-7">
                Apoyo para estudiantes de Química, Farmacia,
                Ingeniería y otros grados universitarios que
                incluyan asignaturas de Química Física.
              </p>

            </article>

            <article className="rounded-3xl bg-[#f5f8fa] p-8 border border-slate-100">

              <div className="text-5xl mb-5">📝</div>

              <h3 className="text-xl font-bold text-[#173c58] mb-4">
                Preparación de exámenes
              </h3>

              <p className="text-slate-600 leading-7">
                Resolución de ejercicios, preparación de parciales,
                exámenes finales y repaso de los conceptos
                fundamentales de cada asignatura.
              </p>

            </article>

            <article className="rounded-3xl bg-[#f5f8fa] p-8 border border-slate-100">

              <div className="text-5xl mb-5">💻</div>

              <h3 className="text-xl font-bold text-[#173c58] mb-4">
                Clases online
              </h3>

              <p className="text-slate-600 leading-7">
                Sesiones en directo mediante pizarra digital,
                con explicaciones personalizadas y material
                de apoyo para facilitar el aprendizaje.
              </p>

            </article>

          </div>

        </div>

      </section>

      {/* METODOLOGÍA */}

      <section className="max-w-7xl mx-auto px-6 py-16">

        <div className="bg-white rounded-[2rem] shadow-lg border border-slate-100 p-8 md:p-12">

          <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#729d68]">
            Nuestra metodología
          </span>

          <h2 className="text-3xl md:text-4xl font-extrabold text-[#173c58] mt-3 mb-10">
            ¿Cómo trabajamos?
          </h2>

          <div className="grid md:grid-cols-2 gap-8">

            <ul className="space-y-5 text-slate-600">

              <li className="flex gap-3">
                <span className="text-green-600 font-bold">✓</span>
                Explicación clara y estructurada de la teoría.
              </li>

              <li className="flex gap-3">
                <span className="text-green-600 font-bold">✓</span>
                Resolución guiada de ejercicios y problemas.
              </li>

              <li className="flex gap-3">
                <span className="text-green-600 font-bold">✓</span>
                Preparación de prácticas y exámenes.
              </li>

              <li className="flex gap-3">
                <span className="text-green-600 font-bold">✓</span>
                Repaso de los conceptos más importantes.
              </li>

            </ul>

            <ul className="space-y-5 text-slate-600">

              <li className="flex gap-3">
                <span className="text-green-600 font-bold">✓</span>
                Clases online con pizarra digital.
              </li>

              <li className="flex gap-3">
                <span className="text-green-600 font-bold">✓</span>
                Material adaptado a cada estudiante.
              </li>

              <li className="flex gap-3">
                <span className="text-green-600 font-bold">✓</span>
                Seguimiento del progreso académico.
              </li>

              <li className="flex gap-3">
                <span className="text-green-600 font-bold">✓</span>
                Adaptación al ritmo y objetivos personales.
              </li>

            </ul>

          </div>

        </div>

      </section>

      {/* MODALIDADES */}

      <section className="max-w-7xl mx-auto px-6 pb-16">

        <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#173c58] to-[#285b60] p-8 md:p-12 text-white shadow-xl">

          <div className="absolute -right-20 -top-20 w-72 h-72 rounded-full bg-white/5 blur-3xl" />

          <div className="relative">

            <span className="text-sm font-bold uppercase tracking-[0.2em] text-green-200">
              Flexibilidad
            </span>

            <h2 className="text-3xl md:text-4xl font-extrabold mt-3 mb-8">
              Modalidades de las clases de Química Física
            </h2>

            <div className="grid md:grid-cols-2 gap-6 text-lg">

              <p>✓ Clases individuales personalizadas.</p>
              <p>✓ Clases grupales.</p>
              <p>✓ Modalidad online.</p>
              <p>✓ Atención presencial en Málaga, Nerja y Vélez-Málaga.</p>
              <p>✓ Horarios flexibles según disponibilidad.</p>
              <p>✓ Preparación de parciales y exámenes finales.</p>

            </div>

          </div>

        </div>

      </section>

      {/* GEO */}

      <section className="max-w-6xl mx-auto px-6 pb-16">

        <div className="bg-white rounded-3xl border border-slate-100 shadow-md p-8 md:p-10">

          <h2 className="text-2xl md:text-3xl font-bold text-[#173c58] mb-5">
            Clases de Química Física presenciales en Málaga y online en toda España
          </h2>

          <p className="text-slate-600 leading-8">
            En Mente Abierta ofrecemos apoyo académico personalizado
            para estudiantes universitarios. Nuestra actividad combina
            las clases online con atención presencial en Málaga,
            Nerja y Vélez-Málaga, según disponibilidad y modalidad
            del servicio. Si estudias en la UNED o en otra universidad,
            puedes consultarnos sobre el apoyo que necesitas en
            Química Física.
          </p>

        </div>

      </section>

      {/* FAQ */}

      <section className="max-w-5xl mx-auto px-6 pb-16">

        <h2 className="text-3xl md:text-4xl font-extrabold text-[#173c58] text-center mb-10">
          Preguntas frecuentes sobre Química Física
        </h2>

        <div className="space-y-5">

          <article className="bg-white rounded-2xl shadow-md border border-slate-100 p-6">
            <h3 className="text-lg font-bold text-[#173c58] mb-3">
              ¿Ofrecéis clases de Química Física para universitarios?
            </h3>
            <p className="text-slate-600 leading-7">
              Sí. Ofrecemos clases particulares para estudiantes
              universitarios, adaptadas al grado, temario y necesidades
              de cada alumno.
            </p>
          </article>

          <article className="bg-white rounded-2xl shadow-md border border-slate-100 p-6">
            <h3 className="text-lg font-bold text-[#173c58] mb-3">
              ¿Qué temas puedo preparar en las clases?
            </h3>
            <p className="text-slate-600 leading-7">
              Trabajamos termodinámica, cinética química, equilibrio,
              electroquímica, mecánica cuántica, estructura atómica
              y molecular, entre otros contenidos relacionados.
            </p>
          </article>

          <article className="bg-white rounded-2xl shadow-md border border-slate-100 p-6">
            <h3 className="text-lg font-bold text-[#173c58] mb-3">
              ¿Puedo preparar exámenes de la UNED?
            </h3>
            <p className="text-slate-600 leading-7">
              Puedes consultarnos para organizar el apoyo en función
              de tu asignatura, los contenidos del curso y los ejercicios
              o modelos de examen que necesites trabajar.
            </p>
          </article>

          <article className="bg-white rounded-2xl shadow-md border border-slate-100 p-6">
            <h3 className="text-lg font-bold text-[#173c58] mb-3">
              ¿Las clases son online o presenciales?
            </h3>
            <p className="text-slate-600 leading-7">
              Ofrecemos clases online y atención presencial en Málaga,
              Nerja y Vélez-Málaga, según disponibilidad.
            </p>
          </article>

        </div>

      </section>

      {/* CTA */}

      <section className="px-6 pb-16">

        <div className="max-w-5xl mx-auto text-center bg-[#edf5e9] rounded-[2rem] p-10 md:p-14">

          <h2 className="text-3xl md:text-4xl font-extrabold text-[#173c58] mb-5">
            ¿Necesitas ayuda con Química Física?
          </h2>

          <p className="text-lg text-slate-600 leading-8 mb-8 max-w-2xl mx-auto">
            Cuéntanos qué asignatura estás cursando y cuáles son
            tus dificultades. Te ayudaremos a encontrar la opción
            de apoyo académico que mejor se adapte a tus necesidades.
          </p>

          <Link
            href="/reservas?servicio=quimicafisica"
            className="inline-flex bg-green-700 hover:bg-green-800 text-white text-lg font-bold px-10 py-5 rounded-2xl shadow-lg transition"
          >
            Reservar una clase
          </Link>

        </div>

      </section>

      {/* CONTACTO */}

      <section
        id="contacto"
        className="max-w-7xl mx-auto px-6 pb-20 scroll-mt-24"
      >

        <div className="bg-white rounded-[2rem] shadow-xl border border-slate-100 p-8 md:p-12">

          <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#729d68]">
            Contacta con nosotros
          </span>

          <h2 className="text-3xl md:text-4xl font-extrabold text-[#173c58] mt-3 mb-5">
            Solicita información sobre nuestras clases
          </h2>

          <p className="text-slate-600 text-lg leading-8 mb-8 max-w-3xl">
            Si tienes dudas sobre nuestras clases particulares
            de Química Física, quieres consultar disponibilidad
            o necesitas asesoramiento académico, estaremos
            encantados de ayudarte.
          </p>

          <ContactForm />

        </div>

      </section>

    </main>
  );
}
