
type ServiceItem = {
  name: string;
  description: string;
};

type SchemaArea =
  | Record<string, unknown>
  | Record<string, unknown>[];

export default function Schema() {
  const baseUrl = "https://academia-menteabierta.com";
  const organizationId = `${baseUrl}/#organization`;
  const websiteId = `${baseUrl}/#website`;

  const onlineArea: Record<string, unknown> = {
    "@type": "Country",
    name: "España",
  };

  const presencialArea: Record<string, unknown>[] = [
    {
      "@type": "AdministrativeArea",
      name: "Provincia de Málaga",
    },
    {
      "@type": "AdministrativeArea",
      name: "Provincia de Granada",
    },
    {
      "@type": "City",
      name: "Nerja",
      containedInPlace: {
        "@type": "AdministrativeArea",
        name: "Provincia de Málaga",
      },
    },
    {
      "@type": "Place",
      name: "Axarquía",
      containedInPlace: {
        "@type": "AdministrativeArea",
        name: "Provincia de Málaga",
      },
    },
  ];

  // ==========================================
  // FORMACIÓN ACADÉMICA
  // ==========================================

  const academicServices: ServiceItem[] = [
    {
      name: "Clases particulares de Química ESO",
      description:
        "Refuerzo de Química para Educación Secundaria Obligatoria, explicación de conceptos, ejercicios y preparación de exámenes.",
    },
    {
      name: "Clases particulares de Física ESO",
      description:
        "Apoyo en Física, formulación, problemas, leyes físicas y preparación de exámenes.",
    },
    {
      name: "Clases particulares de Matemáticas ESO",
      description:
        "Refuerzo de Matemáticas para Educación Secundaria, álgebra, geometría, funciones y resolución de problemas.",
    },
    {
      name: "Química de Bachillerato",
      description:
        "Preparación de Química de Bachillerato, formulación, estequiometría, equilibrio químico, ácido-base y reacciones redox.",
    },
    {
      name: "Física de Bachillerato",
      description:
        "Preparación de Física de Bachillerato, mecánica, electricidad, ondas, óptica y física moderna.",
    },
    {
      name: "Matemáticas de Bachillerato",
      description:
        "Clases de Matemáticas, álgebra, análisis, funciones, derivadas, integrales, geometría y probabilidad.",
    },
    {
      name: "Preparación para Selectividad PAU",
      description:
        "Preparación de las pruebas de acceso a la universidad, especialmente en Química, Física y Matemáticas.",
    },
    {
      name: "Preparación de pruebas de acceso a ciclos formativos de grado medio",
      description:
        "Preparación académica de las pruebas de acceso a Formación Profesional de grado medio.",
    },
    {
      name: "Preparación de pruebas de acceso a ciclos formativos de grado superior",
      description:
        "Preparación de las pruebas de acceso a Formación Profesional de grado superior.",
    },
    {
      name: "Apoyo académico en Formación Profesional",
      description:
        "Refuerzo de materias científicas y técnicas de diferentes ciclos formativos de Formación Profesional.",
    },
    {
      name: "Preparación de pruebas libres de ESO y Bachillerato",
      description:
        "Apoyo académico para la preparación de pruebas de obtención de títulos oficiales, según convocatorias y requisitos.",
    },
    {
      name: "Preparación de acceso a la universidad para mayores de 25 años",
      description:
        "Preparación académica de las pruebas de acceso universitario para mayores de 25 años.",
    },
    {
      name: "Preparación de acceso a la universidad para mayores de 45 años",
      description:
        "Apoyo en la preparación de las pruebas de acceso universitario para mayores de 45 años.",
    },
    {
      name: "Preparación de pruebas PCE UNED",
      description:
        "Apoyo académico en asignaturas científicas para las Pruebas de Competencias Específicas de acceso universitario.",
    },
    {
      name: "Clases particulares universitarias de Química",
      description:
        "Apoyo universitario en asignaturas de ciencias químicas, resolución de problemas y preparación de exámenes.",
    },
    {
      name: "Clases particulares universitarias de Física",
      description:
        "Apoyo en Física universitaria, fundamentos físicos, problemas y preparación de asignaturas.",
    },
    {
      name: "Clases particulares universitarias de Matemáticas",
      description:
        "Apoyo universitario en cálculo, álgebra, estadística, ecuaciones diferenciales y métodos matemáticos.",
    },

    // QUÍMICA UNIVERSITARIA

    {
      name: "Química General",
      description:
        "Estructura atómica, enlace químico, estequiometría, disoluciones, equilibrio y fundamentos de química.",
    },
    {
      name: "Química Inorgánica",
      description:
        "Estudio de elementos, compuestos inorgánicos, enlace, estructura, coordinación y reactividad.",
    },
    {
      name: "Química Orgánica",
      description:
        "Estructura molecular, grupos funcionales, estereoquímica, mecanismos de reacción y síntesis orgánica.",
    },
    {
      name: "Química Orgánica Avanzada",
      description:
        "Mecanismos avanzados, reacciones de formación de enlaces, síntesis, selectividad y retrosíntesis.",
    },
    {
      name: "Química Analítica",
      description:
        "Equilibrios químicos, volumetrías, gravimetría, análisis cuantitativo y cualitativo.",
    },
    {
      name: "Química Analítica Instrumental",
      description:
        "Técnicas instrumentales de análisis, espectroscopia, cromatografía y métodos electroanalíticos.",
    },
    {
      name: "Química Física",
      description:
        "Termodinámica química, cinética, equilibrio, electroquímica y fundamentos físicos de los procesos químicos.",
    },
    {
      name: "Termodinámica Química",
      description:
        "Funciones termodinámicas, energía libre, entalpía, entropía y equilibrio termodinámico.",
    },
    {
      name: "Cinética Química",
      description:
        "Velocidad de reacción, leyes cinéticas, mecanismos, catálisis y ecuaciones de velocidad.",
    },
    {
      name: "Electroquímica",
      description:
        "Potenciales electroquímicos, pilas, electrólisis, ecuación de Nernst y procesos redox.",
    },
    {
      name: "Química Cuántica",
      description:
        "Fundamentos cuánticos, orbitales atómicos y moleculares, estructura electrónica y enlaces.",
    },
    {
      name: "Espectroscopia",
      description:
        "Fundamentos y aplicaciones de espectroscopia UV-Visible, infrarroja, resonancia magnética nuclear y otras técnicas.",
    },
    {
      name: "Bioquímica",
      description:
        "Biomoléculas, proteínas, enzimas, carbohidratos, lípidos, ácidos nucleicos y metabolismo.",
    },
    {
      name: "Bioquímica Metabólica",
      description:
        "Metabolismo energético, glucólisis, ciclo de Krebs, fosforilación oxidativa y regulación metabólica.",
    },
    {
      name: "Química Biológica",
      description:
        "Fundamentos químicos de los procesos biológicos y relaciones entre estructura y función molecular.",
    },
    {
      name: "Química Industrial",
      description:
        "Procesos industriales, operaciones químicas, producción, transformación y control de procesos.",
    },
    {
      name: "Química Ambiental",
      description:
        "Procesos químicos ambientales, contaminación, análisis de aguas, suelos y sustancias contaminantes.",
    },
    {
      name: "Química de Materiales",
      description:
        "Estructura, propiedades y aplicaciones de materiales, sólidos, polímeros y materiales funcionales.",
    },
    {
      name: "Química de Polímeros",
      description:
        "Estructura, síntesis, propiedades y caracterización de polímeros.",
    },
    {
      name: "Química Organometálica",
      description:
        "Compuestos organometálicos, enlaces metal-carbono y aplicaciones en catálisis y síntesis.",
    },
    {
      name: "Química de Coordinación",
      description:
        "Complejos metálicos, teorías de enlace, geometría, propiedades y reactividad.",
    },
    {
      name: "Química Estructural",
      description:
        "Estructura molecular, geometría, simetría y técnicas de determinación estructural.",
    },
    {
      name: "Química Experimental y Laboratorio",
      description:
        "Fundamentos de laboratorio, preparación de disoluciones, técnicas experimentales y tratamiento de resultados.",
    },
    {
      name: "Síntesis Química",
      description:
        "Planificación de síntesis, selección de reactivos, mecanismos y estrategias de obtención de compuestos.",
    },
    {
      name: "Métodos de Separación",
      description:
        "Técnicas de separación química, cromatografía, extracción y métodos de purificación.",
    },
    {
      name: "Química Computacional",
      description:
        "Fundamentos de modelización molecular, cálculos químicos y herramientas computacionales aplicadas a la química.",
    },
    {
      name: "Control de Calidad Químico",
      description:
        "Métodos de análisis, validación, control de calidad y tratamiento estadístico de resultados.",
    },
  ];

  // ==========================================
  // TERAPIA OCUPACIONAL
  // ==========================================

  const occupationalServices: ServiceItem[] = [
    {
      name: "Terapia Ocupacional infantil",
      description:
        "Intervención en autonomía, desarrollo infantil, participación y desempeño ocupacional.",
    },
    {
      name: "Terapia Ocupacional para personas mayores",
      description:
        "Intervención para favorecer la autonomía personal y la participación en actividades cotidianas.",
    },
    {
      name: "Integración sensorial",
      description:
        "Intervención sobre el procesamiento sensorial y su repercusión en el desarrollo y la vida diaria.",
    },
    {
      name: "Estimulación cognitiva",
      description:
        "Actividades orientadas al mantenimiento y estimulación de las capacidades cognitivas.",
    },
    {
      name: "Intervención en demencias",
      description:
        "Intervención ocupacional para favorecer la funcionalidad, autonomía y calidad de vida de personas con demencia.",
    },
    {
      name: "Neurorrehabilitación",
      description:
        "Intervención orientada a mejorar la funcionalidad y la autonomía después de alteraciones neurológicas.",
    },
    {
      name: "Rehabilitación física",
      description:
        "Intervención para favorecer las capacidades funcionales y la participación en actividades cotidianas.",
    },
    {
      name: "Autonomía personal",
      description:
        "Intervención en actividades básicas e instrumentales de la vida diaria.",
    },
    {
      name: "Asesoramiento en adaptación del entorno",
      description:
        "Orientación sobre adaptación del entorno, accesibilidad y productos de apoyo para favorecer la autonomía.",
    },
  ];

  // ==========================================
  // ASESORAMIENTO A FAMILIAS
  // ==========================================

  const familyServices: ServiceItem[] = [
    {
      name: "Asesoramiento y apoyo online a familias",
      description:
        "Orientación a familias sobre autonomía personal, desarrollo infantil, Terapia Ocupacional y necesidades de apoyo.",
    },
    {
      name: "Orientación sobre desarrollo infantil",
      description:
        "Asesoramiento a familias sobre desarrollo, participación, autonomía y desempeño ocupacional infantil.",
    },
    {
      name: "Orientación sobre autonomía personal",
      description:
        "Asesoramiento sobre estrategias para favorecer la autonomía y participación en actividades cotidianas.",
    },
  ];

  // ==========================================
  // FORMACIÓN PARA EMPRESAS SOCIOSANITARIAS
  // ==========================================

  const companyServices: ServiceItem[] = [
    {
      name: "Formación para empresas del sector sociosanitario",
      description:
        "Formación especializada para empresas, entidades y profesionales del ámbito sociosanitario y de atención a personas en situación de dependencia.",
    },
    {
      name: "Formación en atención sociosanitaria",
      description:
        "Formación sobre atención y apoyo a personas dependientes en instituciones sociales y en el ámbito domiciliario.",
    },
    {
      name: "Formación en atención a personas mayores",
      description:
        "Capacitación de profesionales para la atención, acompañamiento y promoción de la autonomía de personas mayores.",
    },
    {
      name: "Formación en atención a personas en situación de dependencia",
      description:
        "Contenidos formativos sobre necesidades de apoyo, cuidados, funcionalidad y atención centrada en la persona.",
    },
    {
      name: "Formación en demencias y deterioro cognitivo",
      description:
        "Formación para profesionales sobre características de las demencias, comunicación, intervención y acompañamiento.",
    },
    {
      name: "Formación en estimulación cognitiva",
      description:
        "Capacitación en actividades y estrategias de estimulación cognitiva para profesionales sociosanitarios.",
    },
    {
      name: "Formación en autonomía personal y actividades de la vida diaria",
      description:
        "Formación en estrategias para fomentar la autonomía, independencia y participación de personas dependientes.",
    },
    {
      name: "Formación en discapacidad y diversidad funcional",
      description:
        "Formación sobre necesidades de apoyo, inclusión, accesibilidad y participación de personas con discapacidad.",
    },
    {
      name: "Formación en movilización y transferencias",
      description:
        "Formación sobre principios de movilización, transferencias y apoyo funcional a personas con movilidad reducida.",
    },
    {
      name: "Formación en atención centrada en la persona",
      description:
        "Formación sobre modelos de atención centrados en la persona, dignidad, preferencias y calidad de vida.",
    },

    {
      name: "Formación para residencias y centros sociosanitarios",
      description:
        "Programas formativos adaptados a las necesidades de residencias, centros de día, entidades y organizaciones sociosanitarias.",
    },
  ];

  // ==========================================
  // FUNCIÓN TIPADA PARA CREAR OFERTAS
  // ==========================================

  const createOffers = (
    services: ServiceItem[],
    area: SchemaArea
  ): Record<string, unknown>[] => {
    return services.map((service: ServiceItem) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: service.name,
        description: service.description,
        provider: {
          "@id": organizationId,
        },
        areaServed: area,
      },
    }));
  };

  // ==========================================
  // DATOS ESTRUCTURADOS
  // ==========================================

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
          "Mente Abierta es una academia de formación académica y una entidad especializada en Terapia Ocupacional y formación para empresas del sector sociosanitario. Ofrece clases particulares de ESO, Bachillerato, Formación Profesional y universidad, preparación de Selectividad PAU y pruebas de acceso, así como apoyo especializado en Química, Física, Matemáticas y asignaturas universitarias de ciencias. También desarrolla formación para empresas y profesionales sociosanitarios, y servicios de Terapia Ocupacional. Atención online en toda España y presencial en Málaga, Granada, Nerja y la Axarquía.",

        email: "info@academia-menteabierta.com",
        telephone: "+34604332608",

        contactPoint: {
          "@type": "ContactPoint",
          telephone: "+34604332608",
          email: "info@academia-menteabierta.com",
          contactType: "Atención e información",
          availableLanguage: ["es"],
          url: "https://wa.me/34604332608",
        },

        areaServed: [
          onlineArea,
          ...presencialArea,
        ],

        availableLanguage: ["es"],

        sameAs: [
          "https://www.instagram.com/academiamenteabierta/",
          "https://www.facebook.com/academiamenteabierta",
        ],

        knowsAbout: [
          "Educación y formación académica",
          "Clases particulares online",
          "Educación Secundaria Obligatoria",
          "Bachillerato",
          "Formación Profesional",
          "Pruebas de acceso a Formación Profesional",
          "Selectividad PAU",
          "Pruebas de acceso a la universidad",
          "Pruebas PCE UNED",
          "Química universitaria",
          "Química General",
          "Química Inorgánica",
          "Química Orgánica",
          "Química Analítica",
          "Química Física",
          "Química Instrumental",
          "Química Cuántica",
          "Termodinámica Química",
          "Cinética Química",
          "Electroquímica",
          "Espectroscopia",
          "Bioquímica",
          "Química Industrial",
          "Química Ambiental",
          "Química de Materiales",
          "Química de Polímeros",
          "Física",
          "Matemáticas",
          "Terapia Ocupacional",
          "Terapia Ocupacional infantil",
          "Terapia Ocupacional para personas mayores",
          "Integración sensorial",
          "Neurodesarrollo",
          "Autonomía personal",
          "Estimulación cognitiva",
          "Demencias",
          "Neurorrehabilitación",
          "Rehabilitación física",
          "Atención sociosanitaria",
          "Formación para empresas sociosanitarias",
          "Formación de profesionales sociosanitarios",
          "Atención a personas en situación de dependencia",
          "Atención centrada en la persona",
          "Asesoramiento a familias",
        ],

        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Servicios de Mente Abierta",

          itemListElement: [
            {
              "@type": "OfferCatalog",
              name: "Academia y formación académica",
              itemListElement: createOffers(
                academicServices,
                onlineArea
              ),
            },
            {
              "@type": "OfferCatalog",
              name: "Terapia Ocupacional",
              itemListElement: createOffers(
                occupationalServices,
                presencialArea
              ),
            },
            {
              "@type": "OfferCatalog",
              name: "Asesoramiento y apoyo a familias",
              itemListElement: createOffers(
                familyServices,
                onlineArea
              ),
            },
            {
              "@type": "OfferCatalog",
              name: "Formación para empresas del sector sociosanitario",
              itemListElement: createOffers(
                companyServices,
                [
                  onlineArea,
                  ...presencialArea,
                ]
              ),
            },
          ],
        },
      },

      // WEB SITE

      {
        "@type": "WebSite",
        "@id": websiteId,
        url: baseUrl,
        name: "Academia Mente Abierta",
        publisher: {
          "@id": organizationId,
        },
        inLanguage: "es-ES",
      },

      // PÁGINA PRINCIPAL

      {
        "@type": "WebPage",
        "@id": `${baseUrl}/#webpage`,
        url: baseUrl,
        name: "Mente Abierta | Academia, Terapia Ocupacional y Formación Sociosanitaria",
        description:
          "Academia online en España, clases particulares de ciencias, apoyo universitario, formación para empresas sociosanitarias y Terapia Ocupacional en Málaga, Granada, Nerja y Axarquía.",
        isPartOf: {
          "@id": websiteId,
        },
        about: {
          "@id": organizationId,
        },
        publisher: {
          "@id": organizationId,
        },
        inLanguage: "es-ES",
      },

      // FORMACIÓN ACADÉMICA

      {
        "@type": "Service",
        "@id": `${baseUrl}/#formacion-academica`,
        name: "Academia y formación académica online",
        description:
          "Clases particulares online de ESO, Bachillerato, Formación Profesional y universidad. Preparación de Selectividad PAU, pruebas de acceso a ciclos formativos, acceso universitario y asignaturas universitarias de Química, Física y Matemáticas.",
        provider: {
          "@id": organizationId,
        },
        areaServed: onlineArea,
      },

      // TERAPIA OCUPACIONAL

      {
        "@type": "Service",
        "@id": `${baseUrl}/#terapia-ocupacional`,
        name: "Servicios de Terapia Ocupacional",
        description:
          "Terapia Ocupacional infantil y para personas mayores, integración sensorial, estimulación cognitiva, intervención en demencias, neurorrehabilitación y rehabilitación física.",
        provider: {
          "@id": organizationId,
        },
        areaServed: presencialArea,
      },

      // FAMILIAS

      {
        "@type": "Service",
        "@id": `${baseUrl}/#apoyo-familias`,
        name: "Asesoramiento y apoyo online a familias",
        description:
          "Asesoramiento online a familias sobre autonomía personal, desarrollo infantil, Terapia Ocupacional y necesidades de apoyo.",
        provider: {
          "@id": organizationId,
        },
        areaServed: onlineArea,
      },

      // FORMACIÓN PARA EMPRESAS

      {
        "@type": "Service",
        "@id": `${baseUrl}/#formacion-empresas-sociosanitarias`,
        name: "Formación para empresas del sector sociosanitario",
        description:
          "Formación para empresas, residencias, centros de día y entidades sociosanitarias. Programas formativos para profesionales sobre atención a personas dependientes, envejecimiento, demencias, estimulación cognitiva, autonomía personal, movilización, discapacidad y atención centrada en la persona.",
        provider: {
          "@id": organizationId,
        },
        areaServed: [
          onlineArea,
          ...presencialArea,
        ],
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
