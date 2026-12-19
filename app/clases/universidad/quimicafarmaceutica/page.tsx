
import Link from "next/link";
import Image from "next/image";
import ContactForm from "./contactForm";


export const metadata = {
  title:
    "Clases Particulares de Química Farmacéutica para Universidad | Mente Abierta",
  description:
    "Clases particulares de Química Farmacéutica para estudiantes universitarios del Grado en Farmacia. Química medicinal, relación estructura-actividad, propiedades fisicoquímicas, diseño de fármacos y preparación de exámenes. Clases online y prrsenciales en Málaga, Vélez-Málaga y Nerja.",
  keywords: [
    "clases particulares de química farmacéutica",
    "clases de química farmacéutica universitaria",
    "química farmacéutica online",
    "profesor particular de química farmacéutica",
    "clases química farmacéutica grado en farmacia",
    "apoyo universitario química farmacéutica",
    "preparación exámenes química farmacéutica",
    "química medicinal universidad",
    "relación estructura actividad fármacos",
    "diseño y desarrollo de medicamentos",
    "propiedades fisicoquímicas de fármacos",
    "clases particulares de química universidad Málaga",
  ],
  openGraph: {
    title: "Clases de Química Farmacéutica | Mente Abierta",
    description:
      "Apoyo universitario en Química Farmacéutica. Clases online personalizadas, resolución de ejercicios y preparación de exámenes.",
    type: "website",
    locale: "es_ES",
  },
};


