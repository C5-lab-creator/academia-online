
export default function Schema() {
  const baseUrl = "https://academia-menteabierta.com";
  const organizationId = `${baseUrl}/#organization`;

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["Organization", "EducationalOrganization"],
        "@id": organizationId,
        name: "Academia Mente Abierta",
        alternateName: "Mente Abierta",
        url: baseUrl,
        logo: {
          "@type": "ImageObject",
          url: `${baseUrl}/logo.png`,
        },
        image: `${baseUrl}/logo.png`,
        description:
          "Academia Mente Abierta ofrece formación académica, preparación para Selectividad (PAU), clases de Química y Matemáticas, terapia ocupacional presencial en Málaga y Granada, atención a domicilio y en centros colaboradores, y asesoramiento y apoyo online a familias de toda España.",
        email: [
          "info@academia-menteabierta.com",
          "academia.menteabierta@gmail.com",
        ],
        telephone: "+34604332608",

        contactPoint: {
          "@type": "ContactPoint",
          telephone: "+34604332608",
          contactType: "Atención e información",
          availableLanguage: ["Spanish"],
          areaServed: {
            "@type": "Country",
            name: "España",
          },
          url: "https://wa.me/34604332608",
        },

        areaServed: {
          "@type": "Country",
          name: "España",
        },

        availableLanguage: ["es"],

        sameAs: [
          "https://www.instagram.com/academiamenteabierta/",
          "https://www.facebook.com/academiamenteabierta",
          "https://wa.me/34604332608",
        ],

        knowsAbout: [
          "Terapia ocupacional",
          "Terapia ocupacional infantil",
          "Terapia ocupacional para personas mayores",
          "Integración sensorial",
          "Neurodesarrollo",
          "Autismo",
          "TDAH",
          "Selectividad alimentaria",
          "Estimulación cognitiva",
          "Deterioro cognitivo",
          "Demencias",
          "Neurorrehabilitación",
          "Rehabilitación física",
          "Asesoramiento y apoyo a familias",
          "Preparación para Selectividad y PAU",
          "Química",
          "Matemáticas",
        ],

        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Servicios de Academia Mente Abierta",
          itemListElement: [
            {
              "@type": "OfferCatalog",
              name: "Formación académica online",
              itemListElement: [
                {
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Course",
                    name: "Preparación para Selectividad (PAU)",
                  },
                },
                {
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Course",
                    name: "Clases de Química",
                  },
                },
                {
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Course",
                    name: "Clases de Matemáticas",
                  },
                },
              ],
            },
            {
              "@type": "OfferCatalog",
              name: "Terapia ocupacional presencial",
              itemListElement: [
                {
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Service",
                    name: "Terapia ocupacional infantil",
                    areaServed: [
                      { "@type": "City", name: "Málaga" },
                      { "@type": "City", name: "Granada" },
                    ],
                  },
                },
                {
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Service",
                    name: "Terapia ocupacional para personas mayores",
                    areaServed: [
                      { "@type": "City", name: "Málaga" },
                      { "@type": "City", name: "Granada" },
                    ],
                  },
                },
                {
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Service",
                    name: "Integración sensorial",
                  },
                },
                {
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Service",
                    name: "Estimulación cognitiva y demencias",
                  },
                },
                {
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Service",
                    name: "Neurorrehabilitación y rehabilitación física",
                  },
                },
                {
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Service",
                    name: "Adaptaciones del hogar",
                  },
                },
              ],
            },
            {
              "@type": "OfferCatalog",
              name: "Asesoramiento y apoyo online a familias",
              itemListElement: [
                {
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Service",
                    name: "Asesoramiento y apoyo online a familias",
                    areaServed: {
                      "@type": "Country",
                      name: "España",
                    },
                  },
                },
              ],
            },
          ],
        },
      },

      {
        "@type": "WebSite",
        "@id": `${baseUrl}/#website`,
        url: baseUrl,
        name: "Academia Mente Abierta",
        publisher: {
          "@id": organizationId,
        },
        inLanguage: "es-ES",
      },

      {
        "@type": "Service",
        "@id": `${baseUrl}/#terapia-ocupacional`,
        name: "Terapia ocupacional presencial en Málaga y Granada",
        description:
          "Servicios de terapia ocupacional para niños, adultos y personas mayores, con atención a domicilio y en centros colaboradores en Málaga y Granada.",
        provider: {
          "@id": organizationId,
        },
        areaServed: [
          {
            "@type": "City",
            name: "Málaga",
          },
          {
            "@type": "City",
            name: "Granada",
          },
        ],
        availableChannel: {
          "@type": "ServiceChannel",
          serviceType: "Atención presencial a domicilio y en centros colaboradores",
        },
      },

      {
        "@type": "Service",
        "@id": `${baseUrl}/#apoyo-familias`,
        name: "Asesoramiento y apoyo online a familias",
        description:
          "Asesoramiento y apoyo online para familias de toda España en cuestiones relacionadas con terapia ocupacional, autonomía personal, neurodesarrollo y necesidades de apoyo.",
        provider: {
          "@id": organizationId,
        },
        areaServed: {
          "@type": "Country",
          name: "España",
        },
        availableChannel: {
          "@type": "ServiceChannel",
          serviceUrl: baseUrl,
          availableLanguage: "es",
        },
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
      }}
    />
  );
}
