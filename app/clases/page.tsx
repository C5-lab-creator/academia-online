import Link from "next/link";
import Image from "next/image";

export const metadata = {
  title:
    "Clases Online de Química y Matemáticas | Bachillerato, Selectividad y Universidad",
  description:
    "Clases particulares de Química y Matemáticas para Bachillerato, Selectividad (PAU) y universidad. Apoyo personalizado online y presencial en Málaga, Nerja y Vélez-Málaga.",
  keywords: [
    "clases particulares universidad Málaga",
    "clases particulares quimica organica Málaga",
    "clases particulares quimica fisica Málaga",
    "clases particulares bioquimica",
    "clases particulares online",
    "clases particulares química farmacéutica",
    "clases partculares quimica medicina",
  ],
  };

const whatsappUrl = `https://wa.me/34604332608?text=${encodeURIComponent(
  "Hola, me gustaría recibir información sobre los servicios de Academia Mente Abierta."
)}`;

const tarjetas = [
  {
    href: "/clases/bachillerato",
    icon: "🎓",
    title: "Bachillerato",
    subtitle: "Preparación académica y PAU",
    text: "Química, Matemáticas, Física y preparación específica para la Prueba de Acceso a la Universidad.",
    color: "blue",
    tags: ["Química", "Matemáticas", "Física", "Selectividad"],
  },
  {
    href: "/clases/universidad",
    icon: "🧪",
    title: "Universidad",
    subtitle: "Apoyo en asignaturas universitarias",
    text: "Química Analítica, Orgánica, Física, Bioquímica, Ciencia de los Materiales, Química General e Inorgánica.",
    color: "green",
    tags: ["Química", "Bioquímica", "Ciencias"],
  },
  {
    href: "/clases/pruebasdeacceso",
    icon: "🎯",
    title: "Pruebas de Acceso +25",
    subtitle: "Prepara tu acceso a la universidad",
    text: "Preparación personalizada para superar las pruebas de acceso a la universidad, adaptada a tu nivel y objetivos.",
    color: "amber",
    tags: ["Acceso universidad", "Preparación"],
  },
  {
    href: "/clases/uned",
    icon: "🏫",
    title: "UNED",
    subtitle: "Apoyo universitario especializado",
    text: "Clases particulares para asignaturas de Física y Química de la UNED.",
    color: "cyan",
    tags: ["Física", "Química", "UNED"],
  },
  {
    href: "/clases/formacionprofesional",
    icon: "📚",
    title: "Formación Profesional",
    subtitle: "Apoyo adaptado a cada ciclo",
    text: "Apoyo en asignaturas científicas y contenidos específicos de los distintos ciclos formativos.",
    color: "purple",
    tags: ["Ciclos formativos", "Ciencias"],
  },
  {
    href: "/clases/primaria-eso",
    icon: "📖",
    title: "Primaria y ESO",
    subtitle: "Refuerzo escolar personalizado",
    text: "Acompañamiento académico en las diferentes materias para consolidar conocimientos y mejorar el rendimiento escolar.",
    color: "rose",
    tags: ["Refuerzo escolar", "Técnicas de estudio"],
  },
  {
    href: "/clases/grupos",
    icon: "👥",
    title: "Clases grupales",
    subtitle: "Aprendizaje compartido",
    text: "Grupos reducidos de entre 3 y 5 alumnos para favorecer un aprendizaje dinámico, participativo y personalizado.",
    color: "indigo",
    tags: ["3-5 alumnos", "Aprendizaje activo"],
  },
  {
    href: "/clases/alumnos-nee",
    icon: "🧩",
    title: "Alumnado con NEE",
    subtitle: "Una enseñanza adaptada a cada alumno",
    text: "Intervención educativa individualizada, atendiendo a las necesidades y características de cada estudiante.",
    color: "emerald",
    tags: [
      "TEA",
      "TDAH",
      "Dificultades de aprendizaje",
      "Adaptaciones personalizadas",
    ],
  },
  {
    href: "/clases/idiomas",
    icon: "🌍",
    title: "Idiomas",
    subtitle: "Español para extranjeros",
    text: "Clases de español para extranjeros adaptadas al nivel, objetivos y necesidades comunicativas de cada alumno.",
    color: "orange",
    tags: ["Español", "Clases personalizadas"],
  },
];

const ventajas = [
  {
    icon: "⭐",
    title: "Atención personalizada",
    text: "Cada alumno recibe un plan adaptado a sus necesidades.",
  },
  {
    icon: "💻",
    title: "Clases online",
    text: "Aprende desde cualquier lugar con pizarra digital.",
  },
  {
    icon: "📅",
    title: "Horarios flexibles",
    text: "Adaptamos las clases a tu disponibilidad.",
  },
  {
    icon: "🎯",
    title: "Objetivos reales",
    text: "Preparación orientada a mejorar el rendimiento académico.",
  },
];

