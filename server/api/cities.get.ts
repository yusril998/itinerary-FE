export default defineEventHandler(async (event) => {
  const query = getQuery(event);
  const search = query.search || "";

  if (!search) {
    return { data: [] };
  }

  const url = `https://wft-geo-db.p.rapidapi.com/v1/geo/cities?namePrefix=${encodeURIComponent(
    search
  )}&limit=10`;

  try {
    const res = await fetch(url, {
      headers: {
        "x-rapidapi-host": "wft-geo-db.p.rapidapi.com",
        "x-rapidapi-key": process.env.RAPIDAPI_KEY!,
      },
    });

    const data = await res.json();

    const cities =
      data?.data?.map((c: any) => ({
        id: c.id,
        name: c.name,
        country: c.country,
        region: c.region,
        countryCode: c.countryCode,
      })) || [];

    return { data: cities };
  } catch (err) {
    console.error("Error fetching cities:", err);
    return { data: [] };
  }
});
