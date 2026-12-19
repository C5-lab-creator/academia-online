
import Link from "next/link";
import Image from "next/image";
import ContactForm from "./contact";

export const metadata = {
  title: "Clases Particulares de Química Analítica Universitaria | Mente Abierta",
  description:
    "Clases particulares de Química Analítica para estudiantes universitarios de Química, Farmacia y otras carreras científicas. Refuerza volumetrías, análisis químico, equilibrio, cálculos analíticos e instrumental. Clases online y presenciales en Málaga, Nerja y Vélez-Málaga.",
  keywords: [
    "clases particulares de química analítica",
    "clases de química analítica universitaria",
    "química analítica universidad online",
    "profesor particular de química analítica",
    "clases química analítica online",
    "preparación exámenes química analítica",
    "problemas de química analítica resueltos",
    "equilibrios químicos y volumetrías",
    "análisis instrumental universidad",
    "clases particulares de química universidad Málaga",
    "profesor de química universitaria online",
  ],
};

export default function Universidad() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-blue-50 via-white to-green-50 py-12 px-6">

      <div className="max-w-7xl mx-auto">

        {/* CABECERA */}

        <div className="bg-white rounded-3xl shadow-xl p-8 mb-12">

          <div className="flex flex-col md:flex-row items-center gap-10">

            <div className="flex-1">

              <h1 className="text-4xl font-bold text-blue-900 mb-6">
                Química Analítica
              </h1>

              <p className="text-gray-700 text-lg leading-8 mb-6">
                Clases particulares de Química Analítica para estudiantes
                universitarios de diferentes grados, especialmente de
                Química, Farmacia y otras titulaciones científicas.
                Te ayudamos a comprender los fundamentos del análisis
                químico, dominar los cálculos analíticos y resolver
                problemas de la asignatura.
              </p>

              <p className="text-gray-700 text-lg leading-8 mb-6">
                Trabajamos contenidos como volumetrías, equilibrios
                químicos, análisis cuantitativo y cualitativo,
                técnicas instrumentales y tratamiento de datos.
                Adaptamos las clases al temario de cada universidad
                y a las necesidades de cada estudiante.
                Clases online y presenciales en Málaga, Nerja y
                Vélez-Málaga.
              </p>

              <Link
                href="/reservas?servicio=quimicaanalitica"
                className="inline-block bg-blue-900 hover:bg-blue-700 text-white px-8 py-4 rounded-xl font-semibold transition"
              >
                Reservar una clase
              </Link>

            </div>

            <div className="w-full md:w-96">

              <Image
                src="/quimicaanalitica.jpeg"
                alt="Clases particulares de Química Analítica universitaria"
                width={450}
                height={320}
                className="rounded-2xl shadow-lg object-cover w-full"
              />

            </div>

          </div>

        </div>

        {/* SERVICIOS */}

        <h2 className="text-3xl font-bold text-blue-900 text-center mb-8">
          ¿Qué ofrecemos en nuestras clases de Química Analítica?
        </h2>

        <div className="grid md:grid-cols-3 gap-8 mb-14">

          <div className="bg-white rounded-3xl shadow-xl p-8">

            <div className="text-5xl mb-4">🧪</div>

            <h3 className="text-xl font-bold text-blue-900 mb-4">
              Clases personalizadas
            </h3>

            <p className="text-gray-700 leading-7">
              Clases adaptadas al nivel, temario y necesidades de
              cada estudiante universitario. Reforzamos los conceptos
              fundamentales y trabajamos las dificultades de la
              asignatura de forma individualizada.
            </p>

          </div>

          <div className="bg-white rounded-3xl shadow-xl p-8">

            <div className="text-5xl mb-4">📚</div>

            <h3 className="text-xl font-bold text-blue-900 mb-4">
              Preparación de exámenes
            </h3>

            <p className="text-gray-700 leading-7">
              Resolución de problemas, boletines, cálculos
              analíticos, ejercicios de volumetrías y preparación
              específica para parciales y exámenes finales
              universitarios.
            </p>

          </div>

          <div className="bg-white rounded-3xl shadow-xl p-8">

            <div className="text-5xl mb-4">💻</div>

            <h3 className="text-xl font-bold text-blue-900 mb-4">
              Clases online y presenciales
            </h3>

            <p className="text-gray-700 leading-7">
              Clases online en directo mediante pizarra digital y
              posibilidad de clases presenciales en Málaga, Nerja
              y Vélez-Málaga, con seguimiento personalizado y
              material de apoyo.
            </p>

          </div>

        </div>


