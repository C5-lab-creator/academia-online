
import Link from "next/link";
import Image from "next/image";
import ContactForm from "./contact";

export const metadata = {
  title:
    "Clases Particulares de Ciencia de los Materiales para Universidad | Mente Abierta",
  description:
    "Clases particulares de Ciencia de los Materiales para universidad y UNED. Refuerzo de estructura atómica y cristalina, propiedades mecánicas, diagramas de fases, materiales metálicos, cerámicos, polímeros y ensayos. Clases online y presenciales en Málaga, Nerja y Vélez-Málaga.",
  keywords: [
    "clases particulares ciencia de los materiales",
    "clases de ciencia de los materiales universidad",
    "ciencia de los materiales online",
    "profesor particular ciencia de materiales",
    "ciencia de materiales ingeniería",
    "ciencia de materiales UNED",
    "preparación exámenes ciencia de materiales",
    "estructura cristalina materiales",
    "diagramas de fases materiales",
    "propiedades mecánicas de materiales",
    "materiales metálicos cerámicos y polímeros",
    "clases ingeniería de materiales Málaga",
    "clases ciencia de materiales universidad online",
  ],
  openGraph: {
    title: "Clases de Ciencia de los Materiales | Mente Abierta",
    description:
      "Apoyo universitario en Ciencia de los Materiales. Clases online personalizadas, resolución de ejercicios y preparación de exámenes.",
    type: "website",
    locale: "es_ES",
  },
};

const contenidos = [
  {
    icon: "⚛️",
    title: "Estructura atómica y cristalina",
    text: "Enlace químico, redes cristalinas, celdas unidad, estructuras cristalográficas, índices de Miller y defectos cristalinos.",
  },
  {
    icon: "🔩",
    title: "Propiedades mecánicas",
    text: "Elasticidad, plasticidad, tensión y deformación, dureza, tenacidad, resiliencia, ductilidad y resistencia de los materiales.",
  },
  {
    icon: "📊",
    title: "Diagramas de fases",
    text: "Diagramas de equilibrio, sistemas binarios, regla de las fases, regla de la palanca y transformaciones de fase.",
  },
  {
    icon: "🔥",
    title: "Tratamientos térmicos",
    text: "Recocido, temple, revenido, normalizado, transformaciones de fase y modificación de las propiedades de los materiales.",
  },
  {
    icon: "🧱",
    title: "Materiales metálicos",
    text: "Aceros, fundiciones, aleaciones metálicas, diagramas hierro-carbono y relación entre microestructura y propiedades.",
  },
  {
    icon: "🏺",
    title: "Materiales cerámicos",
    text: "Estructura, propiedades térmicas, mecánicas y eléctricas, materiales refractarios, vidrios y aplicaciones industriales.",
  },
  {
    icon: "🧬",
    title: "Polímeros y materiales compuestos",
    text: "Estructura y clasificación de polímeros, comportamiento viscoelástico, elastómeros, termoplásticos, termoestables y composites.",
  },
  {
    icon: "⚡",
    title: "Propiedades físicas y funcionales",
    text: "Conductividad eléctrica y térmica, propiedades magnéticas, ópticas y comportamiento de los materiales frente a diferentes condiciones.",
  },
  {
    icon: "🧪",
    title: "Ensayos y caracterización",
    text: "Ensayos de tracción, compresión, dureza, impacto, fatiga, fluencia, análisis microestructural y técnicas de caracterización.",
  },
  {
    icon: "🌧️",
    title: "Corrosión y degradación",
    text: "Procesos de corrosión, oxidación, degradación ambiental, protección de materiales y mecanismos de deterioro.",
  },
  {
    icon: "♻️",
    title: "Selección de materiales",
    text: "Criterios de selección, relación entre propiedades y aplicaciones, sostenibilidad, reciclaje y ciclo de vida de los materiales.",
  },
  {
    icon: "📐",
    title: "Problemas y cálculos",
    text: "Resolución de ejercicios numéricos, interpretación de diagramas, cálculos de propiedades y problemas de exámenes universitarios.",
  },
];

