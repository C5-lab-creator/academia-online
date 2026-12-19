
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Clases de Física Bachillerato y PAU | Mente Abierta Academia",
  description:
    "Clases particulares de Física para 1º y 2º de Bachillerato y preparación PAU. Aprende a resolver problemas, comprender los conceptos y preparar tus exámenes. Clases online en toda España y presenciales a domicilio o en centros colaboradores en Málaga, Nerja y Vélez-Málaga.",
  keywords: [
    "clases física bachillerato",
    "profesor particular física",
    "física 1 bachillerato",
    "física 2 bachillerato",
    "preparación física PAU",
    "clases física Málaga",
    "clases física online",
    "preparación selectividad física",
    "clases particulares física Nerja",
    "clases particulares física Vélez-Málaga",
  ],
};

const cursos = [
  {
    titulo: "1º Bachillerato",
    descripcion:
      "Refuerzo de los contenidos de Física, explicación de conceptos fundamentales, resolución de problemas y preparación de controles y exámenes durante todo el curso.",
    href: "/clases/bachillerato/fisicabach/1bach",
    temas: [
      "Magnitudes y unidades físicas",
      "Cinemática y movimiento",
      "Dinámica y leyes de Newton",
      "Trabajo, energía y potencia",
      "Cantidad de movimiento",
      "Gravitación y movimiento circular",
    ],
  },
  {
    titulo: "2º Bachillerato y PAU",
    descripcion:
      "Preparación completa de Física para segundo de Bachillerato y la PAU, con especial atención a los problemas y modelos de examen.",
    href: "/clases/bachillerato/fisicabach/2bach",
    temas: [
      "Campo gravitatorio",
      "Campo eléctrico",
      "Campo magnético",
      "Inducción electromagnética",
      "Movimiento ondulatorio y ondas",
      "Óptica y Física moderna",
    ],
  },
];

