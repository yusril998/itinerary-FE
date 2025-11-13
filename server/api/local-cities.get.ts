export default defineEventHandler(async (event) => {
  const query = getQuery(event);
  const search = query.search || "";

  if (!search) {
    return { data: [] };
  }

  const limit = query.limit || 100;

  const url = `https://api.ayomuslim.id/api/jadwalsholat/list/search?keyword=${encodeURIComponent(
    search
  )}&limit=${limit}`;

  try {
    const res = await fetch(url, {
      headers: {
        Accept: "application/json",
        "User-Agent": "GoItinerary/1.0 (candradwiprasetyo@gmail.com)",
      },
    });

    if (!res.ok) {
      const errText = await res.text();
      console.error("Local API Error:", errText);
      return { data: [] };
    }

    const json = await res.json();

    const formatted =
      json?.data?.map((item: any) => ({
        id: item.id,
        name: item.lokasi?.replace(/^Kota\s+/i, "").trim() || item.lokasi,
        country: item.country_name_en || "Indonesia",
        region: item.country_name_id || "Indonesia",
        lat: parseFloat(item.latitude),
        lon: parseFloat(item.longitude),
        display_name: `${item.lokasi}, ${item.country_name_en || "Indonesia"}`,
      })) || [];

    return { data: formatted };
  } catch (err) {
    console.error("Error fetching from local cities API:", err);
    return { data: [] };
  }
});
