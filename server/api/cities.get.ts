export default defineEventHandler(async (event) => {
  const query = getQuery(event);
  const search = query.search || "";

  console.log(" API called with search:", search);

  if (!search) {
    console.log("No search query provided.");
    return { data: [] };
  }

  const url = `https://wft-geo-db.p.rapidapi.com/v1/geo/cities?namePrefix=${encodeURIComponent(
    search
  )}&limit=10`;

  try {
    console.log("Fetching from:", url);
    console.log(
      "RapidAPI key status:",
      process.env.RAPIDAPI_KEY ? "Loaded" : "Missing"
    );

    const res = await fetch(url, {
      headers: {
        "x-rapidapi-host": "wft-geo-db.p.rapidapi.com",
        "x-rapidapi-key": process.env.RAPIDAPI_KEY!,
      },
    });

    console.log("Response status:", res.status);

    if (!res.ok) {
      const errText = await res.text();
      console.error("GeoDB API Error:", errText);
      return { data: [] };
    }

    const data = await res.json();
    console.log("Raw data from GeoDB:", JSON.stringify(data, null, 2));

    const cities =
      data?.data?.map((c: any) => ({
        id: c.id,
        name: c.name,
        country: c.country,
        region: c.region,
        countryCode: c.countryCode,
      })) || [];

    console.log("Parsed cities:", cities.length);

    return { data: cities };
  } catch (err) {
    console.error("Error fetching cities:", err);
    return { data: [] };
  }
});
