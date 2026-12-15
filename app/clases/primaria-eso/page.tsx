
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import ContactForm from "./contactForm";

export const metadata: Metadata = {
  title: "Clases Particulares de Primaria y ESO en Málaga | Mente Abierta",
  description:
    "Clases particulares y refuerzo escolar para Primaria y ESO. Matemáticas, Lengua, Inglés, Ciencias y más. Atención personalizada online y presencial en Málaga, Nerja y Vélez-Málaga.",
  keywords: [
    "clases particulares primaria",
    "clases particulares ESO",
    "refuerzo escolar",
    "apoyo escolar Málaga",
    "profesores particulares Málaga",
    "clases de matemáticas",
    "clases de lengua",
    "clases de inglés",
    "clases particulares online",
  ],
};

const asignaturas = [
  {
    nombre: "Matemáticas",
    descripcion:
      "Operaciones, cálculo, problemas, álgebra, geometría y razonamiento matemático.",
  },
  {
    nombre: "Lengua Castellana",
    descripcion:
      "Comprensión lectora, gramática, ortografía, expresión escrita y análisis sintáctico.",
  },
  {
    nombre: "Inglés y otros idiomas",
    descripcion:
      "Gramática, vocabulario, comprensión, conversación y preparación de exámenes.",
  },
  {
    nombre: "Ciencias Naturales",
    descripcion:
      "Refuerzo de contenidos, comprensión de conceptos científicos y preparación de pruebas.",
  },
  {
    nombre: "Geografía e Historia",
    descripcion:
      "Técnicas de estudio, comprensión de contenidos, esquemas y preparación de exámenes.",
  },
  {
    nombre: "Física y Química",
    descripcion:
      "Explicación de conceptos, resolución de ejercicios y aprendizaje paso a paso.",
  },
];

const servicios = [
  {
    numero: "01",
    titulo: "Refuerzo escolar",
    descripcion:
      "Acompañamos al alumnado en su día a día académico para reforzar los contenidos de clase, resolver dudas y mejorar sus resultados.",
    puntos: [
      "Apoyo con los deberes y tareas",
      "Resolución de dudas",
      "Refuerzo de contenidos",
    ],
  },
  {
    numero: "02",
    titulo: "Preparación de exámenes",
    descripcion:
      "Organizamos el estudio y trabajamos los contenidos más importantes para afrontar los exámenes con mayor seguridad.",
    puntos: [
      "Planificación del estudio",
      "Repaso de los temas",
      "Ejercicios prácticos",
    ],
  },
  {
    numero: "03",
    titulo: "Atención personalizada",
    descripcion:
      "Adaptamos las clases al ritmo, las necesidades y las dificultades de cada estudiante.",
    puntos: [
      "Seguimiento individual",
      "Detección de dificultades",
      "Objetivos de aprendizaje",
    ],
  },
];

