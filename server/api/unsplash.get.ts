import { defineEventHandler, getQuery } from "h3";

const UNSPLASH_ACCESS_KEY = process.env.UNSPLASH_ACCESS_KEY;

export default defineEventHandler(async (event) => {
  const { query } = getQuery(event);

  if (!query) {
    return {
      error:
        'Parameter "query" diperlukan. Contoh: /api/unsplash?query=Gunung Bromo',
    };
  }

  if (!UNSPLASH_ACCESS_KEY) {
    return { error: "API key Unsplash belum diset." };
  }

  try {
    const res = await $fetch(
      `https://api.unsplash.com/search/photos?query=${encodeURIComponent(
        query
      )}&per_page=1&client_id=${UNSPLASH_ACCESS_KEY}`
    );

    const image = res.results?.[0]?.urls?.regular || null;

    return {
      query,
      image,
      photographer: res.results?.[0]?.user?.name || null,
      source_url: res.results?.[0]?.links?.html || null,
    };
  } catch (error) {
    console.error("Gagal fetch dari Unsplash:", error);
    return { error: "Gagal mengambil gambar dari Unsplash" };
  }
});
