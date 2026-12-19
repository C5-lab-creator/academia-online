

import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://academia-menteabierta.com";
  const lastModified = new Date();

  const pages = [
    // Páginas principales
    { path: "", priority: 1.0 },
    { path: "/contacto", priority: 0.7 },
    { path: "/opiniones", priority: 0.8 },
    { path: "/sobrenosotros", priority: 0.9 },

    // Terapia Ocupacional
    { path: "/terapiaocupacional", priority: 0.95 },
    { path: "/asesoramientofamilias", priority: 0.95 },
    { path: "/sesiones", priority: 0.85 },
    { path: "/estimulacioncognitiva", priority: 0.9 },
    { path: "/rehabilitacionfisica", priority: 0.85 },
    { path: "/colaboraciones", priority: 0.9 },

    // Academia
    { path: "/academia", priority: 0.95 },
    { path: "/clases", priority: 0.9 },

    // Clases y apoyo educativo
    { path: "/clases/alumnos-nee", priority: 0.85 },
    { path: "/clases/primaria-eso", priority: 0.85 },
    { path: "/clases/bachillerato", priority: 0.9 },
    { path: "/clases/bachillerato/quimicabach", priority: 0.9 },
    { path: "/clases/bachillerato/matematicasbach", priority: 0.9 },
    { path: "/clases/bachillerato/fisicabach", priority: 0.85 },

    // Universidad
    { path: "/clases/universidad", priority: 0.9 },
    { path: "/clases/universidad/general", priority: 0.8 },
    { path: "/clases/universidad/organica", priority: 0.85 },
    { path: "/clases/universidad/inorganica", priority: 0.85 },
    { path: "/clases/universidad/quifi", priority: 0.85 },
    { path: "/clases/universidad/analitica", priority: 0.85 },
    { path: "/clases/universidad/bioquimica", priority: 0.85 },
    { path: "/clases/universidad/quimicafarmaceutica", priority: 0.85 },

    // Formación online
    { path: "/cursos", priority: 0.9 },
    { path: "/cursosterapia", priority: 0.85 },
  ];

  return pages.map(({ path, priority }) => ({
    url: `${baseUrl}${path}`,
    lastModified,
    changeFrequency: "monthly",
    priority,
  }));
}
