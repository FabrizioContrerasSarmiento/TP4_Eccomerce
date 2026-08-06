import { getCategories } from "@/lib/categories";
import { getProducts } from "@/lib/products";

export default async function sitemap() {
  const baseUrl = "https://tp-4-eccomerce.vercel.app";

  const categories = await getCategories();
  const products = await getProducts();

  const categoryUrls = categories.map((category) => ({
    url: `${baseUrl}/category/${category._id}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  const productUrls = products.map((product) => ({
    url: `${baseUrl}/product/${product._id}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: 0.9,
  }));

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${baseUrl}/categories`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/cart`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.4,
    },
    {
      url: `${baseUrl}/checkout`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.4,
    },
    {
      url: `${baseUrl}/login`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.5,
    },
    ...categoryUrls,
    ...productUrls,
  ];
}

/*El Sitemap es un archivo XML que contiene la lista de todas las páginas importantes del sitio, incluyendo productos y categorías. Su función es ayudar a los motores de búsqueda a descubrir e indexar el contenido del sitio de manera más rápida y eficiente.*/
