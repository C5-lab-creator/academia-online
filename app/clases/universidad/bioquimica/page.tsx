
import Link from "next/link";
import Image from "next/image";
import ContactForm from "./contact";

export const metadata = {
  title:
    "Clases de Bioquímica para Universidad y UNED | Mente Abierta",
  description:
    "Clases particulares de Bioquímica para universidad y UNED. Refuerzo de metabolismo, enzimas, proteínas, bioenergética, biología molecular y rutas metabólicas. Preparación de ejercicios y exámenes con atención personalizada.",
  keywords: [
    "clases particulares universidad Málaga",
    "clases de bioquímica online",
    "clases particulares de bioquímica",
    "química para el grado en Veterinaria",
    "química para el grado en Medicina",
  ],
};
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
                    Bioquímica
                  </span>
                  para Universidad y UNED
                </h1>

                <p className="text-lg text-slate-600 leading-8 mb-6">
                  En Mente Abierta ofrecemos clases particulares de
                  Bioquímica para estudiantes universitarios que
                  necesitan reforzar sus conocimientos, comprender
                  los procesos bioquímicos y preparar sus exámenes.
                </p>

                <p className="text-base text-slate-600 leading-8 mb-8">
                  Trabajamos los contenidos de forma clara y
                  estructurada, combinando explicaciones teóricas,
                  esquemas, interpretación de procesos metabólicos
                  y resolución de ejercicios. Adaptamos cada sesión
                  al temario y nivel de cada estudiante.
                </p>

                <div className="flex flex-col sm:flex-row gap-4">

                  <Link
                    href="/reservas?servicio=bioquimica"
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
                  src="/bioquimica.jpeg"
                  alt="Clases particulares de Bioquímica para estudiantes universitarios"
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
            Aprende Bioquímica con una metodología adaptada a ti
          </h2>

          <p className="text-lg text-slate-600 leading-8">
            La Bioquímica estudia los procesos químicos que tienen
            lugar en los seres vivos. Comprender sus fundamentos
            requiere relacionar estructuras moleculares, reacciones
            químicas y rutas metabólicas. En nuestras clases
            particulares te ayudamos a conectar estos conceptos,
            comprender los mecanismos y aplicarlos a ejercicios
            y problemas universitarios.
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
        ¿En qué carreras universitarias se estudia Bioquímica?
      </h2>

      <p className="text-lg text-slate-600 leading-8 max-w-3xl mx-auto">
        La Bioquímica está presente en numerosas titulaciones universitarias
        relacionadas con las ciencias de la salud, la biología, la química
        y la investigación biomédica. Estos son algunos de los grados
        en los que se estudian sus fundamentos y aplicaciones.
      </p>

    </div>

    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">

      {[
        {
          icon: "🧬",
          title: "Bioquímica",
          description:
            "Estructura y función de biomoléculas, metabolismo, enzimas y mecanismos moleculares de los seres vivos."
        },
        {
          icon: "🔬",
          title: "Biología",
          description:
            "Procesos celulares, metabolismo, genética molecular y fundamentos químicos de los sistemas biológicos."
        },
        {
          icon: "🧫",
          title: "Biotecnología",
          description:
            "Bioquímica de proteínas, enzimas, metabolismo y aplicaciones biotecnológicas de los procesos celulares."
        },
        {
          icon: "🩺",
          title: "Medicina",
          description:
            "Bioquímica clínica, metabolismo humano, biomoléculas y bases moleculares de las enfermedades."
        },
        {
          icon: "💊",
          title: "Farmacia",
          description:
            "Bioquímica del organismo, metabolismo de fármacos, enzimas y mecanismos moleculares de acción."
        },
        {
          icon: "🐾",
          title: "Veterinaria",
          description:
            "Metabolismo animal, bioquímica de tejidos, proteínas y procesos moleculares relacionados con la salud animal."
        },
        {
          icon: "⚗️",
          title: "Química",
          description:
            "Química de biomoléculas, estructura molecular, reacciones bioquímicas y fundamentos de química biológica."
        },
        {
          icon: "🏥",
          title: "Enfermería",
          description:
            "Fundamentos del metabolismo, bioquímica de la sangre, equilibrio metabólico y biomoléculas del organismo."
        },
        {
          icon: "🥗",
          title: "Nutrición Humana y Dietética",
          description:
            "Metabolismo de nutrientes, bioquímica de la alimentación y procesos de obtención y utilización de energía."
        },
        {
          icon: "🥼",
          title: "Ciencia y Tecnología de los Alimentos",
          description:
            "Composición bioquímica de los alimentos, enzimas, proteínas y transformaciones durante el procesado."
        },
        {
          icon: "🧪",
          title: "Ciencias Biomédicas",
          description:
            "Bases moleculares de la salud y la enfermedad, señalización celular, metabolismo y mecanismos bioquímicos."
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

      <section className="max-w-7xl mx-auto px-6 py-16">

        <div className="text-center mb-12">

          <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#729d68]">
            Contenidos
          </span>

          <h2 className="text-3xl md:text-4xl font-extrabold text-[#173c58] mt-3">
            ¿Qué trabajamos en las clases de Bioquímica?
          </h2>

          <p className="text-slate-600 text-lg mt-4 max-w-3xl mx-auto">
            Adaptamos las sesiones al programa de tu asignatura,
            grado universitario y necesidades académicas.
          </p>

        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

          {[
            {
              icon: "🧬",
              title: "Estructura de biomoléculas",
              text: "Aminoácidos, proteínas, glúcidos, lípidos, ácidos nucleicos y sus propiedades."
            },
            {
              icon: "⚗️",
              title: "Enzimas y catálisis",
              text: "Cinética enzimática, mecanismos de acción, regulación y factores que afectan a la actividad enzimática."
            },
            {
              icon: "🔋",
              title: "Bioenergética",
              text: "ATP, transporte de energía, reacciones de oxidación-reducción y metabolismo energético."
            },
            {
              icon: "🔬",
              title: "Metabolismo",
              text: "Glucólisis, ciclo de Krebs, fosforilación oxidativa y metabolismo de glúcidos, lípidos y proteínas."
            },
            {
              icon: "🧪",
              title: "Biología molecular",
              text: "Replicación del ADN, transcripción, traducción y regulación de la expresión génica."
            },
            {
              icon: "📐",
              title: "Problemas y ejercicios",
              text: "Resolución de problemas bioquímicos, interpretación de datos y aplicación de conceptos teóricos."
            }
          ].map((item) => (

            <article
              key={item.title}
              className="bg-white rounded-3xl p-8 border border-slate-100 shadow-md hover:shadow-xl hover:-translate-y-1 transition duration-300"
            >

              <div className="text-4xl mb-5">
                {item.icon}
              </div>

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

      {/* SERVICIOS */}

      <section className="bg-white py-16">

        <div className="max-w-7xl mx-auto px-6">

          <div className="text-center mb-12">

            <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#729d68]">
              Nuestros servicios
            </span>

            <h2 className="text-3xl md:text-4xl font-extrabold text-[#173c58] mt-3">
              Clases particulares de Bioquímica
            </h2>

          </div>

          <div className="grid md:grid-cols-3 gap-8">

            <article className="rounded-3xl bg-[#f5f8fa] p-8 border border-slate-100">

              <div className="text-5xl mb-5">🎓</div>

              <h3 className="text-xl font-bold text-[#173c58] mb-4">
                Clases personalizadas
              </h3>

              <p className="text-slate-600 leading-7">
                Apoyo para estudiantes de Bioquímica, Biología,
                Farmacia, Química, Medicina y otros grados
                universitarios que incluyen esta asignatura.
              </p>

            </article>

            <article className="rounded-3xl bg-[#f5f8fa] p-8 border border-slate-100">

              <div className="text-5xl mb-5">📝</div>

              <h3 className="text-xl font-bold text-[#173c58] mb-4">
                Preparación de exámenes
              </h3>

              <p className="text-slate-600 leading-7">
                Resolución de ejercicios, preparación de
                parciales, exámenes finales y repaso de
                los contenidos fundamentales de Bioquímica.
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
                Esquemas y resúmenes de los procesos bioquímicos.
              </li>

              <li className="flex gap-3">
                <span className="text-green-600 font-bold">✓</span>
                Resolución guiada de ejercicios y problemas.
              </li>

              <li className="flex gap-3">
                <span className="text-green-600 font-bold">✓</span>
                Preparación de prácticas y exámenes.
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

            <h2 className="text-3xl md:text-4xl font-extrabold mb-8">
              Modalidades de las clases
            </h2>

            <div className="grid md:grid-cols-2 gap-6 text-lg">

              <p>✓ Clases individuales.</p>
              <p>✓ Clases grupales.</p>
              <p>✓ Modalidad online.</p>
              <p>✓ Horarios flexibles según disponibilidad.</p>

            </div>

          </div>

        </div>

      </section>

      {/* GEO */}

      <section className="max-w-6xl mx-auto px-6 pb-16">

        <div className="bg-white rounded-3xl border border-slate-100 shadow-md p-8 md:p-10">

          <h2 className="text-2xl md:text-3xl font-bold text-[#173c58] mb-5">
            Clases de Bioquímica en presenciales en Málaga y modalidad online en toda España
          </h2>

          <p className="text-slate-600 leading-8">
            En Mente Abierta ofrecemos apoyo académico personalizado
            para estudiantes universitarios. Combinamos las clases
            online con atención presencial en Málaga, Nerja y
            Vélez-Málaga, según disponibilidad y modalidad del
            servicio. Si estudias Bioquímica en la UNED o en otra
            universidad, puedes consultarnos sobre el apoyo que
            necesitas para preparar tus asignaturas y exámenes.
          </p>

        </div>

      </section>

      {/* CTA */}

      <section className="px-6 pb-16">

        <div className="max-w-5xl mx-auto text-center bg-[#edf5e9] rounded-[2rem] p-10 md:p-14">

          <h2 className="text-3xl md:text-4xl font-extrabold text-[#173c58] mb-5">
            ¿Necesitas ayuda con Bioquímica?
          </h2>

          <p className="text-lg text-slate-600 leading-8 mb-8 max-w-2xl mx-auto">
            Cuéntanos qué asignatura estás cursando y qué
            contenidos necesitas reforzar. Te ayudaremos a
            encontrar la opción de apoyo académico que mejor
            se adapte a tus necesidades.
          </p>

          <Link
            href="/reservas?servicio=bioquimica"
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
            de Bioquímica, quieres consultar disponibilidad o
            necesitas asesoramiento académico, estaremos
            encantados de ayudarte.
          </p>

          <ContactForm />

        </div>

      </section>

    </main>
  );
}
