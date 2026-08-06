export default function robots() {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
      },
    ],

    sitemap: "https://tp-4-eccomerce.vercel.app/sitemap.xml",
  };
}

/*El archivo Robots genera el archivo robots.txt, que indica a los motores de búsqueda qué partes del sitio pueden rastrear. En este proyecto se permite el acceso a todo el sitio y se informa la ubicación del Sitemap para facilitar el proceso de indexación. */
