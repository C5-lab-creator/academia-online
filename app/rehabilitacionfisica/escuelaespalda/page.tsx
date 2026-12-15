
import Link from "next/link";
import Image from "next/image";
import ContactForm from "./contactForm";

export const metadata = {
  title:
    "Escuela de Espalda en Málaga | Educación Postural – Mente Abierta",
  description:
    "Escuela de espalda en Málaga, Nerja y Vélez-Málaga. Educación postural, ejercicio adaptado, ergonomía y programas personalizados para cuidar tu espalda.",
  openGraph: {
    title: "Escuela de Espalda en Málaga | Mente Abierta",
    description:
      "Programas personalizados de educación postural, movilidad, ejercicio adaptado y ergonomía para cuidar la espalda.",
    type: "website",
  },
};

export default function Escuelaespalda() {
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
                Escuela de espalda y educación postural en Málaga y Granada
              </h1>

              <p className="text-gray-700 text-lg leading-8 mb-5">
                En Mente Abierta ofrecemos programas de Escuela de Espalda
                dirigidos a personas que desean mejorar sus hábitos
                posturales, cuidar su espalda y mantener una buena
                movilidad en las actividades de la vida diaria.
              </p>

              <p className="text-gray-700 text-lg leading-8 mb-6">
                Trabajamos mediante educación postural, ejercicio
                adaptado, entrenamiento funcional y orientación sobre
                ergonomía, teniendo en cuenta las necesidades y
                capacidades de cada persona.
              </p>

              <p className="text-gray-700 leading-8 mb-6">
                Ofrecemos atención en Málaga, Nerja, Vélez-Málaga y Granada,
                según disponibilidad del servicio.
              </p>

              <Link
                href="/reservas?servicio=escuelaespalda"
                className="inline-block bg-blue-900 hover:bg-blue-700 text-white px-8 py-4 rounded-xl font-semibold transition"
              >
                Solicitar información
              </Link>

            </div>

            <div className="w-full md:w-96">

              <Image
                src="/escuelaespalda.jpeg"
                alt="Programa de Escuela de Espalda y educación postural de Mente Abierta"
                width={450}
                height={320}
                priority
                className="rounded-2xl shadow-lg object-cover w-full"
              />

            </div>

          </div>

        </section>

        {/* INTRODUCCIÓN */}

        <section className="max-w-5xl mx-auto mb-14">

          <h2 className="text-3xl font-bold text-blue-900 text-center mb-6">
            ¿Qué es una Escuela de Espalda?
          </h2>

          <div className="space-y-5 text-gray-700 text-lg leading-8">

            <p>
              Una Escuela de Espalda es un programa de educación
              y movimiento que busca enseñar a las personas a
              cuidar su espalda mediante el conocimiento del
              propio cuerpo, la adquisición de hábitos saludables
              y la realización de ejercicios adaptados.
            </p>

            <p>
              La educación postural y la ergonomía permiten
              identificar hábitos y situaciones cotidianas que
              pueden influir en las molestias de espalda, tanto
              en el trabajo como en las actividades domésticas
              y de ocio.
            </p>

            <p>
              En Mente Abierta adaptamos el programa a las
              características de cada persona, trabajando
              la movilidad, la flexibilidad, la condición física
              y la participación en las actividades cotidianas.
            </p>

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
            ¿Qué ofrecemos en nuestra Escuela de Espalda?
          </h2>

          <div className="grid md:grid-cols-3 gap-8">

            <article className="bg-white rounded-3xl shadow-xl p-8">

              <div className="text-5xl mb-4" aria-hidden="true">
                🩺
              </div>

              <h3 className="text-xl font-bold text-blue-900 mb-4">
                Valoración inicial
              </h3>

              <p className="text-gray-700 leading-7">
                Valoramos las necesidades, capacidades físicas,
                movilidad y hábitos posturales de cada persona
                para establecer objetivos individualizados
                y adaptar el programa a sus características.
              </p>

            </article>

            <article className="bg-white rounded-3xl shadow-xl p-8">

              <div className="text-5xl mb-4" aria-hidden="true">
                🏃
              </div>

              <h3 className="text-xl font-bold text-blue-900 mb-4">
                Ejercicio y entrenamiento funcional
              </h3>

              <p className="text-gray-700 leading-7">
                Programas de ejercicio adaptado, movilidad,
                flexibilidad, fortalecimiento y entrenamiento
                funcional orientados a mantener y mejorar
                las capacidades físicas.
              </p>

            </article>

            <article className="bg-white rounded-3xl shadow-xl p-8">

              <div className="text-5xl mb-4" aria-hidden="true">
                👨‍👩‍👧
              </div>

              <h3 className="text-xl font-bold text-blue-900 mb-4">
                Educación y asesoramiento
              </h3>

              <p className="text-gray-700 leading-7">
                Proporcionamos pautas y recomendaciones
                relacionadas con el cuidado de la espalda,
                la ergonomía y la adaptación de las actividades
                cotidianas.
              </p>

            </article>

          </div>

        </section>

        {/* METODOLOGÍA */}

        <section className="bg-white rounded-3xl shadow-xl p-10 mb-12">

          <h2 className="text-3xl font-bold text-blue-900 mb-6">
            ¿Cómo trabajamos en la Escuela de Espalda?
          </h2>

          <p className="text-gray-700 text-lg leading-8 mb-8">
            Nuestro programa se organiza teniendo en cuenta
            las necesidades y objetivos de cada persona.
            Combinamos educación, movimiento y estrategias
            para incorporar hábitos saludables a la vida diaria.
          </p>

          <div className="grid md:grid-cols-2 gap-8 text-gray-700">

            <ul className="space-y-4">
              <li>✓ Valoración inicial individualizada.</li>
              <li>✓ Análisis de hábitos posturales y movilidad.</li>
              <li>✓ Definición de objetivos personales.</li>
              <li>✓ Ejercicio físico adaptado.</li>
            </ul>

            <ul className="space-y-4">
              <li>✓ Educación postural.</li>
              <li>✓ Ergonomía en las actividades cotidianas.</li>
              <li>✓ Recomendaciones para el cuidado de la espalda.</li>
              <li>✓ Seguimiento y adaptación del programa.</li>
            </ul>

          </div>

        </section>

        {/* ÁREAS DE INTERVENCIÓN */}

        <section className="bg-blue-900 text-white rounded-3xl shadow-xl p-10 mb-12">

          <h2 className="text-3xl font-bold mb-6">
            ¿En qué podemos ayudarte?
          </h2>

          <p className="text-blue-50 text-lg leading-8 mb-6">
            La Escuela de Espalda aborda diferentes aspectos
            relacionados con el movimiento, los hábitos posturales
            y el bienestar físico.
          </p>

          <div className="grid md:grid-cols-2 gap-5 text-lg">

            <p>✓ Molestias y dolor de espalda.</p>
            <p>✓ Educación postural.</p>
            <p>✓ Ergonomía en las actividades diarias.</p>
            <p>✓ Movilidad y flexibilidad.</p>
            <p>✓ Artritis y artrosis.</p>
            <p>✓ Alteraciones y disfunciones musculares.</p>
            <p>✓ Fortalecimiento y condición física.</p>
            <p>✓ Hábitos saludables y prevención.</p>

          </div>

        </section>

        {/* ERGONOMÍA */}

        <section className="bg-white rounded-3xl shadow-xl p-10 mb-12">

          <h2 className="text-3xl font-bold text-blue-900 mb-6">
            Educación postural y ergonomía en la vida diaria
          </h2>

          <p className="text-gray-700 text-lg leading-8 mb-6">
            Cuidar la espalda también implica aprender a
            adaptar nuestros movimientos y actividades
            a las características de cada persona.
          </p>

          <div className="grid md:grid-cols-2 gap-8">

            <div>
              <h3 className="text-xl font-bold text-blue-900 mb-3">
                En casa y en el trabajo
              </h3>

              <p className="text-gray-700 leading-7">
                Trabajamos aspectos relacionados con las
                posturas mantenidas, los movimientos habituales,
                la organización de las tareas y la adaptación
                del entorno.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-bold text-blue-900 mb-3">
                En las actividades cotidianas
              </h3>

              <p className="text-gray-700 leading-7">
                Abordamos estrategias para realizar actividades
                como agacharse, levantar objetos, caminar,
                permanecer sentado y desarrollar tareas
                domésticas de forma adaptada.
              </p>
            </div>

          </div>

        </section>

        {/* ATENCIÓN LOCAL */}

        <section className="bg-white rounded-3xl shadow-xl p-10 mb-12">

          <h2 className="text-3xl font-bold text-blue-900 mb-5">
            Escuela de Espalda en Málaga, Nerja y Vélez-Málaga
          </h2>

          <p className="text-gray-700 text-lg leading-8">
            En Mente Abierta ofrecemos programas de educación
            postural y cuidado de la espalda en nuestras zonas
            de atención de Málaga, Nerja y Vélez-Málaga.
            Contacta con nuestro equipo para consultar las
            modalidades disponibles y recibir información
            sobre el programa.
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
            Preguntas frecuentes sobre la Escuela de Espalda
          </h2>

          <div className="space-y-7">

            <article>
              <h3 className="text-xl font-bold text-blue-900 mb-2">
                ¿Qué se hace en una Escuela de Espalda?
              </h3>

              <p className="text-gray-700 leading-7">
                Se trabajan aspectos como la educación postural,
                la movilidad, la flexibilidad, el ejercicio adaptado
                y la ergonomía. El objetivo es aprender hábitos
                que favorezcan el cuidado de la espalda en la
                vida cotidiana.
              </p>
            </article>

            <article>
              <h3 className="text-xl font-bold text-blue-900 mb-2">
                ¿A quién está dirigida la Escuela de Espalda?
              </h3>

              <p className="text-gray-700 leading-7">
                Está dirigida a personas que desean mejorar
                sus hábitos posturales, mantener su movilidad
                y aprender estrategias para cuidar su espalda.
                La adecuación del programa se determina
                individualmente.
              </p>
            </article>

            <article>
              <h3 className="text-xl font-bold text-blue-900 mb-2">
                ¿Es necesario tener dolor de espalda?
              </h3>

              <p className="text-gray-700 leading-7">
                No necesariamente. También puede resultar
                de interés para personas que desean mejorar
                su conocimiento corporal, trabajar la movilidad
                y adquirir hábitos saludables.
              </p>
            </article>

            <article>
              <h3 className="text-xl font-bold text-blue-900 mb-2">
                ¿Qué relación tiene la ergonomía con el cuidado
                de la espalda?
              </h3>

              <p className="text-gray-700 leading-7">
                La ergonomía estudia la adaptación de las
                actividades y del entorno a las características
                de las personas. Aplicarla a las tareas cotidianas
                puede ayudar a mejorar la comodidad y facilitar
                la realización de las actividades.
              </p>
            </article>

            <article>
              <h3 className="text-xl font-bold text-blue-900 mb-2">
                ¿Dónde ofrecéis el programa de Escuela de Espalda?
              </h3>

              <p className="text-gray-700 leading-7">
                Mente Abierta ofrece atención en Málaga,
                Nerja y Vélez-Málaga. Puedes contactar con
                nosotros para consultar disponibilidad y
                modalidades de atención.
              </p>
            </article>

            <article>
              <h3 className="text-xl font-bold text-blue-900 mb-2">
                ¿Cómo puedo solicitar información?
              </h3>

              <p className="text-gray-700 leading-7">
                Puedes solicitar información a través del
                sistema de reservas o enviarnos una consulta
                mediante el formulario de contacto.
              </p>
            </article>

          </div>

        </section>

        {/* CTA */}

        <section className="text-center mb-14">

          <h2 className="text-3xl font-bold text-blue-900 mb-4">
            Empieza a cuidar tu espalda con Mente Abierta
          </h2>

          <p className="text-gray-700 text-lg mb-8">
            Cuéntanos qué necesitas y te informaremos sobre
            nuestro programa de Escuela de Espalda.
          </p>

          <Link
            href="/reservas?servicio=escuelaespalda"
            className="inline-block bg-green-600 hover:bg-green-700 text-white text-xl font-bold px-10 py-5 rounded-2xl transition"
          >
            Solicitar información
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
            ¿Necesitas más información sobre nuestra Escuela de Espalda?
          </h2>

          <p className="text-gray-700 text-lg mb-8">
            Si tienes dudas sobre el programa, deseas conocer
            las modalidades disponibles o quieres recibir
            asesoramiento, estaremos encantados de ayudarte.
          </p>

          <ContactForm />

        </section>

      </div>

    </main>
  );
}
