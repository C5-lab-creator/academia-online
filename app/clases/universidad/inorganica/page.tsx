
import Link from "next/link";
import Image from "next/image";
import ContactForm from "./contact";

export const metadata = {
  title: "Clases Particulares de Química Inorgánica Universitaria | Mente Abierta",
  description:
    "Clases particulares de Química Inorgánica para estudiantes universitarios de Química, Farmacia y otras carreras científicas. Refuerzo de formulación, estructura atómica, enlace químico, química de coordinación y reactividad. Clases online y presenciales en Málaga, Nerja y Vélez-Málaga.",
};

const contenidos = [
  {
    icon: "⚛️",
    title: "Estructura atómica y configuración electrónica",
    description:
      "Modelos atómicos, orbitales, números cuánticos, configuraciones electrónicas y relación entre la estructura electrónica y las propiedades de los elementos.",
    temas: [
      "Modelos atómicos y evolución histórica.",
      "Números cuánticos y orbitales atómicos.",
      "Configuraciones electrónicas y excepciones.",
      "Principio de Aufbau, Pauli y regla de Hund.",
    ],
  },
  {
    icon: "🧪",
    title: "Tabla periódica y propiedades periódicas",
    description:
      "Estudio de la organización de los elementos y de las tendencias periódicas que permiten explicar su comportamiento químico.",
    temas: [
      "Organización de la tabla periódica.",
      "Radio atómico e iónico.",
      "Energía de ionización y afinidad electrónica.",
      "Electronegatividad y carácter metálico.",
    ],
  },
  {
    icon: "🔗",
    title: "Enlace químico y geometría molecular",
    description:
      "Comprensión de los distintos tipos de enlace y de cómo determinan la estructura, estabilidad y propiedades de las sustancias.",
    temas: [
      "Enlace iónico, covalente y metálico.",
      "Estructuras de Lewis y regla del octeto.",
      "Teoría de repulsión de pares electrónicos (RPECV).",
      "Teoría de enlace de valencia y orbitales moleculares.",
      "Polaridad molecular y fuerzas intermoleculares.",
    ],
  },
  {
    icon: "📝",
    title: "Formulación y nomenclatura inorgánica",
    description:
      "Aprendizaje y aplicación de las reglas de formulación y nomenclatura de los principales compuestos inorgánicos.",
    temas: [
      "Óxidos, peróxidos e hidruros.",
      "Hidróxidos, ácidos y oxoácidos.",
      "Sales binarias y oxisales.",
      "Nomenclatura de composición y de Stock.",
      "Formulación de compuestos de coordinación.",
    ],
  },
  {
    icon: "🧬",
    title: "Química de coordinación",
    description:
      "Estudio de los compuestos de coordinación, sus estructuras, propiedades y comportamiento químico.",
    temas: [
      "Metales de transición y formación de complejos.",
      "Ligandos y número de coordinación.",
      "Nomenclatura de compuestos de coordinación.",
      "Geometría y estereoquímica de complejos.",
      "Teoría del campo cristalino y desdoblamiento de orbitales.",
      "Propiedades magnéticas y color de los complejos.",
    ],
  },
  {
    icon: "🔥",
    title: "Elementos y reactividad inorgánica",
    description:
      "Análisis de las propiedades y reacciones características de los elementos representativos y de transición.",
    temas: [
      "Propiedades de los elementos de los bloques s y p.",
      "Metales de transición y sus estados de oxidación.",
      "Reacciones de oxidación-reducción.",
      "Diagramas de potenciales y estabilidad.",
      "Reactividad de los principales grupos de la tabla periódica.",
    ],
  },
  {
    icon: "🔬",
    title: "Sólidos inorgánicos y materiales",
    description:
      "Introducción a las estructuras cristalinas y a la relación entre composición, estructura y propiedades de los sólidos.",
    temas: [
      "Redes cristalinas y celdas unidad.",
      "Tipos de sólidos y estructuras iónicas.",
      "Defectos cristalinos.",
      "Propiedades de materiales inorgánicos.",
    ],
  },
  {
    icon: "📐",
    title: "Problemas y preparación de exámenes",
    description:
      "Aplicación de los conocimientos teóricos mediante ejercicios, problemas y modelos de examen adaptados a cada asignatura.",
    temas: [
      "Resolución de problemas de estructura atómica.",
      "Ejercicios de enlace y geometría molecular.",
      "Formulación y nomenclatura.",
      "Problemas de coordinación y campo cristalino.",
      "Preparación de parciales y exámenes finales.",
    ],
  },
];

