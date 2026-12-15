
import Link from "next/link";
import ContactForm from "./contactForm";
import Image from "next/image";

export const metadata = {
  title:
    "Rehabilitación Física y Neurológica en Málaga | Mente Abierta",
  description:
    "Rehabilitación física y neurológica desde terapia ocupacional en Málaga, Nerja y Vélez-Málaga. Valoración funcional, atención personalizada a domicilio y asesoramiento a familias.",
  openGraph: {
    title: "Rehabilitación Física y Neurológica en Málaga | Mente Abierta",
    description:
      "Mejora la movilidad y la autonomía con programas personalizados de rehabilitación física y neurológica desde terapia ocupacional.",
    type: "website",
  },
};

export default function Rehabilitacion() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-blue-50 via-white to-green-50 py-12 px-6">
      <div className="max-w-7xl mx-auto">

        {/* CABECERA */}
        <section
          aria-labelledby="titulo-principal"
          className="bg-white rounded-3xl shadow-xl p-8 mb-12"
        >
          <div className="flex flex-col md:flex-row items-center gap-10">
            <div className="flex-1">
              <h1
                id="titulo-principal"
                className="text-4xl font-bold text-blue-900 mb-6"
              >
                Rehabilitación física y neurológica para mejorar tu autonomía
              </h1>

              <p className="text-gray-700 text-lg leading-8 mb-5">
                En Mente Abierta ofrecemos programas personalizados de
                rehabilitación física y neurológica desde la terapia
                ocupacional, orientados a mejorar la movilidad, recuperar
                capacidades funcionales y favorecer la independencia en las
                actividades de la vida diaria.
              </p>

              <p className="text-gray-700 leading-8 mb-6">
                Partimos de una valoración individual para conocer las
                necesidades, capacidades y objetivos de cada persona.
                Diseñamos intervenciones adaptadas y ofrecemos asesoramiento
                a familiares y cuidadores, con atención en Málaga, Nerja y
                Vélez-Málaga, según disponibilidad del servicio.
              </p>

              <Link
                href="/reservas?servicio=rehabilitacionfisica"
                className="inline-block bg-blue-900 hover:bg-blue-700 text-white px-8 py-4 rounded-xl font-semibold transition"
              >
                Solicitar una valoración
              </Link>
            </div>

            <div className="w-full md:w-96">
              <Image
                src="/rehabilitacion.jpeg"
                alt="Intervención de rehabilitación física orientada a mejorar la movilidad y autonomía funcional"
                width={450}
                height={320}
                priority
                className="rounded-2xl shadow-lg object-cover w-full"
              />
            </div>
          </div>
        </section>

        {/* SERVICIOS */}
        <section
          aria-labelledby="servicios"
          className="mb-14"
        >
          <h2
            id="servicios"
            className="text-3xl font-bold text-blue-900 text-center mb-8"
          >
            ¿En qué consiste nuestra rehabilitación física y neurológica?
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            <article className="bg-white rounded-3xl shadow-xl p-8">
              <div className="text-5xl mb-4" aria-hidden="true">🩺</div>

              <h3 className="text-xl font-bold text-blue-900 mb-4">
                Valoración funcional inicial
              </h3>

              <p className="text-gray-700 leading-7">
                Evaluamos las capacidades físicas y funcionales, las
                dificultades en las actividades cotidianas y las necesidades
                de cada persona. Esta valoración permite establecer objetivos
                realistas y diseñar un plan de intervención individualizado.
              </p>
            </article>

            <article className="bg-white rounded-3xl shadow-xl p-8">
              <div className="text-5xl mb-4" aria-hidden="true">🧠</div>

              <h3 className="text-xl font-bold text-blue-900 mb-4">
                Rehabilitación neurológica personalizada
              </h3>

              <p className="text-gray-700 leading-7">
                Intervención dirigida a personas con daño cerebral adquirido,
                enfermedad de Parkinson, esclerosis múltiple y otras
                enfermedades neurológicas, teniendo en cuenta sus capacidades
                y dificultades para desenvolverse en su vida diaria.
              </p>
            </article>

            <article className="bg-white rounded-3xl shadow-xl p-8">
              <div className="text-5xl mb-4" aria-hidden="true">👨‍👩‍👧</div>

              <h3 className="text-xl font-bold text-blue-900 mb-4">
                Orientación a familiares y cuidadores
              </h3>

              <p className="text-gray-700 leading-7">
                Acompañamos a las familias y ofrecemos asesoramiento para
                facilitar la continuidad de las pautas y estrategias en casa,
                favorecer la participación de la persona y apoyar su autonomía.
              </p>
            </article>
          </div>
        </section>

        {/* OBJETIVOS */}
        <section className="bg-white rounded-3xl shadow-xl p-10 mb-12">
          <h2 className="text-3xl font-bold text-blue-900 mb-6">
            ¿Qué objetivos trabajamos en rehabilitación?
          </h2>

          <p className="text-gray-700 leading-8 mb-6">
            La intervención se adapta a la situación de cada persona.
            Trabajamos para mantener o mejorar las capacidades que permiten
            desenvolverse con la mayor autonomía posible en el entorno
            cotidiano.
          </p>

          <div className="grid md:grid-cols-2 gap-6 text-gray-700">
            <ul className="space-y-4">
              <li>✓ Mejorar la movilidad y la funcionalidad.</li>
              <li>✓ Trabajar el equilibrio y la coordinación.</li>
              <li>✓ Favorecer la independencia en actividades diarias.</li>
              <li>✓ Mantener las capacidades físicas y funcionales.</li>
            </ul>

            <ul className="space-y-4">
              <li>✓ Adaptar las actividades a las capacidades individuales.</li>
              <li>✓ Promover la participación en el entorno cotidiano.</li>
              <li>✓ Establecer objetivos funcionales personalizados.</li>
              <li>✓ Orientar a familiares y cuidadores.</li>
            </ul>
          </div>
        </section>

        {/* METODOLOGÍA */}
        <section className="bg-white rounded-3xl shadow-xl p-10 mb-12">
          <h2 className="text-3xl font-bold text-blue-900 mb-6">
            ¿Cómo trabajamos?
          </h2>

          <p className="text-gray-700 leading-8 mb-8">
            Cada proceso comienza con una valoración individual. A partir
            de ella, establecemos un plan de intervención adaptado a las
            necesidades y prioridades de la persona, revisando su evolución
            y ajustando los objetivos cuando sea necesario.
          </p>

          <div className="grid md:grid-cols-2 gap-8 text-gray-700">
            <ul className="space-y-4">
              <li>✓ Valoración funcional inicial.</li>
              <li>✓ Definición de objetivos individualizados.</li>
              <li>✓ Plan de intervención adaptado.</li>
              <li>✓ Seguimiento y revisión de objetivos.</li>
            </ul>

            <ul className="space-y-4">
              <li>✓ Ejercicio terapéutico, según valoración.</li>
              <li>✓ Entrenamiento funcional.</li>
              <li>✓ Promoción de la autonomía personal.</li>
              <li>✓ Asesoramiento a familiares y cuidadores.</li>
            </ul>
          </div>
        </section>

        {/* PATOLOGÍAS */}
        <section className="bg-blue-900 text-white rounded-3xl shadow-xl p-10 mb-12">
          <h2 className="text-3xl font-bold mb-6">
            ¿A qué personas podemos ayudar?
          </h2>

          <p className="text-blue-50 leading-8 mb-6">
            Nuestros programas se dirigen a personas que presentan
            dificultades físicas o funcionales relacionadas con diferentes
            enfermedades o situaciones neurológicas.
          </p>

          <div className="grid md:grid-cols-2 gap-4 text-lg">
            <p>✓ Daño cerebral adquirido.</p>
            <p>✓ Enfermedad de Parkinson.</p>
            <p>✓ Esclerosis múltiple.</p>
            <p>✓ Otras enfermedades neurológicas.</p>
          </div>

          <p className="text-blue-50 leading-8 mt-6">
            La idoneidad de la intervención se determina individualmente
            mediante una valoración de las capacidades y necesidades de
            cada persona.
          </p>
        </section>

        {/* ATENCIÓN LOCAL */}
        <section className="bg-white rounded-3xl shadow-xl p-10 mb-12">
          <h2 className="text-3xl font-bold text-blue-900 mb-6">
            Rehabilitación física y neurológica en Málaga y alrededores
          </h2>

          <p className="text-gray-700 leading-8">
            En Mente Abierta ofrecemos atención personalizada en Málaga,
            Nerja y Vélez-Málaga, incluyendo servicio a domicilio según
            disponibilidad y características de cada caso. Contacta con
            nuestro equipo para consultar la cobertura, las modalidades de
            atención y las opciones de valoración.
          </p>
        </section>

        {/* PREGUNTAS FRECUENTES */}
        <section
          aria-labelledby="preguntas-frecuentes"
          className="bg-white rounded-3xl shadow-xl p-10 mb-12"
        >
          <h2
            id="preguntas-frecuentes"
            className="text-3xl font-bold text-blue-900 mb-8"
          >
            Preguntas frecuentes sobre rehabilitación física y neurológica
          </h2>

          <div className="space-y-7">
            <article>
              <h3 className="text-xl font-bold text-blue-900 mb-2">
                ¿Qué es la rehabilitación desde la terapia ocupacional?
              </h3>
              <p className="text-gray-700 leading-7">
                Es una intervención orientada a mejorar o mantener las
                capacidades necesarias para realizar actividades de la vida
                diaria, promoviendo la autonomía, la funcionalidad y la
                participación de cada persona.
              </p>
            </article>

            <article>
              <h3 className="text-xl font-bold text-blue-900 mb-2">
                ¿Trabajáis con personas con Parkinson o daño cerebral?
              </h3>
              <p className="text-gray-700 leading-7">
                Sí. Entre las situaciones que abordamos se encuentran el
                daño cerebral adquirido, la enfermedad de Parkinson,
                la esclerosis múltiple y otras enfermedades neurológicas.
                La intervención se adapta a las necesidades de cada persona.
              </p>
            </article>

            <article>
              <h3 className="text-xl font-bold text-blue-900 mb-2">
                ¿Ofrecéis rehabilitación a domicilio?
              </h3>
              <p className="text-gray-700 leading-7">
                Disponemos de servicio a domicilio en las zonas de atención.
                Puedes contactar con nosotros para consultar la disponibilidad
                en Málaga, Nerja y Vélez-Málaga.
              </p>
            </article>

            <article>
              <h3 className="text-xl font-bold text-blue-900 mb-2">
                ¿Cómo puedo solicitar una valoración?
              </h3>
              <p className="text-gray-700 leading-7">
                Puedes solicitar una valoración a través de nuestro sistema
                de reservas o enviarnos una consulta mediante el formulario
                de contacto de esta página.
              </p>
            </article>
          </div>
        </section>

        {/* CTA */}
        <section className="text-center mb-14">
          <h2 className="text-3xl font-bold text-blue-900 mb-4">
            Da el primer paso hacia una mayor autonomía
          </h2>

          <p className="text-gray-700 text-lg mb-8">
            Cuéntanos tu situación y te orientaremos sobre las opciones
            de intervención.
          </p>

          <Link
            href="/reservas?servicio=rehabilitacionfisica"
            className="inline-block bg-green-600 hover:bg-green-700 text-white text-xl font-bold px-10 py-5 rounded-2xl transition"
          >
            Solicitar una valoración
          </Link>
        </section>

        {/* CONTACTO */}
        <section
          id="contacto"
          aria-labelledby="titulo-contacto"
          className="bg-white rounded-3xl shadow-xl p-10"
        >
          <h2
            id="titulo-contacto"
            className="text-3xl font-bold text-blue-900 mb-4"
          >
            ¿Necesitas más información?
          </h2>

          <p className="text-gray-700 text-lg mb-8">
            Si tienes dudas sobre nuestros programas de rehabilitación
            física y neurológica o quieres consultar la disponibilidad
            de atención a domicilio, estaremos encantados de ayudarte.
          </p>

          <ContactForm />
        </section>
      </div>
    </main>
  );
}