{/* GRADOS UNIVERSITARIOS RELACIONADOS */}

<section className="max-w-7xl mx-auto px-6 py-12">

  <div className="bg-white rounded-[2rem] shadow-lg border border-slate-100 p-8 md:p-12">

    <div className="text-center mb-10">

      <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#729d68]">
        Titulaciones universitarias
      </span>

      <h2 className="text-3xl md:text-4xl font-extrabold text-[#173c58] mt-4 mb-5">
        ¿En qué carreras universitarias se estudia Química Analítica?
      </h2>

      <p className="text-lg text-slate-600 leading-8 max-w-3xl mx-auto">
        La Química Analítica está presente en diferentes grados universitarios
        relacionados con las ciencias experimentales, la salud, la química
        y la tecnología. Estos son algunos de los estudios en los que se
        trabajan sus fundamentos y aplicaciones.
      </p>

    </div>

    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">

      {[
        {
          icon: "🧪",
          title: "Química",
          description:
            "Análisis cualitativo y cuantitativo, técnicas instrumentales, volumetrías y métodos de separación."
        },
        {
          icon: "💊",
          title: "Farmacia",
          description:
            "Análisis de medicamentos, control de calidad farmacéutico, identificación de sustancias y técnicas analíticas."
        },
        {
          icon: "🩺",
          title: "Medicina",
          description:
            "Fundamentos de análisis clínicos, determinación de biomoléculas y técnicas de diagnóstico en laboratorio."
        },
        {
          icon: "🔬",
          title: "Biología",
          description:
            "Análisis de muestras biológicas, identificación de sustancias y técnicas de laboratorio."
        },
        {
          icon: "🧬",
          title: "Bioquímica",
          description:
            "Determinación y cuantificación de biomoléculas, análisis de proteínas y técnicas bioanalíticas."
        },
        {
          icon: "🧫",
          title: "Biotecnología",
          description:
            "Métodos analíticos aplicados a procesos biotecnológicos, control de muestras y caracterización de productos."
        },
        {
          icon: "🌱",
          title: "Ciencias Ambientales",
          description:
            "Análisis de contaminantes, control de calidad del agua y determinación de sustancias en muestras ambientales."
        },
        {
          icon: "⚗️",
          title: "Ingeniería Química",
          description:
            "Control analítico de procesos industriales, análisis de materias primas y caracterización de productos químicos."
        },
        {
          icon: "🥼",
          title: "Ciencia y Tecnología de los Alimentos",
          description:
            "Análisis de composición, detección de contaminantes y control de calidad y seguridad alimentaria."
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


        {/* CONTENIDOS */}

        <div className="bg-white rounded-3xl shadow-xl p-10 mb-12">

          <h2 className="text-3xl font-bold text-blue-900 mb-8">
            Contenidos de Química Analítica
          </h2>

          <p className="text-gray-700 leading-7 mb-6">
            Trabajamos los principales bloques de Química Analítica,
            adaptándonos al programa de cada universidad y a los
            ejercicios y materiales proporcionados por el profesorado.
          </p>

          <div className="grid md:grid-cols-2 gap-6 text-gray-700">

            <ul className="space-y-4">
              <li>✅ Fundamentos del análisis químico.</li>
              <li>✅ Equilibrio ácido-base.</li>
              <li>✅ Equilibrios de precipitación y solubilidad.</li>
              <li>✅ Equilibrios de formación de complejos.</li>
              <li>✅ Reacciones de oxidación-reducción.</li>
            </ul>

            <ul className="space-y-4">
              <li>✅ Volumetrías y valoraciones químicas.</li>
              <li>✅ Análisis cualitativo y cuantitativo.</li>
              <li>✅ Técnicas de análisis instrumental.</li>
              <li>✅ Cálculos y tratamiento de datos analíticos.</li>
              <li>✅ Resolución de problemas universitarios.</li>
            </ul>

          </div>

        </div>

        {/* METODOLOGÍA */}

        <div className="bg-white rounded-3xl shadow-xl p-10 mb-12">

          <h2 className="text-3xl font-bold text-blue-900 mb-8">
            Nuestra metodología
          </h2>

          <div className="grid md:grid-cols-2 gap-8 text-gray-700">

            <ul className="space-y-4">
              <li>✅ Explicación clara y estructurada de la teoría.</li>
              <li>✅ Resolución paso a paso de problemas.</li>
              <li>✅ Comprensión de los cálculos analíticos.</li>
              <li>✅ Preparación de prácticas y ejercicios.</li>
            </ul>

            <ul className="space-y-4">
              <li>✅ Clases online con pizarra digital.</li>
              <li>✅ Material de apoyo personalizado.</li>
              <li>✅ Seguimiento continuo del aprendizaje.</li>
              <li>✅ Adaptación al ritmo del estudiante.</li>
            </ul>

          </div>

        </div>

        {/* MODALIDADES */}

        <div className="bg-blue-900 text-white rounded-3xl shadow-xl p-10 mb-12">

          <h2 className="text-3xl font-bold mb-6">
            Modalidades de las clases
          </h2>

          <div className="grid md:grid-cols-2 gap-4 text-lg">

            <p>✔ Clases individuales personalizadas.</p>
            <p>✔ Clases grupales.</p>
            <p>✔ Modalidad online.</p>
            <p>✔ Clases presenciales en Málaga, Nerja y Vélez-Málaga.</p>
            <p>✔ Preparación intensiva de exámenes.</p>
            <p>✔ Horarios flexibles.</p>

          </div>

        </div>

        {/* BOTÓN */}

        <div className="text-center mb-14">

          <Link
            href="/reservas?servicio=quimicaanalitica"
            className="inline-block bg-green-600 hover:bg-green-700 text-white text-xl font-bold px-10 py-5 rounded-2xl transition"
          >
            Reservar una clase
          </Link>

        </div>

      {/* UBICACIÓN Y SEO LOCAL */}

      <section className="mx-auto max-w-6xl px-6 py-20">

        <div className="rounded-3xl border border-slate-100 bg-white p-8 shadow-sm md:p-10">

          <h2 className="text-2xl font-extrabold text-[#173c58] md:text-3xl">
            Clases de Química Analítica. Online toda España y presencial en Málaga
          </h2>

          <p className="mt-5 leading-8 text-slate-600">
            En Mente Abierta ofrecemos apoyo académico en Química Analítica
            mediante clases online y opciones de atención presencial
            disponibles en Málaga, Nerja y Vélez-Málaga. Consulta las
            modalidades y disponibilidad para encontrar la opción que
            mejor se adapte a tus necesidades.
          </p>

        </div>

      </section>


        {/* CONTACTO */}

        <div className="bg-white rounded-3xl shadow-xl p-10">

          <h2 className="text-3xl font-bold text-blue-900 mb-4">
            ¿Necesitas más información?
          </h2>

          <p className="text-gray-700 text-lg mb-8">
            Si necesitas ayuda con Química Analítica, quieres
            preparar un examen universitario o tienes dificultades
            con los cálculos y problemas de la asignatura, ponte
            en contacto con nosotros.
            Estaremos encantados de ofrecerte asesoramiento
            personalizado y ayudarte a organizar tus clases.
          </p>

          <ContactForm />

        </div>

      </div>

    </main>
  );
}
