
import Link from "next/link";
import Image from "next/image";
import ContactForm from "./contactForm";

export const metadata = {
  title:
    "Apoyo Educativo para Alumnos con NEE y Profesor Sombra | Mente Abierta",
  description:
    "Apoyo educativo especializado para niños y adolescentes con necesidades educativas especiales (NEE), TEA, TDAH y dificultades de aprendizaje. Refuerzo personalizado y servicio de profesor sombra en Málaga, Nerja y Vélez-Málaga.",
  openGraph: {
    title:
      "Apoyo Educativo para Alumnos con NEE y Profesor Sombra | Mente Abierta",
    description:
      "Atención educativa individualizada para alumnado con TEA, TDAH y dificultades de aprendizaje. Apoyo escolar, estrategias adaptadas y orientación familiar en Málaga y Axarquía.",
    url: "https://academia-menteabierta.com",
    siteName: "Mente Abierta Academia",
    type: "website",
    locale: "es_ES",
  },
};

export default function AlumnosNEE() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-blue-50 via-white to-green-50 py-12 px-6">
      <div className="max-w-7xl mx-auto">

        {/* CABECERA */}

        <div className="bg-white rounded-3xl shadow-xl p-8 mb-12">
          <div className="flex flex-col md:flex-row items-center gap-10">
            <div className="flex-1">
              <span className="inline-block bg-blue-100 text-blue-900 px-4 py-2 rounded-full text-sm font-semibold mb-5">
                Mente Abierta · Apoyo educativo especializado
              </span>

              <h1 className="text-4xl font-bold text-blue-900 mb-6">
                🧩 Apoyo Educativo para Alumnos con Necesidades Educativas Especiales
              </h1>

              <p className="text-gray-700 text-lg leading-8 mb-6">
                En Mente Abierta ofrecemos apoyo educativo personalizado para
                niños y adolescentes con necesidades educativas especiales
                (NEE). Adaptamos la enseñanza a las características, capacidades
                y ritmo de cada estudiante para favorecer su aprendizaje,
                autonomía, participación y bienestar.
              </p>

              <p className="text-gray-700 leading-8 mb-6">
                Trabajamos con alumnado con trastorno del espectro autista
                (TEA), TDAH, dificultades de aprendizaje y otras necesidades
                de apoyo educativo. También ofrecemos orientación a las
                familias y acompañamiento educativo individualizado en Málaga,
                Nerja, Vélez-Málaga y otras localidades de la Axarquía.
              </p>

              <Link
                href="/reservas?servicio=nee"
                className="inline-block bg-blue-900 hover:bg-blue-700 text-white px-8 py-4 rounded-xl font-semibold transition"
              >
                Reservar una sesión
              </Link>
            </div>

            <div className="w-full md:w-96">
              <Image
                src="/nee.jpeg"
                alt="Apoyo educativo individualizado para alumnado con necesidades educativas especiales"
                width={450}
                height={320}
                priority
                sizes="(max-width: 768px) 100vw, 384px"
                className="rounded-2xl shadow-lg object-cover w-full"
              />
            </div>
          </div>
        </div>

        {/* TARJETAS */}

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          <div className="bg-white rounded-3xl shadow-xl p-8">
            <div className="text-5xl mb-4">📚</div>

            <h2 className="text-2xl font-bold text-blue-900 mb-4">
              ¿Qué ofrecemos?
            </h2>

            <p className="text-gray-700 leading-7">
              Clases de refuerzo y apoyo escolar adaptadas a las necesidades de
              cada alumno. Trabajamos los contenidos académicos, la comprensión
              de las tareas y las estrategias necesarias para desarrollar un
              aprendizaje significativo y progresivamente autónomo.
            </p>
          </div>

          <div className="bg-white rounded-3xl shadow-xl p-8">
            <div className="text-5xl mb-4">🧠</div>

            <h2 className="text-2xl font-bold text-blue-900 mb-4">
              Metodología individualizada
            </h2>

            <p className="text-gray-700 leading-7">
              Diseñamos apoyos educativos personalizados mediante recursos
              visuales, actividades estructuradas, instrucciones adaptadas y
              estrategias específicas. Respetamos el ritmo de cada estudiante
              y ajustamos la intervención a sus fortalezas y necesidades.
            </p>
          </div>

          <div className="bg-white rounded-3xl shadow-xl p-8">
            <div className="text-5xl mb-4">⭐</div>

            <h2 className="text-2xl font-bold text-blue-900 mb-4">
              ¿A quién va dirigido?
            </h2>

            <ul className="list-disc pl-5 text-gray-700 space-y-2">
              <li>Alumnado con trastorno del espectro autista (TEA).</li>
              <li>Niños y adolescentes con TDAH.</li>
              <li>Estudiantes con dificultades de aprendizaje.</li>
              <li>Alumnado que necesita refuerzo escolar individualizado.</li>
              <li>Estudiantes que requieren apoyos educativos específicos.</li>
            </ul>
          </div>
        </div>

        {/* SERVICIOS */}

        <div className="bg-white rounded-3xl shadow-xl p-10 mb-12">
          <h2 className="text-3xl font-bold text-blue-900 mb-6">
            Apoyo educativo y profesor sombra
          </h2>

          <p className="text-gray-700 leading-8 mb-8">
            Cada estudiante puede necesitar un tipo de acompañamiento
            diferente. Por eso, valoramos sus necesidades y objetivos para
            adaptar los apoyos educativos. Cuando resulta adecuado, el
            acompañamiento puede incluir apoyo individualizado en el entorno
            escolar mediante la figura del profesor sombra.
          </p>

          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-xl font-bold text-blue-900 mb-4">
                Refuerzo y acompañamiento académico
              </h3>

              <ul className="space-y-3 text-gray-700">
                <li>✅ Refuerzo de contenidos escolares.</li>
                <li>✅ Comprensión de actividades e instrucciones.</li>
                <li>✅ Organización de tareas y deberes.</li>
                <li>✅ Preparación de exámenes.</li>
                <li>✅ Técnicas de estudio adaptadas.</li>
              </ul>
            </div>

            <div>
              <h3 className="text-xl font-bold text-blue-900 mb-4">
                Apoyos individualizados
              </h3>

              <ul className="space-y-3 text-gray-700">
                <li>✅ Apoyos visuales y materiales específicos.</li>
                <li>✅ Anticipación y estructuración de actividades.</li>
                <li>✅ Estrategias para favorecer la atención.</li>
                <li>✅ Desarrollo de habilidades comunicativas.</li>
                <li>✅ Coordinación y orientación a las familias.</li>
              </ul>
            </div>
          </div>
        </div>

        {/* PROFESOR SOMBRA */}

        <div className="bg-white rounded-3xl shadow-xl p-10 mb-12">
          <h2 className="text-3xl font-bold text-blue-900 mb-6">
            ¿Qué es un profesor sombra y cómo puede ayudar?
          </h2>

          <p className="text-gray-700 leading-8 mb-6">
            El profesor sombra es una figura de apoyo individualizado que
            acompaña al alumno en determinadas actividades de su entorno
            educativo. Su objetivo es facilitar la participación, la
            comprensión de las rutinas y el acceso a los aprendizajes,
            promoviendo progresivamente la autonomía del estudiante.
          </p>

          <p className="text-gray-700 leading-8">
            Este acompañamiento puede ser especialmente útil para algunos
            niños con TEA, TDAH u otras necesidades de apoyo. La intervención
            debe adaptarse a cada caso y coordinarse, cuando corresponda, con
            la familia y los profesionales del entorno educativo.
          </p>
        </div>

        {/* METODOLOGÍA */}

        <div className="bg-white rounded-3xl shadow-xl p-10 mb-12">
          <h2 className="text-3xl font-bold text-blue-900 mb-6">
            Una intervención adaptada a cada estudiante
          </h2>

          <p className="text-gray-700 leading-8 mb-8">
            Nuestro punto de partida es conocer las características,
            fortalezas y necesidades del alumno. A partir de ahí, establecemos
            objetivos de trabajo y seleccionamos estrategias que permitan
            avanzar de forma individualizada, respetando sus tiempos y
            favoreciendo su participación en el aprendizaje.
          </p>

          <div className="grid md:grid-cols-2 gap-8 text-gray-700">
            <ul className="space-y-4">
              <li>✅ Adaptaciones y estrategias para el aprendizaje.</li>
              <li>✅ Organización y gestión del tiempo.</li>
              <li>✅ Planificación de tareas y deberes.</li>
              <li>✅ Preparación de exámenes.</li>
              <li>✅ Técnicas de estudio personalizadas.</li>
            </ul>

            <ul className="space-y-4">
              <li>✅ Apoyos visuales y recursos didácticos.</li>
              <li>✅ Comprensión de instrucciones.</li>
              <li>✅ Desarrollo de habilidades comunicativas.</li>
              <li>✅ Coordinación con la familia.</li>
              <li>✅ Seguimiento individualizado de objetivos.</li>
            </ul>
          </div>
        </div>

        {/* LOCALIZACIÓN */}

        <div className="bg-blue-900 rounded-3xl shadow-xl p-10 mb-12 text-white">
          <h2 className="text-3xl font-bold mb-5">
            Apoyo educativo en Málaga y la Axarquía
          </h2>

          <p className="text-lg leading-8">
            En Mente Abierta ofrecemos atención educativa especializada para
            familias que buscan apoyo para niños y adolescentes con necesidades
            educativas especiales en Málaga, Nerja, Vélez-Málaga y localidades
            cercanas de la Axarquía. Contacta con nosotros para consultar la
            disponibilidad y las modalidades de atención.
          </p>
        </div>

        {/* CTA */}

        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-blue-900 mb-5">
            ¿Buscas apoyo educativo para tu hijo o hija?
          </h2>

          <p className="text-gray-700 text-lg mb-8 max-w-3xl mx-auto">
            Cuéntanos cuáles son sus necesidades y te orientaremos sobre las
            opciones de apoyo educativo y acompañamiento individualizado.
          </p>

          <Link
            href="/reservas?servicio=nee"
            className="inline-block bg-green-600 hover:bg-green-700 text-white text-xl font-bold px-10 py-5 rounded-2xl transition"
          >
            Reservar una sesión
          </Link>
        </div>

        {/* CONTACTO */}

        <div className="bg-white rounded-3xl shadow-xl p-10">
          <h2 className="text-3xl font-bold text-blue-900 mb-4">
            ¿Necesitas más información?
          </h2>

          <p className="text-gray-700 text-lg mb-8">
            Si deseas conocer cómo podemos ayudar a tu hijo o hija, resolver
            dudas sobre el apoyo educativo o consultar el servicio de profesor
            sombra, ponte en contacto con nosotros. Estaremos encantados de
            atenderte.
          </p>

          <ContactForm />
        </div>

      </div>
    </main>
  );
}