const colores = {
  blue: {
    icon: "bg-sky-100",
    line: "from-sky-500 to-blue-600",
    tag: "bg-sky-50 text-sky-800 border-sky-100",
    hover: "group-hover:text-blue-700",
  },
  green: {
    icon: "bg-green-100",
    line: "from-green-500 to-emerald-600",
    tag: "bg-green-50 text-green-800 border-green-100",
    hover: "group-hover:text-green-700",
  },
  amber: {
    icon: "bg-amber-100",
    line: "from-amber-400 to-orange-500",
    tag: "bg-amber-50 text-amber-800 border-amber-100",
    hover: "group-hover:text-amber-700",
  },
  cyan: {
    icon: "bg-cyan-100",
    line: "from-cyan-500 to-sky-600",
    tag: "bg-cyan-50 text-cyan-800 border-cyan-100",
    hover: "group-hover:text-cyan-700",
  },
  purple: {
    icon: "bg-purple-100",
    line: "from-purple-500 to-violet-600",
    tag: "bg-purple-50 text-purple-800 border-purple-100",
    hover: "group-hover:text-purple-700",
  },
  rose: {
    icon: "bg-rose-100",
    line: "from-rose-400 to-pink-600",
    tag: "bg-rose-50 text-rose-800 border-rose-100",
    hover: "group-hover:text-rose-700",
  },
  indigo: {
    icon: "bg-indigo-100",
    line: "from-indigo-500 to-blue-600",
    tag: "bg-indigo-50 text-indigo-800 border-indigo-100",
    hover: "group-hover:text-indigo-700",
  },
  emerald: {
    icon: "bg-emerald-100",
    line: "from-emerald-500 to-green-600",
    tag: "bg-emerald-50 text-emerald-800 border-emerald-100",
    hover: "group-hover:text-emerald-700",
  },
  orange: {
    icon: "bg-orange-100",
    line: "from-orange-400 to-amber-600",
    tag: "bg-orange-50 text-orange-800 border-orange-100",
    hover: "group-hover:text-orange-700",
  },
};

