
import Link from "next/link";
import Image from "next/image";
import ContactForm from "./contact";

export const metadata = {
  title:
    "Clases de Química General Universitaria en Málaga y Online | Mente Abierta",
  description:
    "Clases particulares de Química General para estudiantes universitarios. Refuerzo de formulación, estequiometría, estructura atómica, enlaces químicos, disoluciones y equilibrio químico. Clases online en toda España y presenciales en Málaga.",
  keywords: [
    "clases particulares de química general",
    "clases de química general universitaria",
    "profesor particular de química universitaria",
    "química general universidad online",
    "clases de química general online",
    "preparación exámenes química universidad",
    "problemas de química general resueltos",
    "formulación química universitaria",
    "estequiometría universidad",
    "estructura atómica y enlaces químicos",
    "equilibrio químico universitario",
    "clases particulares química Málaga",
    "clases química Nerja",
    "clases química Vélez-Málaga",
    "clases química UNED",
  ],
};

const temas = [
  {
    icon: "⚗️",
    title: "Fundamentos de química",
    description:
      "Estructura atómica, tabla periódica, propiedades de los elementos y conceptos fundamentales.",
  },
  {
    icon: "🧪",
    title: "Formulación y estequiometría",
    description:
      "Formulación química, nomenclatura, reacciones químicas, cálculos y problemas estequiométricos.",
  },
  {
    icon: "🔬",
    title: "Enlace químico",
    description:
      "Enlaces iónicos, covalentes y metálicos, geometría molecular y fuerzas intermoleculares.",
  },
  {
    icon: "💧",
    title: "Disoluciones y equilibrio",
    description:
      "Concentraciones, propiedades de las disoluciones, equilibrio químico y cálculos relacionados.",
  },
  {
    icon: "📐",
    title: "Ácido-base y redox",
    description:
      "Equilibrios ácido-base, pH, reacciones de oxidación-reducción y electroquímica.",
  },
  {
    icon: "📝",
    title: "Problemas y exámenes",
    description:
      "Resolución de boletines, ejercicios universitarios y preparación de parciales y finales.",
  },
];

const carreras = [
  {
    icon: "⚗️",
    title: "Química",
    description:
      "Fundamentos químicos, estructura atómica, enlaces, equilibrio y reactividad de los elementos.",
  },
  {
    icon: "⚙️",
    title: "Ingeniería Química",
    description:
      "Bases químicas aplicadas a procesos industriales, cálculos y transformaciones de la materia.",
  },
  {
    icon: "🧬",
    title: "Biología",
    description:
      "Fundamentos químicos de los procesos biológicos y composición molecular de los seres vivos.",
  },
  {
    icon: "🔬",
    title: "Bioquímica",
    description:
      "Bases químicas de las biomoléculas, sus propiedades y las reacciones bioquímicas.",
  },
  {
    icon: "🧫",
    title: "Biotecnología",
    description:
      "Fundamentos químicos aplicados a procesos biotecnológicos y sistemas biológicos.",
  },
  {
    icon: "💊",
    title: "Farmacia",
    description:
      "Química aplicada a medicamentos, principios activos, disoluciones y propiedades de las sustancias.",
  },
  {
    icon: "🩺",
    title: "Medicina",
    description:
      "Fundamentos químicos relacionados con los procesos fisiológicos y la composición de los organismos.",
  },
  {
    icon: "🐾",
    title: "Veterinaria",
    description:
      "Bases químicas de los procesos biológicos y fisiológicos de los animales.",
  },
  {
    icon: "🌱",
    title: "Ciencias Ambientales",
    description:
      "Química del medio ambiente, contaminación, composición del agua y transformaciones químicas.",
  },
  {
    icon: "⚛️",
    title: "Física",
    description:
      "Fundamentos de estructura atómica, propiedades de la materia y principios fisicoquímicos.",
  },
  {
    icon: "🥗",
    title: "Ciencia y Tecnología de los Alimentos",
    description:
      "Composición química de los alimentos, reacciones, propiedades y transformaciones.",
  },
  {
    icon: "🍎",
    title: "Nutrición Humana y Dietética",
    description:
      "Bases químicas de los nutrientes, biomoléculas y composición de los alimentos.",
  },
  {
    icon: "🏗️",
    title: "Ingeniería de Materiales",
    description:
      "Fundamentos químicos de la composición, estructura y propiedades de los materiales.",
  },
  {
    icon: "🌊",
    title: "Ciencias del Mar",
    description:
      "Química del agua marina, composición, equilibrio y procesos químicos oceánicos.",
  },
];

