
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import ScrollReveal from "../components/ScrollReveal";

export const metadata: Metadata = {
  title:
    "Terapia Ocupacional en Málaga y Granada | Academia Mente Abierta",
  description:
    "Terapia ocupacional infantil, adultos y mayores en Málaga y Granada. Atención a domicilio, neurorehabilitación, integración sensorial y asesoramiento online a familias de toda España.",
  keywords: [
    "terapia ocupacional Málaga",
    "terapeuta ocupacional Málaga",
    "terapia ocupacional Granada",
    "terapia ocupacional infantil",
    "terapia ocupacional para mayores",
    "integración sensorial",
    "terapia ocupacional TEA",
    "terapia ocupacional TDAH",
    "neurodesarrollo infantil",
    "neurorehabilitación",
    "estimulación cognitiva en demencias",
    "asesoramiento online terapia ocupacional",
    "asesoramiento selectividad alimentaria autismo",
    "asesoramiento neurodesarrollo infantil",
    "asesoramiento a familias online",
  ],
};

const whatsappUrl = `https://wa.me/34604332608?text=${encodeURIComponent(
  "Hola, me gustaría recibir información sobre los servicios de Academia Mente Abierta."
)}`;

const ayudamos = [
  "Terapia ocupacional infantil",
  "Terapia ocupacional para mayores",
  "Neurorrehabilitación",
  "Adaptaciones del hogar",
  "Promoción de la salud y bienestar: escuela de espalda",
  "Asesoramiento a familias",
];

const situaciones = [
  {
    title: "🧠 ¿Tu hijo tiene dificultades en el día a día?",
    items: [
      "Dificultades para vestirse",
      "Dificultades en la alimentación o rechazo a determinadas texturas",
      "Problemas de atención o aprendizaje",
      "Necesita apoyo para ganar autonomía",
    ],
  },
  {
    title: "💪 ¿Tu familiar ha perdido capacidades?",
    items: [
      "Después de un ictus",
      "Tras una lesión neurológica",
      "Necesita recuperar autonomía",
      "Tiene dificultades en actividades cotidianas",
    ],
  },
  {
    title: "👴 ¿Has notado cambios en una persona mayor?",
    items: [
      "Ya no hace cosas que antes hacía sola",
      "Se desorienta",
      "Tiene dificultades para organizar tareas",
      "Ha perdido autonomía",
    ],
  },
];

const incluyen = [
  "Vídeos",
  "Material descargable",
  "Casos prácticos",
  "Recursos complementarios",
  "Acceso permanente",
  "Seguimiento y asesoramiento individualizado en casos reales",
];

const cardClass =
  "group block bg-white rounded-2xl sm:rounded-3xl shadow-xl border border-gray-100 overflow-hidden lg:hover:-translate-y-1 hover:shadow-2xl transition duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-300";

const imgClass =
  "rounded-xl sm:rounded-2xl shadow-lg object-cover w-full max-w-md h-44 sm:h-60 lg:h-auto";

const listClass =
  "grid sm:grid-cols-2 gap-x-6 gap-y-1.5 text-gray-700 text-[15px] sm:text-base leading-snug mb-6 sm:mb-8";

const btnClass =
  "flex sm:inline-flex w-full sm:w-auto justify-center items-center min-h-[48px] bg-blue-700 group-hover:bg-blue-800 text-white px-7 py-3 rounded-xl font-semibold transition";

