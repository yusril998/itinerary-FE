import { defineEventHandler, getQuery } from "h3";
import { useRuntimeConfig } from "#imports";

export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig();
  const UNSPLASH_ACCESS_KEY =
    config.UNSPLASH_ACCESS_KEY || config.public.UNSPLASH_ACCESS_KEY;

  const { name } = getQuery(event);
  if (!name) return { error: 'Parameter "name" diperlukan.' };

  try {
    let description = "Deskripsi tidak tersedia.";
    try {
      const wikiSearch = await $fetch(
        `https://en.wikipedia.org/w/api.php?action=query&generator=search&gsrsearch=${encodeURIComponent(
          name
        )}&prop=extracts&exintro&explaintext&format=json&origin=*`
      );

      const pages = wikiSearch.query?.pages;
      if (pages) {
        const firstPage = Object.values(pages)[0];
        description = firstPage?.extract || description;
      }
    } catch (err) {
      console.warn("Gagal ambil Wikipedia:", err.message);
    }

    let images = [];
    if (UNSPLASH_ACCESS_KEY) {
      try {
        const unsplashRes = await $fetch(
          `https://api.unsplash.com/search/photos?query=${encodeURIComponent(
            name
          )}&per_page=6&client_id=${UNSPLASH_ACCESS_KEY}`
        );
        const results = unsplashRes.results || [];
        if (results.length > 0) {
          images = results.map((r) => r.urls?.regular).slice(0, 6);
        }
      } catch (e) {
        console.warn("Gagal ambil gambar Unsplash:", e.message);
      }
    }

    return {
      name,
      description,
      images,
    };
  } catch (error) {
    console.error("Error di /api/location:", error);
    return { error: "Gagal mengambil data API", details: error };
  }
});
