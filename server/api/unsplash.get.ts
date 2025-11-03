import { defineEventHandler, getQuery } from "h3";
import { useRuntimeConfig } from "#imports";

interface UnsplashPhoto {
  urls: { regular: string };
  user: { name: string };
  links: { html: string };
}

interface UnsplashResponse {
  results: UnsplashPhoto[];
}

export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig();
  const UNSPLASH_ACCESS_KEY =
    config.UNSPLASH_ACCESS_KEY || config.public.UNSPLASH_ACCESS_KEY;

  const { query } = getQuery(event) as { query?: string };

  if (!query || typeof query !== "string") {
    return {
      error:
        'Parameter "query" diperlukan. Contoh: /api/unsplash?query=Gunung Bromo',
    };
  }

  if (!UNSPLASH_ACCESS_KEY) {
    return { error: "API key Unsplash belum diset." };
  }

  try {
    const res = await $fetch<UnsplashResponse>(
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
