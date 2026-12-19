
export default function Schema() {
  const baseUrl = "https://academia-menteabierta.com";
  const organizationId = `${baseUrl}/#organization`;

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["Organization", "EducationalOrganization"],
        "@id": organizationId,
        name: "Mente Abierta",
        alternateName: "Academia Mente Abierta",
        url: baseUrl,
        logo: {
          "@type": "ImageObject",
          url: `${baseUrl}/logo.png`,
        },
        image: `${baseUrl}/logo.png`,
        description:
          "Mente Abierta ofrece formación académica online, preparación para Selectividad PAU, clases de Química y Matemáticas, servicios de Terapia Ocupacional, estimulación cognitiva, rehabilitación y asesoramiento a familias.",
        email: "info@academia-menteabierta.com",
        telephone: "+34604332608",
        contactPoint: {
          "@type": "ContactPoint",
          telephone: "+34604332608",
          contactType: "Atención e información",
          availableLanguage: ["es"],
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
        ],
        knowsAbout: [
          "Terapia Ocupacional",
          "Terapia Ocupacional infantil",
          "Terapia Ocupacional para personas mayores",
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
          "Asesoramiento a familias",
          "Preparación para Selectividad PAU",
          "Química",
          "Física",
          "Matemáticas",
        ],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Servicios de Mente Abierta",
          itemListElement: [
            {
              "@type": "OfferCatalog",
              name: "Formación académica",
              itemListElement: [
                {
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Course",
                    name: "Preparación para Selectividad PAU",
                    provider: { "@id": organizationId },
                  },
                },
                {
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Course",
                    name: "Clases de Química",
                    provider: { "@id": organizationId },
                  },
                },
                {
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Course",
                    name: "Clases de Matemáticas",
                    provider: { "@id": organizationId },
                  },
                },
              ],
            },
            {
              "@type": "OfferCatalog",
              name: "Terapia Ocupacional",
              itemListElement: [
                "Terapia Ocupacional infantil",
                "Terapia Ocupacional para personas mayores",
                "Integración sensorial",
                "Estimulación cognitiva y demencias",
                "Neurorrehabilitación y rehabilitación física",
              ].map((name) => ({
                "@type": "Offer",
                itemOffered: {
                  "@type": "Service",
                  name,
                  provider: { "@id": organizationId },
                },
              })),
            },
            {
              "@type": "OfferCatalog",
              name: "Asesoramiento a familias",
              itemListElement: [
                {
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Service",
                    name: "Asesoramiento y apoyo online a familias",
                    provider: { "@id": organizationId },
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
        publisher: { "@id": organizationId },
        inLanguage: "es-ES",
      },

      {
        "@type": "WebPage",
        "@id": `${baseUrl}/#webpage`,
        url: baseUrl,
        name: "Mente Abierta | Academia y Terapia Ocupacional",
        isPartOf: { "@id": `${baseUrl}/#website` },
        about: { "@id": organizationId },
        inLanguage: "es-ES",
      },

      {
        "@type": "Service",
        "@id": `${baseUrl}/#terapia-ocupacional`,
        name: "Servicios de Terapia Ocupacional",
        description:
          "Servicios de Terapia Ocupacional para infancia y personas mayores, estimulación cognitiva, integración sensorial y rehabilitación.",
        provider: { "@id": organizationId },
        areaServed: [
          { "@type": "AdministrativeArea", name: "Málaga" },
          { "@type": "AdministrativeArea", name: "Granada" },
        ],
      },

      {
        "@type": "Service",
        "@id": `${baseUrl}/#apoyo-familias`,
        name: "Asesoramiento y apoyo online a familias",
        description:
          "Asesoramiento online a familias sobre autonomía personal, neurodesarrollo, Terapia Ocupacional y necesidades de apoyo.",
        provider: { "@id": organizationId },
        areaServed: {
          "@type": "Country",
          name: "España",
        },
      },

      {
        "@type": "Service",
        "@id": `${baseUrl}/#formacion-academica`,
        name: "Formación académica online",
        description:
          "Clases y preparación académica de Química, Matemáticas y Física para diferentes niveles educativos, incluyendo Bachillerato, Universidad y Selectividad.",
        provider: { "@id": organizationId },
        areaServed: {
          "@type": "Country",
          name: "España",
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
