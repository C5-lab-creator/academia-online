import Link from "next/link";
import Image from "next/image";
import ContactForm from "./contactForm";

export const metadata = {
  title:
    "Terapia Ocupacional Infantil y Neurodesarrollo | Málaga y Axarquía",
  description:
    "Terapia ocupacional infantil y juvenil para niños y adolescentes con TEA, TDAH y trastornos del neurodesarrollo. Intervención personalizada para mejorar autonomía, aprendizaje y participación en Málaga, Nerja y Vélez-Málaga.",
};

export default function Neurodesarrollo() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-blue-50 via-white to-green-50 py-12 px-6">
      <div className="max-w-7xl mx-auto">

        {/* CABECERA */}

        <div className="bg-white rounded-3xl shadow-xl p-8 mb-12">
          <div className="flex flex-col md:flex-row items-center gap-10">
            <div className="flex-1">
              <h1 className="text-4xl font-bold text-blue-900 mb-6">
                Terapia Ocupacional y Trastornos del Neurodesarrollo
              </h1>

              <p className="text-gray-700 text-lg leading-8 mb-6">
                En Mente Abierta ofrecemos terapia ocupacional infantil y
                juvenil especializada en trastornos del neurodesarrollo.
                Diseñamos programas de intervención personalizados para
                niños, adolescentes y adultos con TEA, TDAH y otras
                dificultades del desarrollo, favoreciendo la autonomía
                personal, el aprendizaje y la participación en las
                actividades de la vida diaria.
              </p>

              <p className="text-gray-700 text-lg leading-8 mb-6">
                Trabajamos mediante una intervención individualizada,
                adaptada a las necesidades de cada persona y coordinada
                con las familias. Ofrecemos atención en Málaga, Nerja,
                Vélez-Málaga y otras localidades de la Axarquía, además
                de asesoramiento y acompañamiento personalizado.
              </p>

              <Link href="/reservas?servicio=neurodesarrollo">
                <button className="bg-blue-900 hover:bg-blue-700 text-white px-8 py-4 rounded-xl font-semibold transition">
                  Solicitar una valoración
                </button>
              </Link>
            </div>

            <div className="w-full md:w-96">
              <Image
                src="/neurodesarrollo.jpeg"
                alt="Terapia ocupacional infantil para trastornos del neurodesarrollo"
                width={450}
                height={320}
                className="rounded-2xl shadow-lg object-cover w-full"
                priority
              />
            </div>
          </div>
        </div>

        {/* SERVICIOS */}

        <h2 className="text-3xl font-bold text-blue-900 text-center mb-8">
          Servicios de terapia ocupacional para el neurodesarrollo
        </h2>

        <div className="grid md:grid-cols-3 gap-8 mb-14">

          <div className="bg-white rounded-3xl shadow-xl p-8">
            <div className="text-5xl mb-4">🎓</div>
            <h3 className="text-xl font-bold text-blue-900 mb-4">
              Apoyo al aprendizaje y desarrollo
            </h3>
            <p className="text-gray-700 leading-7">
              Intervención individualizada para mejorar las habilidades
              cognitivas y funcionales, la atención, la planificación,
              la organización y el desarrollo de competencias necesarias
              para el aprendizaje y la vida cotidiana.
            </p>
          </div>

          <div className="bg-white rounded-3xl shadow-xl p-8">
            <div className="text-5xl mb-4">🧩</div>
            <h3 className="text-xl font-bold text-blue-900 mb-4">
              Adaptaciones y estrategias personalizadas
            </h3>
            <p className="text-gray-700 leading-7">
              Diseño de apoyos visuales, adaptaciones metodológicas,
              estrategias de regulación sensorial y recursos específicos
              para facilitar la autonomía y la participación en diferentes
              entornos.
            </p>
          </div>

          <div className="bg-white rounded-3xl shadow-xl p-8">
            <div className="text-5xl mb-4">👨‍👩‍👧</div>
            <h3 className="text-xl font-bold text-blue-900 mb-4">
              Asesoramiento y acompañamiento familiar
            </h3>
            <p className="text-gray-700 leading-7">
              Orientación a padres, familiares y cuidadores para aplicar
              estrategias en casa, favorecer la autonomía y facilitar
              la continuidad de la intervención en el entorno familiar.
            </p>
          </div>

        </div>

        {/* METODOLOGÍA */}

        <div className="bg-white rounded-3xl shadow-xl p-10 mb-12">
          <h2 className="text-3xl font-bold text-blue-900 mb-8">
            ¿Cómo trabajamos en terapia ocupacional?
          </h2>

          <div className="grid md:grid-cols-2 gap-8 text-gray-700">
            <ul className="space-y-4">
              <li>✅ Valoración inicial de necesidades y capacidades.</li>
              <li>✅ Establecimiento de objetivos individualizados.</li>
              <li>✅ Intervención adaptada a cada persona.</li>
              <li>✅ Trabajo de habilidades funcionales y autonomía.</li>
            </ul>

            <ul className="space-y-4">
              <li>✅ Coordinación y asesoramiento familiar.</li>
              <li>✅ Adaptaciones específicas del entorno.</li>
              <li>✅ Estrategias y recursos visuales y sensoriales.</li>
              <li>✅ Seguimiento y evaluación del progreso.</li>
            </ul>
          </div>
        </div>

        {/* ÁREAS DE INTERVENCIÓN */}

        <div className="bg-blue-900 text-white rounded-3xl shadow-xl p-10 mb-12">
          <h2 className="text-3xl font-bold mb-6">
            Trastornos y dificultades en los que intervenimos
          </h2>

          <p className="text-blue-100 text-lg leading-8 mb-8">
            La intervención se adapta a las características, necesidades
            y objetivos de cada persona, teniendo en cuenta sus
            capacidades y los entornos en los que participa.
          </p>

          <div className="grid md:grid-cols-2 gap-4 text-lg">
            <p>✔ Trastorno del Espectro Autista (TEA).</p>
            <p>✔ Trastorno por Déficit de Atención e Hiperactividad (TDAH).</p>
            <p>✔ Dificultades específicas de aprendizaje.</p>
            <p>✔ Dificultades de procesamiento sensorial.</p>
            <p>✔ Dificultades de planificación y organización.</p>
            <p>✔ Autonomía en actividades de la vida diaria.</p>
            <p>✔ Comprensión de instrucciones y comunicación.</p>
            <p>✔ Adaptaciones visuales y metodológicas.</p>
            <p>✔ Regulación emocional y participación.</p>
            <p>✔ Organización de rutinas y gestión del tiempo.</p>
            <p>✔ Asesoramiento a familias y cuidadores.</p>
          </div>
        </div>

        {/* ÁMBITO GEOGRÁFICO */}

        <div className="bg-white rounded-3xl shadow-xl p-10 mb-12">
          <h2 className="text-3xl font-bold text-blue-900 mb-6">
            Terapia ocupacional en Málaga y la Axarquía
          </h2>

          <p className="text-gray-700 text-lg leading-8 mb-6">
            Desde Mente Abierta ofrecemos servicios de terapia
            ocupacional y apoyo al neurodesarrollo en Málaga y diferentes
            localidades de la comarca de la Axarquía.
          </p>

          <div className="grid md:grid-cols-2 gap-4 text-gray-700 text-lg">
            <p>📍 Málaga.</p>
            <p>📍 Nerja.</p>
            <p>📍 Vélez-Málaga.</p>
            <p>📍 Localidades de la Axarquía.</p>
          </div>

          <p className="text-gray-700 leading-7 mt-6">
            Consulta la disponibilidad y las modalidades de atención
            para conocer la opción más adecuada según tus necesidades.
          </p>
        </div>

        {/* BOTÓN */}

        <div className="text-center mb-14">
          <Link href="/reservas?servicio=neurodesarrollo">
            <button className="bg-green-600 hover:bg-green-700 text-white text-xl font-bold px-10 py-5 rounded-2xl transition">
              Solicitar una valoración
            </button>
          </Link>
        </div>

        {/* CONTACTO */}

        <div className="bg-white rounded-3xl shadow-xl p-10">
          <h2 className="text-3xl font-bold text-blue-900 mb-4">
            ¿Necesitas más información sobre terapia ocupacional?
          </h2>

          <p className="text-gray-700 text-lg mb-8">
            Si buscas terapia ocupacional para niños o adolescentes
            con trastornos del neurodesarrollo, necesitas orientación
            sobre TEA o TDAH o deseas conocer nuestros programas de
            intervención en Málaga y la Axarquía, contacta con
            nosotros. Estaremos encantados de escuchar tu caso y
            ofrecerte información sobre las opciones disponibles.
          </p>

          <ContactForm />
        </div>

      </div>
    </main>
  );
}
