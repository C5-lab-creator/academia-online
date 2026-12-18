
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

      {/* CONTENIDOS */}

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
            grado universitario y necesidades académicas.
          </p>

        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

          {[
            {
              icon: "🌡️",
              title: "Termodinámica química",
              text: "Energía, entalpía, entropía, energía libre de Gibbs y espontaneidad de los procesos."
            },
            {
              icon: "⚗️",
              title: "Cinética química",
              text: "Velocidad de reacción, leyes cinéticas, mecanismos de reacción y energía de activación."
            },
            {
              icon: "⚖️",
              title: "Equilibrio químico",
              text: "Constantes de equilibrio, equilibrio químico y aplicaciones a diferentes sistemas."
            },
            {
              icon: "🔋",
              title: "Electroquímica",
              text: "Reacciones redox, potenciales electroquímicos, pilas y procesos electrolíticos."
            },
            {
              icon: "🔬",
              title: "Mecánica cuántica",
              text: "Fundamentos de mecánica cuántica y su aplicación a los sistemas químicos."
            },
            {
              icon: "📐",
              title: "Resolución de problemas",
              text: "Ejercicios numéricos, interpretación de resultados y aplicación de modelos fisicoquímicos."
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
            Clases de Química Física en Málaga y modalidad online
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
