export default defineEventHandler(async (event) => {
  const query = getQuery(event);
  const search = query.search || "";

  if (!search) {
    return { data: [] };
  }

  // Gunakan parameter q= agar lebih universal
  const url = `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(
    search
  )}&format=json&addressdetails=1&limit=10&accept-language=id`;

  try {
    const res = await fetch(url, {
      headers: {
        "User-Agent": "GoItinerary/1.0 (your-email@example.com)",
      },
    });

    if (!res.ok) {
      const errText = await res.text();
      console.error("OSM API Error:", errText);
      return { data: [] };
    }

    const data = await res.json();

    const filtered =
      data
        ?.filter(
          (item: any) =>
            item.addresstype === "city" || item.addresstype === "town"
        )
        ?.map((item: any) => ({
          id: item.place_id,
          name: item.name,
          country: item.address?.country || "",
          region:
            item.address?.state ||
            item.address?.region ||
            item.address?.county ||
            "",
          lat: item.lat,
          lon: item.lon,
          display_name: item.display_name,
        })) || [];

    return { data: filtered };
  } catch (err) {
    console.error("Error fetching from OSM:", err);
    return { data: [] };
  }
});