const grados = [
  {
    icon: "⚗️",
    title: "Química",
    description:
      "Estructura atómica, enlace químico, propiedades periódicas, formulación inorgánica y reactividad de los elementos.",
  },
  {
    icon: "💊",
    title: "Farmacia",
    description:
      "Química de los elementos, compuestos inorgánicos, equilibrio químico y propiedades de sustancias de interés farmacéutico.",
  },
  {
    icon: "🩺",
    title: "Medicina",
    description:
      "Fundamentos químicos de los elementos, equilibrio ácido-base, disoluciones y compuestos inorgánicos de interés biológico.",
  },
  {
    icon: "🔬",
    title: "Bioquímica",
    description:
      "Elementos químicos esenciales, iones metálicos, complejos de coordinación y propiedades de los compuestos inorgánicos.",
  },
  {
    icon: "🧬",
    title: "Biotecnología",
    description:
      "Fundamentos de química inorgánica, propiedades de los elementos, reacciones químicas y aplicaciones en procesos biotecnológicos.",
  },
  {
    icon: "🧫",
    title: "Biología",
    description:
      "Elementos esenciales para los seres vivos, química de los iones, disoluciones y fundamentos químicos de los sistemas biológicos.",
  },
  {
    icon: "⚙️",
    title: "Ingeniería Química",
    description:
      "Reactividad de los elementos, formulación, enlace químico, propiedades de los materiales y procesos químicos.",
  },
  {
    icon: "🌱",
    title: "Ciencias Ambientales",
    description:
      "Química de los elementos, compuestos inorgánicos, metales pesados y procesos químicos relacionados con el medioambiente.",
  },
  {
    icon: "🥼",
    title: "Ciencia y Tecnología de los Alimentos",
    description:
      "Composición mineral, propiedades de los elementos, sales, minerales y fundamentos químicos de los alimentos.",
  },
  {
    icon: "📐",
    title: "Física",
    description:
      "Estructura atómica, configuración electrónica, enlace químico y propiedades físicas y químicas de los materiales.",
  },
  {
    icon: "🪨",
    title: "Geología",
    description:
      "Composición química de minerales, estructuras cristalinas, propiedades de los elementos y formación de compuestos inorgánicos.",
  },
  {
    icon: "🌊",
    title: "Ciencias del Mar",
    description:
      "Química de los elementos en medios acuáticos, sales minerales, equilibrios químicos y composición del agua marina.",
  },
];