export default function Clases() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-gradient-to-b from-[#eef5f7] via-white to-[#edf5ec]">

      {/* CABECERA */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#eaf3f5] via-white to-[#edf5ec]">
        <div className="absolute -top-32 -right-24 h-80 w-80 rounded-full bg-green-200/30 blur-3xl" />
        <div className="absolute -bottom-32 -left-24 h-80 w-80 rounded-full bg-blue-200/30 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 py-14 sm:py-20">

          <div className="mx-auto max-w-4xl text-center">

            <span className="mb-6 inline-flex items-center rounded-full border border-blue-200 bg-white/80 px-5 py-2 text-sm font-semibold tracking-wide text-blue-900 shadow-sm">
              MENTE ABIERTA ACADEMIA
            </span>

            <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-[#173c58] sm:text-5xl md:text-6xl">
              Nuestras clases.
              <span className="block text-[#729d68]">
                Tu aprendizaje.
              </span>
            </h1>

            <div className="mx-auto my-7 h-1 w-20 rounded-full bg-[#91b66c]" />

            <p className="mx-auto max-w-3xl text-lg leading-relaxed text-slate-600 sm:text-xl">
              Formación personalizada para todas las etapas educativas.
              Desde Primaria hasta Universidad, con preparación para
              Selectividad, apoyo científico y atención adaptada a cada
              estudiante.
            </p>

            <div className="mt-8 flex justify-center">
              <a
                href="/TARIFAS.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[52px] w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-[#173c58] px-8 py-4 font-bold text-white shadow-lg transition hover:-translate-y-1 hover:bg-[#285b60] hover:shadow-xl"
              >
                📄 Consultar tarifas curso 2026/27
              </a>
            </div>

          </div>
        </div>
      </section>

      {/* INTRODUCCIÓN */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 py-12 sm:py-16">

        <div className="overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-[0_10px_45px_rgba(30,64,90,0.06)]">

          <div className="grid md:grid-cols-[5px_1fr]">

            <div className="bg-gradient-to-b from-[#719b72] to-[#b4ce8c]" />

            <div className="p-6 sm:p-10 md:p-12">

              <div className="flex flex-col md:flex-row items-center gap-8">

                <div className="flex-1">

                  <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#789b70]">
                    Nuestra metodología
                  </span>

                  <h2 className="mb-5 mt-3 text-2xl sm:text-3xl font-bold text-[#173c58]">
                    Aprender con confianza y avanzar con objetivos claros
                  </h2>

                  <div className="space-y-4 text-base leading-8 text-slate-600">

                    <p>
                      En Mente Abierta entendemos que cada estudiante tiene
                      un ritmo, unas capacidades y unos objetivos diferentes.
                      Por eso diseñamos clases adaptadas a sus necesidades.
                    </p>

                    <p>
                      Trabajamos con una metodología práctica, cercana y
                      estructurada, combinando explicaciones claras,
                      ejercicios, resolución de dudas y seguimiento
                      individualizado.
                    </p>

                    <p>
                      Nuestro objetivo es ayudarte a comprender las materias,
                      ganar seguridad y desarrollar herramientas que te
                      permitan avanzar de forma autónoma.
                    </p>

                  </div>
                </div>

                <div className="w-full md:w-2/5">
                  <Image
                    src="/clases.jpeg"
                    alt="Clases particulares y formación académica en Mente Abierta"
                    width={500}
                    height={380}
                    sizes="(max-width: 768px) 100vw, 40vw"
                    className="w-full rounded-2xl object-cover shadow-lg"
                  />
                </div>

              </div>

            </div>
          </div>
        </div>
      </section>

      {/* TARJETAS */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 pb-14 sm:pb-20">

        <div className="mb-10 text-center">

          <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#789b70]">
            Encuentra tu modalidad
          </span>

          <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold text-[#173c58]">
            Formación para cada etapa
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-slate-500">
            Explora nuestras opciones de formación y encuentra la que mejor
            se adapte a tus objetivos académicos.
          </p>

        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">

          {tarjetas.map((t) => {
const c = colores[t.color as keyof typeof colores];

            return (
              <Link
                key={t.href}
                href={t.href}
                className="group flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-slate-100 bg-white shadow-[0_10px_35px_rgba(30,64,90,0.06)] transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_20px_50px_rgba(30,64,90,0.13)] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-200"
              >

                <div className={`h-2 w-full bg-gradient-to-r ${c.line}`} />

                <div className="flex flex-1 flex-col p-6 sm:p-7">

                  <div className="mb-5 flex items-center justify-between">

                    <div className={`flex h-16 w-16 items-center justify-center rounded-2xl text-4xl ${c.icon}`}>
                      {t.icon}
                    </div>

                    <span className="text-2xl text-slate-300 transition-transform duration-300 group-hover:translate-x-1 group-hover:text-[#729d68]">
                      →
                    </span>

                  </div>

                  <h3 className={`text-xl sm:text-2xl font-extrabold leading-tight text-[#173c58] transition-colors ${c.hover}`}>
                    {t.title}
                  </h3>

                  <p className="mt-2 text-sm font-bold uppercase tracking-wide text-[#789b70]">
                    {t.subtitle}
                  </p>

                  <p className="mt-4 flex-1 text-base leading-7 text-slate-600">
                    {t.text}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2">

                    {t.tags.map((tag) => (
                      <span
                        key={tag}
                        className={`rounded-full border px-3 py-1.5 text-xs font-semibold ${c.tag}`}
                      >
                        {tag}
                      </span>
                    ))}

                  </div>

                  <div className="mt-7 border-t border-slate-100 pt-5">

                    <span className="inline-flex items-center gap-2 font-bold text-[#315c4a] transition-all group-hover:gap-3">
                      Descubrir más
                      <span aria-hidden="true">→</span>
                    </span>

                  </div>

                </div>
              </Link>
            );
          })}

        </div>
      </section>

      {/* VENTAJAS */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 pb-14 sm:pb-20">

        <div className="overflow-hidden rounded-3xl border border-slate-100 bg-white p-6 sm:p-10 shadow-[0_10px_45px_rgba(30,64,90,0.06)]">

          <div className="mb-10 text-center">

            <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#789b70]">
              Nuestra forma de enseñar
            </span>

            <h2 className="mt-3 text-3xl font-extrabold text-[#173c58]">
              ¿Por qué elegir Mente Abierta?
            </h2>

          </div>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-2 lg:grid-cols-4 sm:gap-6">

            {ventajas.map((v) => (
              <div
                key={v.title}
                className="rounded-2xl bg-[#f3f7f3] p-4 sm:p-6 text-center transition hover:-translate-y-1 hover:shadow-lg"
              >

                <div className="mb-3 text-4xl sm:text-5xl">
                  {v.icon}
                </div>

                <h3 className="mb-2 font-bold text-[#173c58]">
                  {v.title}
                </h3>

                <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
                  {v.text}
                </p>

              </div>
            ))}

          </div>
        </div>
      </section>


      {/* CTA */}
      <section className="mx-4 sm:mx-auto mb-12 sm:mb-20 max-w-7xl overflow-hidden rounded-3xl bg-gradient-to-r from-[#173c58] to-[#285b60] px-6 py-14 sm:px-10 sm:py-20 text-center shadow-xl">

        <div className="mx-auto max-w-3xl">

          <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#b3d28b]">
            Estamos aquí para ayudarte
          </span>

          <p className="mt-6 text-lg leading-relaxed text-white/90">
            ¿Tienes dudas sobre una asignatura o no sabes qué modalidad
            elegir? Cuéntanos qué necesitas y te ayudaremos a encontrar
            la opción más adecuada.
          </p>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex min-h-[54px] w-full sm:w-auto items-center justify-center rounded-xl bg-white px-9 py-4 text-lg font-bold text-[#173c58] shadow-lg transition hover:-translate-y-1 hover:bg-[#edf5ec]"
          >
            Solicitar asesoramiento →
          </a>

        </div>
      </section>

    </main>
  );
}