const carreras = [
  {
    icon: "⚙️",
    title: "Ingeniería de Materiales",
    text: "Estructura, propiedades, procesamiento, caracterización y selección de materiales.",
  },
  {
    icon: "🏭",
    title: "Ingeniería Industrial",
    text: "Materiales empleados en procesos de fabricación, diseño y aplicaciones industriales.",
  },
  {
    icon: "🔧",
    title: "Ingeniería Mecánica",
    text: "Comportamiento mecánico, resistencia, fatiga, tratamientos térmicos y selección de materiales.",
  },
  {
    icon: "⚗️",
    title: "Ingeniería Química",
    text: "Materiales para procesos químicos, corrosión, polímeros y propiedades fisicoquímicas.",
  },
  {
    icon: "✈️",
    title: "Ingeniería Aeroespacial",
    text: "Aleaciones ligeras, materiales compuestos y materiales sometidos a condiciones extremas.",
  },
  {
    icon: "🏗️",
    title: "Ingeniería Civil",
    text: "Hormigones, aceros, materiales de construcción, propiedades y durabilidad.",
  },
  {
    icon: "🔬",
    title: "Física",
    text: "Propiedades de la materia, estructura sólida, materiales funcionales y caracterización.",
  },
  {
    icon: "💻",
    title: "Ingeniería Electrónica",
    text: "Semiconductores, materiales conductores, aislantes y propiedades eléctricas.",
  },
  {
    icon: "🦷",
    title: "Ingeniería Biomédica",
    text: "Biomateriales, materiales biocompatibles y aplicaciones en dispositivos médicos.",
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
                    Ciencia de los Materiales
                  </span>
                  para Universidad y UNED
                </h1>

                <p className="text-lg text-slate-600 leading-8 mb-6">
                  ¿Necesitas ayuda con Ciencia de los Materiales?
                  En Mente Abierta ofrecemos clases particulares
                  para estudiantes universitarios de diferentes
                  ingenierías y titulaciones científicas, adaptadas
                  al temario y a las necesidades de cada estudiante.
                </p>

                <p className="text-base text-slate-600 leading-8 mb-8">
                  Trabajamos la estructura y propiedades de los
                  materiales, los diagramas de fases, los ensayos
                  mecánicos y los diferentes tipos de materiales
                  mediante explicaciones claras y resolución
                  paso a paso de problemas.
                </p>

                <div className="flex flex-col sm:flex-row gap-4">
                  <Link
                    href="/reservas?servicio=cienciamateriales"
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
                  src="/cienciamateriales.jpeg"
                  alt="Clases particulares de Ciencia de los Materiales para estudiantes universitarios"
                  width={700}
                  height={520}
                  priority
                  sizes="(max-width: 768px) 100vw, 50vw"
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
            Aprende Ciencia de los Materiales con una metodología adaptada a ti
          </h2>

          <p className="text-lg text-slate-600 leading-8">
            La Ciencia de los Materiales estudia la relación entre
            la estructura, el procesamiento y las propiedades de
            los materiales. Para dominar esta asignatura es
            fundamental comprender los conceptos teóricos y saber
            aplicarlos a ejercicios, diagramas y problemas.
            Por eso, nuestras clases combinan explicaciones
            estructuradas, razonamiento técnico y resolución
            práctica de ejercicios universitarios.
          </p>

        </div>
      </section>

      {/* CONTENIDOS */}

      <section className="max-w-7xl mx-auto px-6 py-16">

        <div className="text-center mb-12">
          <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#729d68]">
            Contenidos
          </span>

          <h2 className="text-3xl md:text-4xl font-extrabold text-[#173c58] mt-3">
            ¿Qué trabajamos en las clases de Ciencia de los Materiales?
          </h2>

          <p className="text-slate-600 text-lg mt-4 max-w-3xl mx-auto">
            Reforzamos los principales bloques de la asignatura,
            adaptándonos al programa de cada universidad y a los
            ejercicios y materiales de clase.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {contenidos.map((item) => (
            <article
              key={item.title}
              className="bg-white rounded-3xl p-8 border border-slate-100 shadow-md hover:shadow-xl hover:-translate-y-1 transition duration-300"
            >
              <div className="text-4xl mb-5">{item.icon}</div>

              <h3 className="text-xl font-bold text-[#173c58] mb-3">
                {item.title}
              </h3>

              <p className="text-slate-600 leading-7">
                {item.text}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* CARRERAS */}

      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-6">

          <div className="text-center mb-12">
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#729d68]">
              Titulaciones universitarias
            </span>

            <h2 className="text-3xl md:text-4xl font-extrabold text-[#173c58] mt-3">
              ¿En qué carreras se estudia Ciencia de los Materiales?
            </h2>

            <p className="text-slate-600 text-lg mt-4 max-w-3xl mx-auto">
              Esta asignatura aparece en numerosos grados de
              ingeniería y ciencias experimentales. Ofrecemos
              apoyo académico para estudiantes de diferentes
              titulaciones, adaptando las clases a su programa
              y nivel universitario.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {carreras.map((carrera) => (
              <article
                key={carrera.title}
                className="rounded-3xl bg-[#f5f8fa] p-8 border border-slate-100 hover:shadow-lg transition"
              >
                <div className="text-4xl mb-5">
                  {carrera.icon}
                </div>

                <h3 className="text-xl font-bold text-[#173c58] mb-3">
                  {carrera.title}
                </h3>

                <p className="text-slate-600 leading-7">
                  {carrera.text}
                </p>
              </article>
            ))}
          </div>

          <p className="text-sm text-slate-500 mt-8 text-center leading-7">
            Los contenidos y la denominación de la asignatura
            pueden variar según la universidad y el plan de estudios.
            También puedes consultarnos si cursas otra titulación
            relacionada con los materiales.
          </p>

        </div>
      </section>

      {/* SERVICIOS */}

      <section className="max-w-7xl mx-auto px-6 py-16">

        <div className="text-center mb-12">
          <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#729d68]">
            Nuestros servicios
          </span>

          <h2 className="text-3xl md:text-4xl font-extrabold text-[#173c58] mt-3">
            Clases particulares de Ciencia de los Materiales
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">

          <article className="rounded-3xl bg-white p-8 border border-slate-100 shadow-md">
            <div className="text-5xl mb-5">🎓</div>

            <h3 className="text-xl font-bold text-[#173c58] mb-4">
              Clases personalizadas
            </h3>

            <p className="text-slate-600 leading-7">
              Apoyo para estudiantes de Ingeniería de Materiales,
              Industrial, Mecánica, Química, Civil y otras
              titulaciones universitarias que incluyan esta materia.
            </p>
          </article>

          <article className="rounded-3xl bg-white p-8 border border-slate-100 shadow-md">
            <div className="text-5xl mb-5">📝</div>

            <h3 className="text-xl font-bold text-[#173c58] mb-4">
              Preparación de exámenes
            </h3>

            <p className="text-slate-600 leading-7">
              Resolución de ejercicios, interpretación de
              diagramas de fases, problemas de propiedades
              mecánicas y preparación de parciales y finales.
            </p>
          </article>

          <article className="rounded-3xl bg-white p-8 border border-slate-100 shadow-md">
            <div className="text-5xl mb-5">💻</div>

            <h3 className="text-xl font-bold text-[#173c58] mb-4">
              Clases online y presenciales
            </h3>

            <p className="text-slate-600 leading-7">
              Sesiones online en directo mediante pizarra digital
              y posibilidad de clases presenciales en Málaga,
              Nerja y Vélez-Málaga, según disponibilidad.
            </p>
          </article>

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
                Explicación clara y estructurada de los conceptos teóricos.
              </li>

              <li className="flex gap-3">
                <span className="text-green-600 font-bold">✓</span>
                Resolución paso a paso de problemas y ejercicios.
              </li>

              <li className="flex gap-3">
                <span className="text-green-600 font-bold">✓</span>
                Interpretación de diagramas de fases y gráficos.
              </li>

              <li className="flex gap-3">
                <span className="text-green-600 font-bold">✓</span>
                Preparación de ejercicios y exámenes universitarios.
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
                Adaptación al temario y objetivos de cada asignatura.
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
              Modalidades de clases
            </span>


            <div className="grid md:grid-cols-2 gap-6 text-lg">
              <p>✓ Clases individuales personalizadas.</p>
              <p>✓ Clases grupales.</p>
              <p>✓ Modalidad online en directo.</p>
              <p>✓ Clases presenciales según disponibilidad.</p>
              <p>✓ Preparación intensiva de exámenes.</p>
              <p>✓ Horarios flexibles.</p>
            </div>
          </div>
        </div>
      </section>

      {/* GEO */}

      <section className="max-w-6xl mx-auto px-6 pb-16">
        <div className="bg-white rounded-3xl border border-slate-100 shadow-md p-8 md:p-10">

          <h2 className="text-2xl md:text-3xl font-bold text-[#173c58] mb-5">
            Clases de Ciencia de los Materiales en Málaga y online
          </h2>

          <p className="text-slate-600 leading-8">
            En Mente Abierta ofrecemos apoyo académico personalizado
            para estudiantes universitarios de toda España mediante
            clases online. También contamos con posibilidad de
            atención presencial en Málaga, Nerja y Vélez-Málaga,
            según disponibilidad. Si estudias en la UNED o en
            cualquier otra universidad, puedes consultarnos sobre
            el apoyo que necesitas en Ciencia de los Materiales.
          </p>

        </div>
      </section>

      {/* CTA */}

      <section className="px-6 pb-16">
        <div className="max-w-5xl mx-auto text-center bg-[#edf5e9] rounded-[2rem] p-10 md:p-14">

          <h2 className="text-3xl md:text-4xl font-extrabold text-[#173c58] mb-5">
            ¿Necesitas ayuda con Ciencia de los Materiales?
          </h2>

          <p className="text-lg text-slate-600 leading-8 mb-8 max-w-2xl mx-auto">
            Cuéntanos qué carrera estás estudiando, qué contenidos
            necesitas reforzar y cuándo tienes tu próximo examen.
            Te ayudaremos a encontrar la opción de apoyo académico
            que mejor se adapte a tus necesidades.
          </p>

          <Link
            href="/reservas?servicio=cienciamateriales"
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
            de Ciencia de los Materiales, necesitas preparar un
            examen o quieres consultar disponibilidad, estaremos
            encantados de ayudarte.
          </p>

          <ContactForm />

        </div>
      </section>

    </main>
  );
}