export default function Universidad() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-blue-50 via-white to-green-50 py-12 px-6">

      <div className="max-w-7xl mx-auto">

        {/* CABECERA */}

        <div className="bg-white rounded-3xl shadow-xl p-8 mb-12">

          <div className="flex flex-col md:flex-row items-center gap-10">

            <div className="flex-1">

              <span className="inline-block bg-blue-50 text-blue-800 font-semibold px-4 py-2 rounded-full text-sm mb-5">
                Formación universitaria · Ciencias
              </span>

              <h1 className="text-4xl md:text-5xl font-bold text-blue-900 mb-6">
                Clases particulares de Química Inorgánica
              </h1>

              <p className="text-gray-700 text-lg leading-8 mb-6">
                Clases particulares de Química Inorgánica para estudiantes
                universitarios de diferentes grados, especialmente de
                Química, Farmacia y otras titulaciones científicas.
                Trabajamos la formulación, estructura atómica, enlace químico,
                química de coordinación y reactividad mediante explicaciones
                claras y resolución de problemas.
              </p>

              <p className="text-gray-700 text-lg leading-8 mb-8">
                Adaptamos las clases al temario de cada universidad y a las
                necesidades del estudiante, con preparación de ejercicios,
                prácticas y exámenes universitarios. Clases online y
                presenciales en Málaga, Nerja y Vélez-Málaga.
              </p>

              <Link
                href="/reservas?servicio=quimicainorganica"
                className="inline-block bg-blue-900 hover:bg-blue-700 text-white px-8 py-4 rounded-xl font-semibold transition shadow-lg"
              >
                Reservar una clase
              </Link>

            </div>

            <div className="w-full md:w-96">

              <Image
                src="/quimicainorganica.jpeg"
                alt="Clases particulares de Química Inorgánica universitaria"
                width={450}
                height={320}
                priority
                className="rounded-2xl shadow-lg object-cover w-full"
              />

            </div>

          </div>

        </div>

        {/* INTRODUCCIÓN */}

        <section className="max-w-5xl mx-auto text-center mb-14">

          <h2 className="text-3xl font-bold text-blue-900 mb-5">
            Aprende Química Inorgánica con clases personalizadas
          </h2>

          <p className="text-gray-700 text-lg leading-8">
            La Química Inorgánica estudia la composición, estructura,
            propiedades y reactividad de los elementos y sus compuestos.
            Es una materia importante en distintas titulaciones científicas
            y sanitarias. Te ayudamos a comprender los fundamentos de la
            asignatura, relacionar los conceptos teóricos y resolver
            problemas universitarios con mayor seguridad.
          </p>

        </section>

        {/* SERVICIOS */}

        <h2 className="text-3xl font-bold text-blue-900 text-center mb-8">
          ¿Qué ofrecemos en nuestras clases de Química Inorgánica?
        </h2>

        <div className="grid md:grid-cols-3 gap-8 mb-14">

          <div className="bg-white rounded-3xl shadow-xl p-8">
            <div className="text-5xl mb-4">⚛️</div>
            <h3 className="text-xl font-bold text-blue-900 mb-4">
              Clases personalizadas
            </h3>
            <p className="text-gray-700 leading-7">
              Explicaciones adaptadas al nivel y ritmo de aprendizaje de
              cada estudiante. Reforzamos los fundamentos de la Química
              Inorgánica para conseguir una comprensión sólida de la
              asignatura.
            </p>
          </div>

          <div className="bg-white rounded-3xl shadow-xl p-8">
            <div className="text-5xl mb-4">📚</div>
            <h3 className="text-xl font-bold text-blue-900 mb-4">
              Preparación de exámenes
            </h3>
            <p className="text-gray-700 leading-7">
              Resolución de problemas, boletines, ejercicios de formulación,
              química de coordinación, reactividad y preparación específica
              para parciales y exámenes finales universitarios.
            </p>
          </div>

          <div className="bg-white rounded-3xl shadow-xl p-8">
            <div className="text-5xl mb-4">💻</div>
            <h3 className="text-xl font-bold text-blue-900 mb-4">
              Clases online y presenciales
            </h3>
            <p className="text-gray-700 leading-7">
              Clases online en directo mediante pizarra digital y
              posibilidad de clases presenciales en Málaga, Nerja y
              Vélez-Málaga, con seguimiento personalizado.
            </p>
          </div>

        </div>

        {/* GRADOS UNIVERSITARIOS RELACIONADOS */}

        <section className="mx-auto mb-14 overflow-hidden rounded-3xl border border-blue-50 bg-white p-8 shadow-xl md:p-12">

          <div className="mx-auto mb-10 max-w-3xl text-center">

            <span className="inline-block rounded-full bg-green-50 px-4 py-2 text-sm font-semibold text-green-800 mb-5">
              Titulaciones universitarias
            </span>

            <h2 className="mb-5 text-3xl font-bold text-blue-900">
              ¿En qué grados universitarios se estudia Química Inorgánica?
            </h2>

            <p className="text-lg leading-8 text-gray-700">
              La Química Inorgánica y sus contenidos relacionados aparecen
              en diferentes grados universitarios de ciencias, ingeniería
              y ciencias de la salud. Estas son algunas de las titulaciones
              en las que puedes necesitar apoyo con esta materia.
            </p>

          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

            {grados.map((grado) => (
              <article
                key={grado.title}
                className="rounded-3xl bg-[#f6f9f7] p-6 transition duration-300 hover:-translate-y-1 hover:shadow-lg"
              >

                <div className="mb-4 text-4xl" aria-hidden="true">
                  {grado.icon}
                </div>

                <h3 className="mb-3 text-lg font-bold text-blue-900">
                  {grado.title}
                </h3>

                <p className="text-sm leading-6 text-slate-600">
                  {grado.description}
                </p>

              </article>
            ))}

          </div>

          <p className="mt-8 text-center text-sm leading-6 text-gray-500">
            También podemos valorar otras titulaciones y asignaturas
            relacionadas. La presencia y denominación de Química Inorgánica
            pueden variar según la universidad y el plan de estudios.
            Consulta con nosotros el programa de tu universidad para
            comprobar cómo podemos ayudarte.
          </p>

        </section>

        {/* CONTENIDOS AMPLIADOS */}

        <section className="mb-14">

          <div className="text-center mb-10">

            <h2 className="text-3xl font-bold text-blue-900 mb-5">
              Contenidos de Química Inorgánica
            </h2>

            <p className="text-gray-700 text-lg leading-8 max-w-3xl mx-auto">
              Trabajamos los principales bloques de la Química Inorgánica
              universitaria mediante explicaciones teóricas, ejemplos
              prácticos y resolución de ejercicios. Adaptamos cada clase
              al programa y a los materiales de tu universidad.
            </p>

          </div>

          <div className="grid md:grid-cols-2 gap-7">

            {contenidos.map((contenido) => (
              <article
                key={contenido.title}
                className="bg-white rounded-3xl shadow-lg p-8 border border-blue-50 hover:shadow-xl transition duration-300"
              >

                <div className="text-4xl mb-5">
                  {contenido.icon}
                </div>

                <h3 className="text-xl font-bold text-blue-900 mb-4">
                  {contenido.title}
                </h3>

                <p className="text-gray-700 leading-7 mb-5">
                  {contenido.description}
                </p>

                <ul className="space-y-3 text-gray-700">
                  {contenido.temas.map((tema) => (
                    <li key={tema} className="flex gap-2 leading-6">
                      <span className="text-green-600 font-bold">✓</span>
                      <span>{tema}</span>
                    </li>
                  ))}
                </ul>

              </article>
            ))}

          </div>

        </section>

        {/* METODOLOGÍA */}

        <div className="bg-white rounded-3xl shadow-xl p-10 mb-12">

          <h2 className="text-3xl font-bold text-blue-900 mb-8">
            Nuestra metodología de enseñanza
          </h2>

          <p className="text-gray-700 text-lg leading-8 mb-8">
            Nuestro objetivo es que comprendas la asignatura y aprendas
            a aplicar los conocimientos en los ejercicios y exámenes.
            Para ello, organizamos las clases según tus necesidades
            y el nivel de dificultad de cada bloque.
          </p>

          <div className="grid md:grid-cols-2 gap-8 text-gray-700">

            <ul className="space-y-4">
              <li>✅ Explicación clara y estructurada de la teoría.</li>
              <li>✅ Resolución guiada de ejercicios y problemas.</li>
              <li>✅ Repaso de formulación y nomenclatura.</li>
              <li>✅ Preparación de prácticas de laboratorio.</li>
            </ul>

            <ul className="space-y-4">
              <li>✅ Clases online con pizarra digital.</li>
              <li>✅ Material de apoyo personalizado.</li>
              <li>✅ Seguimiento continuo del aprendizaje.</li>
              <li>✅ Simulación y resolución de exámenes.</li>
            </ul>

          </div>

        </div>

        {/* MODALIDADES */}

        <div className="bg-blue-900 text-white rounded-3xl shadow-xl p-10 mb-12">

          <h2 className="text-3xl font-bold mb-6">
            Modalidades de las clases de Química Inorgánica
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

        {/* SEO LOCAL */}

        <section className="max-w-5xl mx-auto mb-14">

          <h2 className="text-3xl font-bold text-blue-900 mb-6">
            Clases de Química Inorgánica presenciales en Málaga y online en toda España
          </h2>

          <p className="text-gray-700 leading-8 mb-5">
            En Mente Abierta ofrecemos apoyo académico en Química Inorgánica
            para estudiantes universitarios que necesitan reforzar la teoría,
            practicar problemas o preparar exámenes. Disponemos de atención
            presencial en Málaga, Nerja y Vélez-Málaga, según disponibilidad.
          </p>

          <p className="text-gray-700 leading-8">
            También impartimos clases particulares online para estudiantes
            de cualquier punto de España. Trabajamos con los apuntes,
            ejercicios y materiales de cada asignatura para adaptar las
            explicaciones al programa de tu universidad.
          </p>

        </section>

        {/* FAQ */}

        <section className="max-w-5xl mx-auto mb-14">

          <h2 className="text-3xl font-bold text-blue-900 text-center mb-10">
            Preguntas frecuentes sobre Química Inorgánica
          </h2>

          <div className="space-y-5">

            <article className="bg-white rounded-2xl shadow-md p-6">
              <h3 className="text-lg font-bold text-blue-900 mb-3">
                ¿Ofrecéis clases de Química Inorgánica para universitarios?
              </h3>
              <p className="text-gray-700 leading-7">
                Sí. Ofrecemos clases particulares para estudiantes
                universitarios, adaptadas al grado, temario y necesidades
                de cada alumno.
              </p>
            </article>

            <article className="bg-white rounded-2xl shadow-md p-6">
              <h3 className="text-lg font-bold text-blue-900 mb-3">
                ¿Qué temas de Química Inorgánica puedo preparar?
              </h3>
              <p className="text-gray-700 leading-7">
                Podemos trabajar estructura atómica, tabla periódica,
                enlace químico, formulación, nomenclatura, química de
                coordinación, reactividad y resolución de problemas.
                Adaptamos las clases al contenido de tu asignatura.
              </p>
            </article>

            <article className="bg-white rounded-2xl shadow-md p-6">
              <h3 className="text-lg font-bold text-blue-900 mb-3">
                ¿Puedo preparar un examen de Química Inorgánica?
              </h3>
              <p className="text-gray-700 leading-7">
                Sí. Repasamos los contenidos del examen, resolvemos
                ejercicios y problemas similares a los de tus
                evaluaciones y reforzamos los apartados que te resulten
                más complicados.
              </p>
            </article>

            <article className="bg-white rounded-2xl shadow-md p-6">
              <h3 className="text-lg font-bold text-blue-900 mb-3">
                ¿Ofrecéis clases online?
              </h3>
              <p className="text-gray-700 leading-7">
                Sí. Las clases online se realizan en directo mediante
                herramientas digitales y pizarra virtual, con atención
                individualizada.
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

          </div>

        </section>

        {/* CTA */}

        <div className="text-center mb-14">

          <div className="bg-gradient-to-r from-blue-900 to-blue-700 rounded-3xl p-10 md:p-14 text-white shadow-xl">

            <h2 className="text-3xl font-bold mb-5">
              ¿Necesitas ayuda con Química Inorgánica?
            </h2>

            <p className="text-blue-100 text-lg mb-8">
              Contacta con Mente Abierta y encuentra el apoyo académico
              que necesitas para avanzar en tus estudios universitarios.
            </p>

            <Link
              href="/reservas?servicio=quimicainorganica"
              className="inline-block bg-green-600 hover:bg-green-700 text-white text-lg font-bold px-10 py-5 rounded-2xl transition"
            >
              Reservar una clase
            </Link>

          </div>

        </div>

        {/* CONTACTO */}

        <div className="bg-white rounded-3xl shadow-xl p-10">

          <h2 className="text-3xl font-bold text-blue-900 mb-4">
            ¿Necesitas más información?
          </h2>

          <p className="text-gray-700 text-lg mb-8">
            Si necesitas ayuda con Química Inorgánica, quieres preparar
            un examen universitario o deseas consultar disponibilidad
            de clases particulares, ponte en contacto con nosotros.
            Estaremos encantados de ofrecerte asesoramiento personalizado.
          </p>

          <ContactForm />

        </div>

      </div>

    </main>
  );
}
