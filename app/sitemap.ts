
import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://academia-menteabierta.com";

  const pages = [
    "",
    "/contacto",
    "/opiniones",
    "/terapiaocupacional",
    "/academia",
    "/clases",
    "/clases/alumnos-nee",
    "/clases/primaria-eso",
    "/clases/bachillerato",
    "/clases/bachillerato/quimicabach",
    "/clases/bachillerato/matematicasbach",
    "/clases/bachillerato/fisicabach",
    "/clases/universidad",
    "/clases/universidad/general",
    "/clases/universidad/organica",
    "/clases/universidad/inorganica",
    "/clases/universidad/quifi",
    "/clases/universidad/analitica",
    "/clases/universidad/bioquimica",
    "/clases/universidad/quimicafarmaceutica",
    "/sesiones",
    "/estimulacioncognitiva",
    "/rehabilitacionfisica",
    "/cursos",
    "/cursosterapia",
    "/colaboraciones",
    "/sobrenosotros",
  ];

  return pages.map((page) => ({
    url: `${baseUrl}${page}`,
  }));
}