export default function TerapiaOcupacional() {
  return (
    <main className="bg-gray-50 min-h-screen overflow-x-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12">

        {/* CABECERA */}
        <h1
          className="font-extrabold text-center text-blue-900 mb-3 sm:mb-4 leading-tight"
          style={{ fontSize: "clamp(1.6rem, 7vw, 3rem)" }}
        >
          Terapia Ocupacional en Málaga y Granada
        </h1>

        <p className="text-center text-base sm:text-lg text-gray-600 max-w-4xl mx-auto mb-4 sm:mb-6 leading-7">
          Ayudamos a niños y jóvenes, adultos y personas mayores a ganar
          autonomía y participar en las actividades que dan sentido a su día a
          día.
        </p>

        <p className="text-center text-sm sm:text-lg text-gray-600 max-w-4xl mx-auto mb-8 sm:mb-16 leading-7">
          Valoración e intervención individualizada · Asesoramiento a familias ·
          Adaptación del entorno
        </p>

        {/* UBICACIÓN Y MODALIDAD DE ATENCIÓN */}
        <section className="max-w-4xl mx-auto mb-10 sm:mb-14 rounded-2xl bg-blue-50 border border-blue-100 p-5 sm:p-8">

          <h2 className="text-xl sm:text-2xl font-bold text-blue-900 mb-4 text-center">
            Terapia Ocupacional en Málaga y Granada
          </h2>

          <p className="text-gray-700 leading-7 mb-5 text-center">
            En Academia Mente Abierta ofrecemos servicios de Terapia
            Ocupacional para niños, adolescentes, adultos y personas
            mayores en las provincias de Málaga y Granada.
            Nos desplazamos al domicilio y trabajamos también
            en centros colaboradores.
          </p>

          <div className="grid sm:grid-cols-2 gap-4 mb-5">

            <div className="bg-white rounded-xl p-5">
              <h3 className="font-bold text-blue-800 mb-3">
                Terapia Ocupacional en Málaga
              </h3>
              <p className="text-gray-700 text-sm leading-6">
                Atención a domicilio y en centros colaboradores
                en Málaga y su provincia, incluyendo Málaga
                capital, Nerja y Vélez-Málaga.
              </p>
            </div>

            <div className="bg-white rounded-xl p-5">
              <h3 className="font-bold text-blue-800 mb-3">
                Terapia Ocupacional en Granada
              </h3>
              <p className="text-gray-700 text-sm leading-6">
                Atención personalizada a domicilio y en centros
                colaboradores en la provincia de Granada.
              </p>
            </div>

          </div>

          <div className="border-t border-blue-200 pt-5">
            <h3 className="font-bold text-blue-900 mb-3 text-center">
              Asesoramiento online a familias de toda España
            </h3>

            <p className="text-gray-700 text-sm leading-7 text-center">
              Ofrecemos orientación y acompañamiento online a familias
              de cualquier punto de España. Un espacio para resolver
              dudas, recibir pautas y encontrar estrategias adaptadas
              a las necesidades de cada familia.
            </p>

            <div className="text-center mt-4">
              <Link
                href="/asesoramientofamilias"
                className="inline-flex items-center justify-center text-blue-800 font-bold hover:text-blue-950 underline underline-offset-4"
              >
                Descubre nuestro asesoramiento online →
              </Link>
            </div>
          </div>

        </section>

        {/* TARJETA SESIONES */}
        <ScrollReveal>
          <Link href="/sesiones" className={`${cardClass} mb-8 sm:mb-14`}>
            <div className="flex flex-col lg:flex-row items-center gap-5 sm:gap-10 p-4 sm:p-8">

              <div className="w-full lg:w-2/5 flex justify-center">
                <Image
                  src="/rehabilitacion.jpeg"
                  alt="Sesiones de terapia ocupacional y rehabilitación individualizada"
                  width={500}
                  height={350}
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className={imgClass}
                />
              </div>

              <div className="flex-1 min-w-0 w-full">
                <h2 className="text-2xl sm:text-3xl font-bold text-blue-900 mb-4 sm:mb-6 leading-tight">
                  Sesiones de Terapia Ocupacional
                </h2>

                <p className="text-gray-700 mb-5 sm:mb-6 leading-7">
                  Atención especializada en terapia ocupacional infantil,
                  neurodesarrollo, rehabilitación, envejecimiento y demencias.
                  Intervenciones individualizadas para favorecer la autonomía
                  y la participación en las actividades de la vida diaria.
                </p>

                <h3 className="text-lg sm:text-xl font-semibold text-blue-900 mb-3">
                  ¿En qué te podemos ayudar?
                </h3>

                <ul className={listClass}>
                  {ayudamos.map((t) => (
                    <li key={t}>✔ {t}</li>
                  ))}
                </ul>

                <div className="space-y-3 sm:space-y-4 mb-6 sm:mb-8">
                  {situaciones.map((s) => (
                    <div
                      key={s.title}
                      className="grid md:grid-cols-2 gap-2 md:gap-4 rounded-xl bg-blue-50/60 p-4 text-gray-700"
                    >
                      <h3 className="text-lg sm:text-xl font-bold text-blue-700 leading-snug">
                        {s.title}
                      </h3>

                      <ul className="list-disc pl-5 space-y-1 text-[15px] sm:text-base text-gray-600 leading-snug">
                        {s.items.map((i) => (
                          <li key={i}>{i}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>

                <span className={btnClass}>Más información →</span>
              </div>
            </div>
          </Link>
        </ScrollReveal>

        {/* TARJETA ASESORAMIENTO ONLINE */}
        <ScrollReveal>
          <Link
            href="/asesoramientofamilias"
            className={`${cardClass} mb-8 sm:mb-14`}
            aria-label="Acceder al asesoramiento online en Terapia Ocupacional para familias"
          >
            <div className="flex flex-col lg:flex-row items-center gap-5 sm:gap-10 p-4 sm:p-8">

              {/* IMAGEN */}
              <div className="w-full lg:w-2/5 flex justify-center">
                <Image
                  src="/asesoramiento.jpeg"
                  alt="Asesoramiento online en Terapia Ocupacional para familias de toda España"
                  width={500}
                  height={350}
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className={imgClass}
                />
              </div>

              {/* CONTENIDO */}
              <div className="flex-1 min-w-0 w-full">

                <span className="inline-block bg-blue-100 text-blue-800 text-xs sm:text-sm font-bold px-3 py-1.5 rounded-full mb-4">
                  ONLINE · TODA ESPAÑA
                </span>

                <h2 className="text-2xl sm:text-3xl font-bold text-blue-900 mb-4 sm:mb-6 leading-tight">
                  Asesoramiento online en Terapia Ocupacional para familias
                </h2>

                <p className="text-gray-700 mb-5 sm:mb-6 leading-7">
                  ¿Tienes dudas sobre el desarrollo de tu hijo o las
                  necesidades de un familiar? Te ofrecemos orientación
                  profesional online, con estrategias adaptadas a vuestra
                  situación y a vuestro día a día, desde cualquier lugar
                  de España.
                </p>

                <h3 className="text-lg sm:text-xl font-semibold text-blue-900 mb-3">
                  ¿Sobre qué podemos orientarte?
                </h3>

                <ul className={listClass}>
                  <li>✔ Neurodesarrollo infantil</li>
                  <li>✔ Trastorno del Espectro Autista (TEA)</li>
                  <li>✔ Trastorno por Déficit de Atención (TDAH)</li>
                  <li>✔ Integración y procesamiento sensorial</li>
                  <li>✔ Autonomía y actividades cotidianas</li>
                  <li>✔ Rutinas y participación familiar</li>
                  <li>✔ Alimentación y selectividad alimentaria</li>
                  <li>✔ Orientación a familiares y cuidadores</li>
                </ul>

                <div className="rounded-xl bg-blue-50/60 p-4 mb-6 sm:mb-8">
                  <h3 className="font-bold text-blue-900 mb-2">
                    Un acompañamiento adaptado a cada familia
                  </h3>

                  <p className="text-gray-700 text-sm sm:text-base leading-7">
                    Escuchamos vuestras preocupaciones, conocemos vuestras
                    necesidades y os orientamos con recursos y estrategias
                    prácticas para favorecer la autonomía y el bienestar
                    en las actividades de la vida diaria.
                  </p>
                </div>

                <span className={btnClass}>
                  Más información sobre el asesoramiento online →
                </span>

              </div>
            </div>
          </Link>
        </ScrollReveal>

        {/* CTA */}
        <div className="text-center mb-8 sm:mb-14 max-w-3xl mx-auto">
          <p className="text-lg sm:text-2xl font-bold text-blue-900 mb-4 sm:mb-6 leading-snug">
            ¿No sabes si la Terapia Ocupacional puede ayudarte? Cuéntanos qué
            te está ocurriendo y valoraremos contigo cómo podemos ayudarte.
          </p>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex sm:inline-flex w-full sm:w-auto justify-center items-center min-h-[56px] bg-green-600 hover:bg-green-700 text-white px-8 sm:px-10 py-4 sm:py-5 rounded-2xl text-lg sm:text-xl font-bold transition"
          >
            Cuéntanos tu caso por WhatsApp
          </a>
        </div>

        {/* TARJETA CURSOS */}
        <ScrollReveal>
          <Link href="/cursosterapia" className={cardClass}>
            <div className="flex flex-col-reverse lg:flex-row items-center gap-5 sm:gap-10 p-4 sm:p-8">

              <div className="flex-1 min-w-0 w-full">
                <h2 className="text-2xl sm:text-3xl font-bold text-blue-900 mb-4 sm:mb-6 leading-tight">
                  ¿Eres familiar o profesional y quieres aprender más?
                </h2>

                <p className="text-gray-700 mb-3 sm:mb-4 leading-7">
                  Aprende a tu ritmo con nuestros cursos grabados,
                  disponibles las 24 horas del día.
                </p>

                <p className="text-gray-700 mb-3 sm:mb-4 leading-7">
                  Accede desde cualquier lugar y en cualquier momento
                  a contenidos diseñados por profesionales.
                </p>

                <p className="text-gray-700 mb-5 sm:mb-6 leading-7">
                  Disponemos de cursos dirigidos a familias y profesionales.
                </p>

                <h3 className="text-lg sm:text-xl font-semibold text-blue-900 mb-3">
                  Incluyen
                </h3>

                <ul className={listClass}>
                  {incluyen.map((t) => (
                    <li key={t}>✔ {t}</li>
                  ))}
                </ul>

                <span className={btnClass}>Ver cursos →</span>
              </div>

              <div className="w-full lg:w-2/5 flex justify-center">
                <Image
                  src="/demencias.jpeg"
                  alt="Cursos online de terapia ocupacional para familias y profesionales"
                  width={500}
                  height={350}
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className={imgClass}
                />
              </div>

            </div>
          </Link>
        </ScrollReveal>

      </div>
    </main>
  );
}