export default function FisicaBachillerato() {
  return (
    <main className="max-w-6xl mx-auto px-6 py-12">

      {/* CABECERA */}
      <header className="text-center mb-12">
        <p className="text-blue-700 font-semibold mb-3">
          Mente Abierta Academia
        </p>

        <h1 className="text-4xl md:text-5xl font-bold text-blue-900 mb-6">
          Clases de Física para Bachillerato y PAU
        </h1>

        <p className="text-lg text-gray-700 max-w-3xl mx-auto mb-7">
          Aprende Física de forma clara y práctica con clases particulares
          adaptadas a tu nivel. Comprende los conceptos, desarrolla
          estrategias para resolver problemas y prepárate para tus
          exámenes con atención personalizada.
        </p>

        <a
          href="https://wa.me/34604332608"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block bg-blue-900 text-white font-bold px-8 py-3 rounded-xl hover:bg-blue-800 transition"
        >
          Solicitar información
        </a>
      </header>

      {/* QUÉ OFRECEMOS */}
      <section className="bg-blue-50 rounded-2xl p-8 mb-12">
        <h2 className="text-2xl md:text-3xl font-bold text-blue-900 mb-5">
          ¿Qué ofrecemos en nuestras clases de Física?
        </h2>

        <p className="text-gray-700 mb-4">
          Ofrecemos clases particulares de Física para estudiantes
          de Bachillerato que necesitan reforzar la asignatura,
          mejorar sus resultados académicos o preparar la Prueba
          de Acceso a la Universidad (PAU).
        </p>

        <p className="text-gray-700 mb-5">
          Trabajamos los contenidos paso a paso, explicamos los
          procedimientos de resolución y practicamos con ejercicios
          adaptados al nivel y objetivos de cada estudiante.
        </p>

        <ul className="grid md:grid-cols-2 gap-3 text-gray-700">
          <li>✓ Explicaciones claras y personalizadas.</li>
          <li>✓ Resolución de problemas paso a paso.</li>
          <li>✓ Esquemas y resúmenes de los temas.</li>
          <li>✓ Comprensión de fórmulas y conceptos.</li>
          <li>✓ Preparación de controles y exámenes.</li>
          <li>✓ Simulacros y preparación específica PAU.</li>
        </ul>
      </section>

      {/* CURSOS */}
      <section className="mb-12">
        <h2 className="text-3xl font-bold text-blue-900 text-center mb-4">
          Cursos de Física disponibles
        </h2>

        <p className="text-gray-700 text-center max-w-3xl mx-auto mb-8">
          Selecciona tu curso para conocer los contenidos y la
          preparación específica de cada nivel.
        </p>

        <div className="grid md:grid-cols-2 gap-7">
          {cursos.map((curso) => (
            <Link
              key={curso.href}
              href={curso.href}
              className="block border border-gray-200 rounded-2xl p-7 shadow-sm hover:shadow-xl hover:border-blue-400 hover:-translate-y-1 transition duration-300 cursor-pointer group"
            >
              <h3 className="text-2xl font-bold text-blue-900 mb-4 group-hover:text-blue-700 transition">
                {curso.titulo}
              </h3>

              <p className="text-gray-700 mb-5">
                {curso.descripcion}
              </p>

              <h4 className="font-bold text-gray-900 mb-3">
                Contenidos principales:
              </h4>

              <ul className="space-y-2 mb-7 text-gray-700">
                {curso.temas.map((tema) => (
                  <li key={tema}>✓ {tema}</li>
                ))}
              </ul>

              <span className="inline-block bg-blue-900 text-white font-semibold px-6 py-3 rounded-xl group-hover:bg-blue-700 transition">
                Reserva tu clase →
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* METODOLOGÍA */}
      <section className="bg-gray-50 rounded-2xl p-8 mb-12">
        <h2 className="text-2xl md:text-3xl font-bold text-blue-900 mb-5">
          Nuestra metodología
        </h2>

        <p className="text-gray-700 mb-4">
          Cada estudiante tiene unas necesidades diferentes. Por eso,
          adaptamos las clases al temario de su centro educativo,
          su ritmo de aprendizaje y sus objetivos académicos.
        </p>

        <p className="text-gray-700">
          Combinamos explicaciones teóricas con ejercicios prácticos,
          desarrollando los problemas paso a paso para que el alumno
          comprenda los fundamentos físicos y aprenda a aplicarlos
          de manera autónoma.
        </p>
      </section>

      {/* MODALIDAD */}
      <section className="mb-12">
        <h2 className="text-2xl md:text-3xl font-bold text-blue-900 mb-5">
          Clases online y presenciales
        </h2>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-blue-50 rounded-2xl p-6">
            <h3 className="text-xl font-bold text-blue-900 mb-3">
              Clases online
            </h3>

            <p className="text-gray-700">
              Clases particulares online para estudiantes de
              Bachillerato de cualquier punto de España.
            </p>
          </div>

          <div className="bg-blue-50 rounded-2xl p-6">
            <h3 className="text-xl font-bold text-blue-900 mb-3">
              Clases presenciales
            </h3>

            <p className="text-gray-700">
              Clases a domicilio o en centros colaboradores en
              Málaga, Nerja y Vélez-Málaga.
            </p>
          </div>
        </div>
      </section>

      {/* CTA FINAL */}
      <section className="bg-blue-900 text-white text-center rounded-2xl p-9">
        <h2 className="text-2xl md:text-3xl font-bold mb-4">
          Mejora tus resultados en Física
        </h2>

        <p className="text-blue-100 mb-7 max-w-2xl mx-auto">
          ¿Necesitas apoyo en Física de Bachillerato o quieres
          preparar la PAU? Contacta con Mente Abierta Academia
          y te informaremos sobre nuestras clases.
        </p>

        <a
          href="https://wa.me/34604332608"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block bg-white text-blue-900 font-bold px-8 py-3 rounded-xl hover:bg-blue-50 transition"
        >
          Contactar por WhatsApp
        </a>
      </section>

    </main>
  );
}