export default function PrimariaYESO() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-blue-50 via-white to-green-50">
      {/* HERO */}
      <section className="mx-auto max-w-7xl px-6 pb-16 pt-12">
        <div className="grid items-center gap-12 rounded-3xl bg-white p-8 shadow-lg md:grid-cols-2 md:p-12">
          <div>
            <span className="mb-5 inline-flex rounded-full bg-green-100 px-4 py-2 text-sm font-semibold text-green-800">
              Refuerzo escolar personalizado
            </span>

            <h1 className="mb-6 text-4xl font-extrabold leading-tight text-blue-950 md:text-5xl">
              Clases particulares de{" "}
              <span className="text-green-600">Primaria y ESO</span>
            </h1>

            <p className="mb-5 text-lg leading-relaxed text-gray-600">
              En Mente Abierta ofrecemos clases particulares y apoyo escolar
              para estudiantes de Educación Primaria y Secundaria. Nuestro
              objetivo es ayudar a cada alumno a comprender mejor las
              asignaturas, adquirir buenos hábitos de estudio y ganar confianza
              en su aprendizaje.
            </p>

            <p className="mb-8 leading-relaxed text-gray-600">
              Trabajamos de forma personalizada, adaptándonos al nivel, ritmo
              y necesidades de cada estudiante, con clases online y
              presenciales en Málaga, Nerja y Vélez-Málaga.
            </p>

            <div className="flex flex-col gap-3 sm:flex-row">
              <Link
                href="/reservas?servicio=primariayeso"
                className="rounded-xl bg-blue-900 px-7 py-4 text-center font-semibold text-white transition hover:bg-blue-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-900"
              >
                Reserva tu clase
              </Link>

              <a
                href="https://wa.me/34600000000"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-xl border-2 border-green-600 px-7 py-4 text-center font-semibold text-green-700 transition hover:bg-green-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-700"
              >
                Consultar por WhatsApp
              </a>
            </div>
            <p className="mt-3 text-xs text-gray-500">
              Sustituye el número de WhatsApp de ejemplo por el teléfono real
              antes de publicar.
            </p>
          </div>

          <div className="relative min-h-[300px] overflow-hidden rounded-2xl md:min-h-[470px]">
            <Image
              src="/primariayeso.jpeg"
              alt="Clases particulares y refuerzo escolar para Primaria y ESO"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* SERVICIOS */}
      <section className="mx-auto max-w-7xl px-6 py-12">
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <span className="font-semibold uppercase tracking-wider text-green-700">
            ¿Cómo podemos ayudarte?
          </span>
          <h2 className="mb-4 mt-3 text-3xl font-bold text-blue-950 md:text-4xl">
            Apoyo escolar adaptado a cada alumno
          </h2>
          <p className="text-gray-600">
            Cada estudiante aprende de una manera diferente. Por eso,
            adaptamos nuestras clases para trabajar sus necesidades y ayudarle
            a avanzar con confianza.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {servicios.map((servicio) => (
            <article
              key={servicio.numero}
              className="rounded-2xl border border-blue-100 bg-white p-7 shadow-md transition duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <span className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-green-100 font-bold text-green-700">
                {servicio.numero}
              </span>

              <h3 className="mb-3 text-xl font-bold text-blue-950">
                {servicio.titulo}
              </h3>

              <p className="mb-5 leading-relaxed text-gray-600">
                {servicio.descripcion}
              </p>

              <ul className="space-y-2">
                {servicio.puntos.map((punto) => (
                  <li key={punto} className="flex items-start gap-2 text-sm text-gray-600">
                    <span className="font-bold text-green-600">✓</span>
                    {punto}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      {/* ASIGNATURAS */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto mb-10 max-w-3xl text-center">
            <span className="font-semibold uppercase tracking-wider text-green-700">
              Refuerzo por materias
            </span>
            <h2 className="mb-4 mt-3 text-3xl font-bold text-blue-950 md:text-4xl">
              Clases particulares de diferentes asignaturas
            </h2>
            <p className="text-gray-600">
              Reforzamos las principales materias de Primaria y ESO,
              trabajando tanto la comprensión como la aplicación práctica de
              los contenidos.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {asignaturas.map((asignatura) => (
              <article
                key={asignatura.nombre}
                className="rounded-2xl border border-green-100 bg-green-50/60 p-6 transition hover:border-green-300 hover:shadow-md"
              >
                <div className="mb-3 flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-green-100 text-lg font-bold text-green-700">
                    ✓
                  </span>
                  <h3 className="font-bold text-blue-950">
                    {asignatura.nombre}
                  </h3>
                </div>
                <p className="text-sm leading-relaxed text-gray-600">
                  {asignatura.descripcion}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* METODOLOGÍA */}
      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-10 md:grid-cols-2 md:items-center">
          <div>
            <span className="font-semibold uppercase tracking-wider text-green-700">
              Nuestra metodología
            </span>
            <h2 className="mb-6 mt-3 text-3xl font-bold text-blue-950 md:text-4xl">
              Aprender comprendiendo, avanzar con confianza
            </h2>

            <p className="mb-5 leading-relaxed text-gray-600">
              No se trata únicamente de hacer deberes o preparar un examen.
              Buscamos que cada alumno comprenda lo que estudia, desarrolle
              autonomía y aprenda a organizar su trabajo.
            </p>

            <p className="leading-relaxed text-gray-600">
              Para conseguirlo, adaptamos las explicaciones, actividades y
              ejercicios al nivel de cada estudiante, respetando su ritmo de
              aprendizaje y reforzando los aspectos que más necesita trabajar.
            </p>
          </div>

          <div className="rounded-3xl bg-blue-950 p-8 text-white shadow-xl md:p-10">

            <ul className="space-y-5">
              {[
                ["Comprensión", "Entender los conceptos antes de memorizarlos."],
                ["Organización", "Mejorar los hábitos y la planificación del estudio."],
                ["Práctica", "Resolver ejercicios y aplicar lo aprendido."],
                ["Autonomía", "Desarrollar seguridad y confianza al estudiar."],
                ["Seguimiento", "Observar los avances y adaptar el trabajo."],
              ].map(([titulo, descripcion]) => (
                <li key={titulo} className="flex gap-4">
                  <span className="mt-1 font-bold text-green-400">✓</span>
                  <div>
                    <h4 className="font-semibold">{titulo}</h4>
                    <p className="mt-1 text-sm leading-relaxed text-blue-100">
                      {descripcion}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* MODALIDADES */}
      <section className="bg-blue-900 py-16 text-white">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto mb-10 max-w-3xl text-center">
            <p className="leading-relaxed text-blue-100">
              Elige la modalidad que mejor se adapte a las necesidades del
              estudiante y a la organización familiar.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <article className="rounded-2xl bg-white/10 p-8">
              <p className="leading-relaxed text-blue-100">
                Clases presenciales. Atención cercana y personalizada en las zonas de Málaga,
                Nerja y Vélez-Málaga, según disponibilidad.
              </p>
            </article>

            <article className="rounded-2xl bg-white/10 p-8">
              <p className="leading-relaxed text-blue-100">
                Clases online. Aprende desde casa con sesiones adaptadas al nivel del alumno,
                sin necesidad de desplazamientos.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="rounded-3xl bg-gradient-to-r from-green-600 to-green-700 px-8 py-12 text-center text-white shadow-xl md:px-16">

          <p className="mx-auto mb-8 max-w-2xl leading-relaxed text-green-50">
            Ayuda a tu hijo a avanzar en sus estudios, cuéntanos qué necesita y encontraremos la mejor forma de
            acompañarle en su aprendizaje.
          </p>

          <Link
            href="/reservas?servicio=primariayeso"
            className="inline-flex rounded-xl bg-white px-8 py-4 font-bold text-green-800 transition hover:bg-green-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Solicitar información
          </Link>
        </div>
      </section>

      {/* CONTACTO */}
      <section className="mx-auto max-w-7xl px-6 pb-20">
        <div className="grid gap-10 rounded-3xl bg-white p-8 shadow-lg md:grid-cols-2 md:p-12">
          <div>
            <span className="font-semibold uppercase tracking-wider text-green-700">
              Estamos aquí para ayudarte
            </span>
            <h2 className="mb-5 mt-3 text-3xl font-bold text-blue-950">
              Contacta con Mente Abierta
            </h2>
            <p className="mb-5 leading-relaxed text-gray-600">
              Si buscas clases particulares de Primaria o ESO, refuerzo
              escolar o apoyo en alguna asignatura, ponte en contacto con
              nosotros.
            </p>
            <p className="leading-relaxed text-gray-600">
              Estudiaremos las necesidades del alumno para orientarte sobre
              cómo podemos ayudarle.
            </p>
          </div>

          <div>
            <ContactForm />
          </div>
        </div>
      </section>
    </main>
  );
}