export default function Universidad() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-blue-50 via-white to-green-50">

      {/* CABECERA */}

      <section className="px-6 pt-12 pb-16">
        <div className="max-w-7xl mx-auto bg-white rounded-3xl shadow-xl overflow-hidden">
          <div className="grid md:grid-cols-2 items-center gap-10 p-8 md:p-12">

            <div>
              <span className="inline-block bg-blue-50 text-blue-800 font-semibold px-4 py-2 rounded-full text-sm mb-5">
                Formación universitaria · Ciencias
              </span>

              <h1 className="text-4xl md:text-5xl font-bold text-blue-950 leading-tight mb-6">
                Clases particulares de Química General para Universidad
              </h1>

              <p className="text-gray-700 text-lg leading-8 mb-6">
                Clases particulares de Química General para estudiantes
                universitarios, adaptadas al nivel y objetivos de cada alumno.
                Aprenderás los fundamentos de la química de forma clara y
                práctica, reforzando la comprensión de los conceptos y su
                aplicación en ejercicios y problemas.
              </p>

              <p className="text-gray-600 leading-7 mb-8">
                Ofrecemos clases online para estudiantes de toda España y
                atención presencial en Málaga, Nerja y Vélez-Málaga,
                según disponibilidad.
              </p>

              <Link
                href="/reservas?servicio=quimicageneral"
                className="inline-flex items-center justify-center bg-blue-900 hover:bg-blue-700 text-white px-8 py-4 rounded-xl font-semibold transition shadow-lg"
              >
                Reservar una clase
              </Link>
            </div>

            <div className="relative">
              <Image
                src="/quimicageneral.jpeg"
                alt="Clases particulares de Química General universitaria en Mente Abierta"
                width={650}
                height={480}
                priority
                sizes="(max-width: 768px) 100vw, 50vw"
                className="rounded-2xl shadow-lg object-cover w-full"
              />
            </div>

          </div>
        </div>
      </section>

      {/* INTRODUCCIÓN */}

      <section className="max-w-5xl mx-auto px-6 pb-14 text-center">
        <h2 className="text-3xl font-bold text-blue-900 mb-5">
          Aprende Química General con clases personalizadas
        </h2>

        <p className="text-gray-700 text-lg leading-8">
          La Química General es una asignatura fundamental en numerosos
          grados universitarios. Nuestro objetivo es ayudarte a comprender
          la teoría, dominar los procedimientos de resolución y afrontar
          tus exámenes con mayor seguridad. Trabajamos desde las bases
          hasta los problemas de mayor dificultad, adaptando las clases
          a tu temario universitario.
        </p>
      </section>

      {/* GRADOS UNIVERSITARIOS RELACIONADOS */}

      <section className="max-w-7xl mx-auto px-6 pb-16">
        <div className="bg-white rounded-3xl shadow-xl p-8 md:p-12 border border-blue-50">

          <div className="text-center mb-10">
            <span className="inline-block bg-green-50 text-green-800 font-semibold px-4 py-2 rounded-full text-sm mb-5">
              Orientación académica
            </span>

            <h2 className="text-3xl font-bold text-blue-900 mb-5">
              ¿En qué carreras universitarias se estudia Química General?
            </h2>

            <p className="text-gray-700 text-lg leading-8 max-w-3xl mx-auto">
              La Química General es una asignatura básica en numerosos
              grados universitarios de ciencias, ingeniería y ciencias
              de la salud. Estos son algunos de los estudios en los que
              puedes necesitar apoyo con esta materia.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {carreras.map((carrera) => (
              <article
                key={carrera.title}
                className="rounded-3xl bg-[#f6f9f7] border border-[#edf2ee] p-6 transition duration-300 hover:-translate-y-1 hover:shadow-lg hover:bg-white"
              >
                <div className="text-3xl mb-4" aria-hidden="true">
                  {carrera.icon}
                </div>

                <h3 className="text-lg font-bold text-blue-900 mb-3">
                  {carrera.title}
                </h3>

                <p className="text-gray-600 text-sm leading-6">
                  {carrera.description}
                </p>
              </article>
            ))}
          </div>

          <p className="text-sm text-gray-500 text-center mt-8 leading-6">
            También podemos valorar otras titulaciones y asignaturas
            relacionadas. Consulta con nosotros el programa de tu
            universidad para comprobar cómo podemos ayudarte.
          </p>

        </div>
      </section>

      {/* CONTENIDOS */}

      <section className="max-w-7xl mx-auto px-6 pb-16">
        <h2 className="text-3xl font-bold text-blue-900 text-center mb-4">
          ¿Qué contenidos de Química General trabajamos?
        </h2>

        <p className="text-gray-600 text-center max-w-3xl mx-auto mb-10">
          Refuerzo de los principales bloques de Química General
          universitaria mediante explicaciones, ejercicios y problemas.
        </p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {temas.map((tema) => (
            <article
              key={tema.title}
              className="bg-white rounded-2xl shadow-lg p-8 border border-blue-50 hover:shadow-xl hover:-translate-y-1 transition duration-300"
            >
              <div className="text-4xl mb-5">{tema.icon}</div>

              <h3 className="text-xl font-bold text-blue-900 mb-4">
                {tema.title}
              </h3>

              <p className="text-gray-700 leading-7">
                {tema.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* QUÉ OFRECEMOS */}

      <section className="max-w-7xl mx-auto px-6 pb-16">
        <h2 className="text-3xl font-bold text-blue-900 text-center mb-10">
          ¿Qué ofrecemos?
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          <article className="bg-white rounded-3xl shadow-xl p-8">
            <div className="text-5xl mb-5">⚗️</div>
            <h3 className="text-xl font-bold text-blue-900 mb-4">
              Clases personalizadas
            </h3>
            <p className="text-gray-700 leading-7">
              Adaptadas al nivel y necesidades de cada estudiante para
              conseguir una comprensión sólida de la asignatura.
            </p>
          </article>

          <article className="bg-white rounded-3xl shadow-xl p-8">
            <div className="text-5xl mb-5">📚</div>
            <h3 className="text-xl font-bold text-blue-900 mb-4">
              Preparación de exámenes
            </h3>
            <p className="text-gray-700 leading-7">
              Resolución de ejercicios, problemas, prácticas y preparación
              específica para exámenes universitarios.
            </p>
          </article>

          <article className="bg-white rounded-3xl shadow-xl p-8">
            <div className="text-5xl mb-5">💻</div>
            <h3 className="text-xl font-bold text-blue-900 mb-4">
              Clases online
            </h3>
            <p className="text-gray-700 leading-7">
              Clases en directo mediante pizarra digital con seguimiento
              individualizado y materiales adaptados.
            </p>
          </article>
        </div>
      </section>

      {/* METODOLOGÍA */}

      <section className="max-w-7xl mx-auto px-6 pb-16">
        <div className="bg-white rounded-3xl shadow-xl p-8 md:p-12">
          <h2 className="text-3xl font-bold text-blue-900 mb-8">
            Nuestra metodología de enseñanza
          </h2>

          <div className="grid md:grid-cols-2 gap-8 text-gray-700">
            <ul className="space-y-5">
              <li>✅ Explicación clara de la teoría.</li>
              <li>✅ Resolución guiada de ejercicios.</li>
              <li>✅ Preparación de prácticas.</li>
              <li>✅ Simulación de exámenes.</li>
            </ul>

            <ul className="space-y-5">
              <li>✅ Clases online con pizarra digital.</li>
              <li>✅ Material personalizado.</li>
              <li>✅ Seguimiento continuo.</li>
              <li>✅ Adaptación al ritmo del estudiante.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* MODALIDADES */}

      <section className="max-w-7xl mx-auto px-6 pb-16">
        <div className="bg-blue-950 text-white rounded-3xl shadow-xl p-8 md:p-12">
          <h2 className="text-3xl font-bold mb-6">
            Modalidades de las clases de Química General
          </h2>

          <div className="grid sm:grid-cols-2 gap-5 text-lg">
            <p>✔ Clases individuales.</p>
            <p>✔ Clases grupales.</p>
            <p>✔ Modalidad online.</p>
            <p>✔ Atención presencial en Málaga, Nerja y Vélez-Málaga.</p>
            <p>✔ Horarios flexibles.</p>
            <p>✔ Preparación de parciales y finales.</p>
          </div>
        </div>
      </section>

      {/* SEO LOCAL */}

      <section className="max-w-5xl mx-auto px-6 pb-16">
        <h2 className="text-3xl font-bold text-blue-900 mb-6">
          Clases de Química General presenciales en Málaga y online en toda España
        </h2>

        <p className="text-gray-700 leading-8 mb-5">
          En Mente Abierta ofrecemos apoyo académico para estudiantes
          universitarios que necesitan reforzar sus conocimientos de
          Química General. Atendemos presencialmente en Málaga, Nerja y
          Vélez-Málaga, sujeto a disponibilidad y organización de las clases.
        </p>

        <p className="text-gray-700 leading-8">
          También impartimos clases particulares online para estudiantes
          de cualquier punto de España, con atención individualizada y
          recursos digitales para trabajar los contenidos y resolver
          ejercicios en directo.
        </p>
      </section>

      {/* FAQ */}

      <section className="max-w-5xl mx-auto px-6 pb-16">
        <h2 className="text-3xl font-bold text-blue-900 text-center mb-10">
          Preguntas frecuentes sobre Química General
        </h2>

        <div className="space-y-5">
          <article className="bg-white rounded-2xl shadow-md p-6">
            <h3 className="text-lg font-bold text-blue-900 mb-3">
              ¿Ofrecéis clases de Química General para universitarios?
            </h3>
            <p className="text-gray-700 leading-7">
              Sí. Ofrecemos clases particulares para estudiantes
              universitarios, adaptadas al grado, temario y necesidades
              de cada alumno.
            </p>
          </article>

          <article className="bg-white rounded-2xl shadow-md p-6">
            <h3 className="text-lg font-bold text-blue-900 mb-3">
              ¿Puedo recibir clases online?
            </h3>
            <p className="text-gray-700 leading-7">
              Sí. Las clases online se realizan en directo mediante
              herramientas digitales y pizarra virtual.
            </p>
          </article>

          <article className="bg-white rounded-2xl shadow-md p-6">
            <h3 className="text-lg font-bold text-blue-900 mb-3">
              ¿Dónde ofrecéis clases presenciales?
            </h3>
            <p className="text-gray-700 leading-7">
              Ofrecemos atención presencial en Málaga, Nerja y
              Vélez-Málaga, según disponibilidad.
            </p>
          </article>

          <article className="bg-white rounded-2xl shadow-md p-6">
            <h3 className="text-lg font-bold text-blue-900 mb-3">
              ¿Ayudáis a preparar exámenes universitarios?
            </h3>
            <p className="text-gray-700 leading-7">
              Sí. Trabajamos ejercicios, boletines, problemas y
              contenidos específicos para preparar parciales y
              exámenes finales.
            </p>
          </article>
        </div>
      </section>

      {/* CTA */}

      <section className="max-w-5xl mx-auto px-6 pb-16 text-center">
        <div className="bg-gradient-to-r from-blue-900 to-blue-700 rounded-3xl p-10 md:p-14 text-white shadow-xl">
          <h2 className="text-3xl font-bold mb-5">
            ¿Necesitas ayuda con Química General?
          </h2>

          <p className="text-blue-100 text-lg mb-8">
            Contacta con Mente Abierta y encuentra el apoyo académico
            que necesitas para avanzar en tus estudios universitarios.
          </p>

          <Link
            href="/reservas?servicio=quimicageneral"
            className="inline-flex bg-green-500 hover:bg-green-600 text-white text-lg font-bold px-10 py-5 rounded-2xl transition"
          >
            Reservar una clase
          </Link>
        </div>
      </section>

      {/* CONTACTO */}

      <section className="max-w-7xl mx-auto px-6 pb-16">
        <div className="bg-white rounded-3xl shadow-xl p-8 md:p-10">
          <h2 className="text-3xl font-bold text-blue-900 mb-4">
            ¿Necesitas más información?
          </h2>

          <p className="text-gray-700 text-lg mb-8">
            Si tienes dudas sobre nuestras clases de Química General,
            la metodología, la disponibilidad o deseas recibir
            asesoramiento personalizado, estaremos encantados de ayudarte.
          </p>

          <ContactForm />
        </div>
      </section>

    </main>
  );
}