export default function Universidad() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-blue-50 via-white to-green-50 py-12 px-6">

      <div className="max-w-7xl mx-auto">

        {/* CABECERA */}

        <div className="bg-white rounded-3xl shadow-xl p-8 mb-12">

          <div className="flex flex-col md:flex-row items-center gap-10">

            <div className="flex-1">

              <span className="inline-block bg-green-50 text-green-800 border border-green-200 rounded-full px-4 py-2 text-sm font-bold mb-5">
                Mente Abierta · Clases universitarias
              </span>

              <h1 className="text-4xl font-bold text-blue-900 mb-6">
                Química Farmacéutica
              </h1>

              <p className="text-gray-700 text-lg leading-8 mb-6">
                Clases particulares de Química Farmacéutica dirigidas a
                estudiantes universitarios, especialmente de Farmacia,
                adaptadas al nivel, objetivos y necesidades de cada alumno.
                Trabajamos la comprensión de los principios de la química
                medicinal, las propiedades de los medicamentos y la relación
                entre la estructura química y la actividad farmacológica.
              </p>

              <p className="text-gray-700 leading-7 mb-6">
                Te ayudamos a comprender los conceptos fundamentales,
                resolver problemas y preparar prácticas y exámenes
                universitarios mediante explicaciones claras y una
                metodología personalizada.
              </p>

              <Link
                href="/reservas?servicio=quimicafarmaceutica"
                className="inline-block bg-blue-900 hover:bg-blue-700 text-white px-8 py-4 rounded-xl font-semibold transition"
              >
                Reservar una clase
              </Link>

            </div>

            <div className="w-full md:w-96">

              <Image
                src="/quimicafarmaceutica.jpeg"
                alt="Clases particulares de Química Farmacéutica y química medicinal"
                width={450}
                height={320}
                priority
                sizes="(max-width: 768px) 100vw, 384px"
                className="rounded-2xl shadow-lg object-cover w-full"
              />

            </div>

          </div>

        </div>

        {/* SERVICIOS */}

        <h2 className="text-3xl font-bold text-blue-900 text-center mb-8">
          ¿Qué ofrecemos?
        </h2>

        <div className="grid md:grid-cols-3 gap-8 mb-14">

          <div className="bg-white rounded-3xl shadow-xl p-8">

            <div className="text-5xl mb-4">⚗️</div>

            <h3 className="text-xl font-bold text-blue-900 mb-4">
              Clases personalizadas
            </h3>

            <p className="text-gray-700 leading-7">
              Explicaciones adaptadas al nivel y ritmo de aprendizaje
              de cada estudiante de Farmacia y otros grados relacionados
              con las ciencias de la salud.
            </p>

          </div>

          <div className="bg-white rounded-3xl shadow-xl p-8">

            <div className="text-5xl mb-4">📚</div>

            <h3 className="text-xl font-bold text-blue-900 mb-4">
              Preparación de exámenes
            </h3>

            <p className="text-gray-700 leading-7">
              Resolución de ejercicios, problemas, boletines y preparación
              específica de exámenes y prácticas universitarias de
              Química Farmacéutica.
            </p>

          </div>

          <div className="bg-white rounded-3xl shadow-xl p-8">

            <div className="text-5xl mb-4">💻</div>

            <h3 className="text-xl font-bold text-blue-900 mb-4">
              Clases online
            </h3>

            <p className="text-gray-700 leading-7">
              Clases en directo mediante pizarra digital, con seguimiento
              personalizado, resolución de dudas y materiales de apoyo.
            </p>

          </div>

        </div>

        {/* CONTENIDOS */}

        <div className="bg-white rounded-3xl shadow-xl p-10 mb-12">

          <h2 className="text-3xl font-bold text-blue-900 mb-6">
            ¿Qué contenidos trabajamos en Química Farmacéutica?
          </h2>

          <p className="text-gray-700 leading-8 mb-8">
            Reforzamos los principales contenidos de la asignatura,
            relacionando los fundamentos químicos con sus aplicaciones
            en el desarrollo y estudio de medicamentos.
          </p>

          <div className="grid md:grid-cols-2 gap-6 text-gray-700">

            <ul className="space-y-4">
              <li>✅ Estructura química de los fármacos.</li>
              <li>✅ Relación estructura-actividad (SAR).</li>
              <li>✅ Propiedades fisicoquímicas de medicamentos.</li>
              <li>✅ Grupos funcionales y reactividad.</li>
              <li>✅ Estereoquímica y actividad farmacológica.</li>
            </ul>

            <ul className="space-y-4">
              <li>✅ Fundamentos de química medicinal.</li>
              <li>✅ Interacciones fármaco-receptor.</li>
              <li>✅ Diseño y optimización de fármacos.</li>
              <li>✅ Metabolismo y modificaciones estructurales.</li>
              <li>✅ Resolución de problemas y ejercicios.</li>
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
              <li>✅ Explicación clara de la teoría.</li>
              <li>✅ Resolución guiada de ejercicios.</li>
              <li>✅ Comprensión de estructuras químicas.</li>
              <li>✅ Aplicación de conceptos a casos prácticos.</li>
            </ul>

            <ul className="space-y-4">
              <li>✅ Clases online con pizarra digital.</li>
              <li>✅ Material personalizado.</li>
              <li>✅ Seguimiento continuo.</li>
              <li>✅ Adaptación al ritmo del alumno.</li>
            </ul>

          </div>

        </div>

        {/* MODALIDADES */}

        <div className="bg-blue-900 text-white rounded-3xl shadow-xl p-10 mb-12">

          <h2 className="text-3xl font-bold mb-6">
            Modalidades de las clases
          </h2>

          <div className="grid md:grid-cols-2 gap-4 text-lg">

            <p>✔ Clases individuales.</p>
            <p>✔ Clases grupales.</p>
            <p>✔ Modalidad online.</p>
            <p>✔ Horarios flexibles.</p>

          </div>

        </div>

        {/* BOTÓN */}

        <div className="text-center mb-14">

          <Link
            href="/reservas?servicio=quimicafarmaceutica"
            className="inline-block bg-green-600 hover:bg-green-700 text-white text-xl font-bold px-10 py-5 rounded-2xl transition"
          >
            Reservar una clase
          </Link>

        </div>

        {/* CONTACTO */}

        <div className="bg-white rounded-3xl shadow-xl p-10">

          <h2 className="text-3xl font-bold text-blue-900 mb-4">
            ¿Necesitas ayuda con Química Farmacéutica?
          </h2>

          <p className="text-gray-700 text-lg mb-8">
            Si tienes dificultades con la asignatura, necesitas preparar
            un examen o deseas recibir información sobre nuestras clases
            particulares de Química Farmacéutica, estaremos encantados
            de ayudarte.
          </p>

          <ContactForm />

        </div>

      </div>

    </main>
  );
}
