import Link from "next/link";
import ContactForm from "./contactForm";
import Image from "next/image";

export const metadata = {
  title: "Contacto | Academia Mente Abierta en Málaga",
  description:
    "Contacta con Academia Mente Abierta. Información sobre clases particulares, apoyo educativo y terapia ocupacional en Málaga, Nerja y Vélez-Málaga. Atención online y presencial.",
  openGraph: {
    title: "Contacto | Mente Abierta",
    description:
      "Contacta con nuestro equipo y solicita información sobre clases particulares y terapia ocupacional.",
    type: "website",
    locale: "es_ES",
  },
};

const whatsappUrl =
  "https://wa.me/34604332608?text=Hola,%20me%20gustaría%20recibir%20información%20sobre%20vuestros%20servicios.";

const instagramUrl =
  "https://www.instagram.com/academiamenteabierta/";

const facebookUrl =
  "https://www.facebook.com/share/1MhwmozuGW/?mibextid=wwXIfr";

export default function Contacto() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-blue-50 via-white to-green-50 px-6 py-12">

      <div className="mx-auto max-w-7xl">

        {/* CABECERA */}

        <header className="mb-14 text-center">

          <span className="text-sm font-bold uppercase tracking-[0.2em] text-green-700">
            Estamos aquí para ayudarte
          </span>

          <h1 className="mb-6 mt-3 text-4xl font-extrabold text-blue-900 md:text-5xl">
            Contacta con Mente Abierta
          </h1>

          <p className="mx-auto max-w-3xl text-lg leading-8 text-gray-600">
            Si necesitas información sobre nuestras clases particulares,
            apoyo educativo, cursos o servicios de terapia ocupacional,
            estaremos encantados de atenderte.
            Trabajamos en Granada, Málaga, Nerja y Vélez-Málaga y también
            ofrecemos atención online.
          </p>

        </header>

        {/* TARJETAS DE CONTACTO */}

        <section className="mb-16 grid gap-8 md:grid-cols-3">

          {/* EMAIL */}

          <article className="rounded-3xl border border-slate-100 bg-white p-8 text-center shadow-lg transition hover:-translate-y-2 hover:shadow-xl">

            <div className="mb-5 text-5xl">📧</div>

            <h2 className="mb-5 text-xl font-bold text-blue-900">
              Correo electrónico
            </h2>

            <div className="space-y-3">

              <a
                href="mailto:academia.menteabierta@gmail.com"
                className="block break-all text-gray-600 transition hover:text-green-700"
              >
                academia.menteabierta@gmail.com
              </a>

              <a
                href="mailto:info@academia-menteabierta.com"
                className="block break-all text-gray-600 transition hover:text-green-700"
              >
                info@academia-menteabierta.com
              </a>

            </div>

          </article>

          {/* REDES SOCIALES */}

          <article className="rounded-3xl border border-slate-100 bg-white p-8 text-center shadow-lg transition hover:-translate-y-2 hover:shadow-xl">

            <div className="mb-5 text-5xl">📱</div>

            <h2 className="mb-5 text-xl font-bold text-blue-900">
              Redes sociales
            </h2>

            <p className="mb-5 text-gray-600">
              Síguenos y descubre nuestras novedades, actividades
              y servicios.
            </p>

            <div className="flex flex-col gap-3">

              <a
                href={instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visitar Instagram de Academia Mente Abierta"
                className="inline-flex justify-center rounded-xl bg-gradient-to-r from-purple-600 to-pink-500 px-5 py-3 font-bold text-white transition hover:opacity-90"
              >
                Instagram
              </a>

              <a
                href={facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visitar Facebook de Academia Mente Abierta"
                className="inline-flex justify-center rounded-xl bg-blue-600 px-5 py-3 font-bold text-white transition hover:bg-blue-700"
              >
                Facebook
              </a>

            </div>

          </article>

          {/* TELEFONO */}

          <article className="rounded-3xl border border-slate-100 bg-white p-8 text-center shadow-lg transition hover:-translate-y-2 hover:shadow-xl">

            <div className="mb-5 text-5xl">💬</div>

            <h2 className="mb-5 text-xl font-bold text-blue-900">
              Teléfono y WhatsApp
            </h2>

            <a
              href="tel:+34604332608"
              className="mb-5 block text-lg font-semibold text-gray-700 transition hover:text-green-700"
            >
              604 33 26 08
            </a>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex justify-center rounded-xl bg-green-600 px-6 py-3 font-bold text-white transition hover:bg-green-700"
            >
              Escribir por WhatsApp
            </a>

          </article>

        </section>

        {/* CONTACTO Y FORMULARIO */}

        <section className="mb-16 grid items-center gap-12 md:grid-cols-2">

          {/* LOGOTIPO */}

          <div className="flex justify-center">

            <div className="rounded-3xl border border-slate-100 bg-white p-8 shadow-xl">

              <Image
                src="/logo.png"
                alt="Logotipo de Academia Mente Abierta"
                width={400}
                height={400}
                sizes="(max-width: 768px) 80vw, 350px"
                className="h-auto w-64 rounded-2xl sm:w-80 md:w-[350px]"
              />

            </div>

          </div>

          {/* FORMULARIO */}

          <div>

            <span className="text-sm font-bold uppercase tracking-[0.2em] text-green-700">
              Atención personalizada
            </span>

            <h2 className="mb-5 mt-3 text-3xl font-extrabold text-blue-900">
              Envíanos un mensaje
            </h2>

            <p className="mb-8 leading-8 text-gray-600">
              Cuéntanos qué necesitas y te ayudaremos a encontrar
              el servicio que mejor se adapte a tus objetivos.
              Nuestro equipo se pondrá en contacto contigo
              lo antes posible.
            </p>

            <div className="rounded-3xl border border-slate-100 bg-white p-4 shadow-xl sm:p-8">

              <ContactForm />

            </div>

          </div>

        </section>

        {/* CTA FINAL */}

        <section className="rounded-3xl bg-gradient-to-r from-[#173c58] to-[#285b60] px-8 py-12 text-center text-white shadow-xl">

          <h2 className="mb-5 text-3xl font-extrabold">
            Academia Mente Abierta
          </h2>

          <p className="mx-auto mb-7 max-w-3xl text-lg leading-8 text-blue-50">
            Ofrecemos clases particulares, apoyo educativo,
            formación académica y terapia ocupacional.
            Atención presencial en Granada, Málaga, Nerja y Vélez-Málaga
            y asesoramiento online.
          </p>

          <Link
            href="/sesiones"
            className="inline-flex rounded-xl bg-green-500 px-8 py-4 font-bold text-white shadow-lg transition hover:bg-green-600"
          >
            Descubre nuestros servicios
          </Link>

        </section>

      </div>

    </main>
  );
}
