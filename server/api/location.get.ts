import { defineEventHandler, getQuery } from "h3";

const UNSPLASH_ACCESS_KEY = process.env.UNSPLASH_ACCESS_KEY;

export default defineEventHandler(async (event) => {
  const { name } = getQuery(event);
  if (!name) return { error: 'Parameter "name" diperlukan.' };

  try {
    // 1️⃣ Ambil lokasi dari OpenStreetMap
    const locationRes = await $fetch(
      `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(
        name
      )}`
    );
    const location = locationRes?.[0];

    // 2️⃣ Ambil deskripsi dari Wikipedia (pencarian bebas)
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

    // 3️⃣ Ambil 3 gambar dari Unsplash
    let images = [
      "/images/default.jpg",
      "/images/default.jpg",
      "/images/default.jpg",
    ];
    if (UNSPLASH_ACCESS_KEY) {
      try {
        const unsplashRes = await $fetch(
          `https://api.unsplash.com/search/photos?query=${encodeURIComponent(
            name
          )}&per_page=3&client_id=${UNSPLASH_ACCESS_KEY}`
        );
        const results = unsplashRes.results || [];
        if (results.length > 0) {
          images = results.map((r) => r.urls?.regular).slice(0, 3);
        }
      } catch (e) {
        console.warn("Gagal ambil gambar Unsplash:", e.message);
      }
    }

    // 4️⃣ Return hasil lengkap
    return {
      name,
      description,
      images,
      location: {
        lat: location?.lat,
        lon: location?.lon,
        display_name: location?.display_name,
      },
    };
  } catch (error) {
    console.error("Error di /api/location:", error);
    return { error: "Gagal mengambil data API", details: error };
  }
});
