import { ref } from "vue";
import { useRouter } from "vue-router";
import { useToastStore } from "~/stores/toast";
import { useGenerateItinerary } from "~/composables/useGenerateItinerary";
import { debounce } from "~/utils/debounce";

// --- Helper Functions (Pure Logic & Formatting) ---

/**
 * Formats a starting point object from the API response.
 * @param {Object} p - Raw point data
 * @returns {Object} Formatted point for UI
 */
const formatStartingPoint = (p) => {
  const [plat, plon] = (p.coordinates || "")
    .split(",")
    .map((x) => parseFloat(x.trim()));

  const cleanAddress = (p.address || "")
    .replace(/^\[/, "")
    .replace(/\]$/, "");

  return {
    label: p.name || "Unnamed Place",
    value: p.name || "",
    caption: cleanAddress,
    meta: {
      address: Array.isArray(p.address) ? p.address.join(", ") : "",
      lat: plat || null,
      lon: plon || null,
      link: p.link || "",
      category: p.category || "",
    },
  };
};

/**
 * Formats date to YYYY-MM-DD string.
 * @param {Date|string} date 
 * @returns {string|null}
 */
const formatDateOnly = (date) => {
  if (!date) return null;
  if (typeof date === "string" && date.includes("-")) {
    return date;
  }

  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};

// --- Dummy Data ---
const DUMMY_CITIES = [
  { label: "KOTA JAKARTA UTARA, DKI Jakarta", value: "KOTA JAKARTA UTARA", lat: "-6.1384", lon: "106.8641" },
  { label: "KOTA JAKARTA SELATAN, DKI Jakarta", value: "KOTA JAKARTA SELATAN", lat: "-6.2615", lon: "106.8106" },
  { label: "KOTA JAKARTA TIMUR, DKI Jakarta", value: "KOTA JAKARTA TIMUR", lat: "-6.2250", lon: "106.9004" },
  { label: "KOTA JAKARTA PUSAT, DKI Jakarta", value: "KOTA JAKARTA PUSAT", lat: "-6.1751", lon: "106.8650" },
  { label: "KOTA JAKARTA BARAT, DKI Jakarta", value: "KOTA JAKARTA BARAT", lat: "-6.1674", lon: "106.7637" },
  { label: "KOTA BANDUNG, Jawa Barat", value: "KOTA BANDUNG", lat: "-6.9175", lon: "107.6191" },
  { label: "KOTA MEDAN, Sumatera Utara", value: "KOTA MEDAN", lat: "3.5952", lon: "98.6722" },
  { label: "KOTA PADANG, Sumatera Barat", value: "KOTA PADANG", lat: "-0.9471", lon: "100.4172" },
  { label: "BALI (DENPASAR), Bali", value: "BALI", lat: "-8.6705", lon: "115.2126" }
];

const DUMMY_STARTING_POINTS = {
  "JAKARTA": [
    { label: "Soekarno-Hatta International Airport (CGK)", value: "Soekarno-Hatta International Airport", caption: "Airport", meta: { address: "Tangerang, Banten", lat: -6.1275, lon: 106.6537 } },
    { label: "Halim Perdanakusuma Airport (HLP)", value: "Halim Perdanakusuma Airport", caption: "Airport", meta: { address: "Jakarta Timur", lat: -6.2652, lon: 106.8856 } },
    { label: "Stasiun Gambir", value: "Gambir Station", caption: "Train Station", meta: { address: "Jakarta Pusat", lat: -6.1767, lon: 106.8306 } },
    { label: "Stasiun Pasar Senen", value: "Pasar Senen Station", caption: "Train Station", meta: { address: "Jakarta Pusat", lat: -6.1750, lon: 106.8453 } },
    { label: "Stasiun Manggarai", value: "Manggarai Station", caption: "Train Station", meta: { address: "Jakarta Selatan", lat: -6.2099, lon: 106.8502 } },
    { label: "Stasiun Jakarta Kota", value: "Jakarta Kota Station", caption: "Train Station", meta: { address: "Jakarta Barat", lat: -6.1376, lon: 106.8146 } },
    { label: "Terminal Kampung Rambutan", value: "Terminal Kampung Rambutan", caption: "Bus Terminal", meta: { address: "Jakarta Timur", lat: -6.3095, lon: 106.8818 } },
    { label: "Terminal Pulo Gebang", value: "Terminal Pulo Gebang", caption: "Bus Terminal", meta: { address: "Jakarta Timur", lat: -6.2111, lon: 106.9535 } },
    { label: "Terminal Lebak Bulus (MRT)", value: "Stasiun MRT Lebak Bulus", caption: "MRT Station", meta: { address: "Jakarta Selatan", lat: -6.2891, lon: 106.7744 } },
    { label: "Blok M Square (Terminal)", value: "Blok M", caption: "Terminal/Hub", meta: { address: "Jakarta Selatan", lat: -6.2435, lon: 106.8021 } },
    { label: "Tanjung Priok Port", value: "Pelabuhan Tanjung Priok", caption: "Port", meta: { address: "Jakarta Utara", lat: -6.1321, lon: 106.8715 } },
    // Hotels
    { label: "Hotel Indonesia Kempinski Jakarta", value: "Hotel Indonesia Kempinski Jakarta", caption: "Hotel", meta: { address: "Jakarta Pusat", lat: -6.1973, lon: 106.8218 } },
    { label: "The Ritz-Carlton Jakarta, Pacific Place", value: "The Ritz-Carlton Jakarta, Pacific Place", caption: "Hotel", meta: { address: "Jakarta Selatan", lat: -6.2235, lon: 106.8099 } },
    { label: "Fairmont Jakarta", value: "Fairmont Jakarta", caption: "Hotel", meta: { address: "Jakarta Pusat", lat: -6.2223, lon: 106.7995 } },
    { label: "Pullman Jakarta Central Park", value: "Pullman Jakarta Central Park", caption: "Hotel", meta: { address: "Jakarta Barat", lat: -6.1764, lon: 106.7915 } },
    { label: "Grand Hyatt Jakarta", value: "Grand Hyatt Jakarta", caption: "Hotel", meta: { address: "Jakarta Pusat", lat: -6.1950, lon: 106.8227 } }
  ],
  "BANDUNG": [
    { label: "Husein Sastranegara International Airport (BDO)", value: "Husein Sastranegara International Airport", caption: "Airport", meta: { address: "Cicendo, Bandung", lat: -6.9006, lon: 107.5762 } },
    { label: "Stasiun Bandung (Kebon Kawung)", value: "Bandung Station", caption: "Train Station", meta: { address: "Kebon Kawung, Bandung", lat: -6.9147, lon: 107.6025 } },
    { label: "Stasiun Kiaracondong", value: "Kiaracondong Station", caption: "Train Station", meta: { address: "Kiaracondong, Bandung", lat: -6.9250, lon: 107.6465 } },
    { label: "Stasiun Kereta Cepat Padalarang (Whoosh)", value: "Stasiun Padalarang", caption: "HSR Station", meta: { address: "Padalarang, Bandung Barat", lat: -6.8407, lon: 107.4729 } },
    { label: "Stasiun Kereta Cepat Tegalluar (Whoosh)", value: "Stasiun Tegalluar", caption: "HSR Station", meta: { address: "Cibiru Hilir, Bandung", lat: -6.9654, lon: 107.7291 } },
    { label: "Terminal Leuwipanjang", value: "Terminal Leuwipanjang", caption: "Bus Terminal", meta: { address: "Leuwipanjang, Bandung", lat: -6.9458, lon: 107.5937 } },
    { label: "Terminal Cicaheum", value: "Terminal Cicaheum", caption: "Bus Terminal", meta: { address: "Cicaheum, Bandung", lat: -6.9023, lon: 107.6565 } },
    { label: "Pasteur (Trans Travel Hub)", value: "Pasteur", caption: "Travel Hub", meta: { address: "Pasteur, Bandung", lat: -6.8943, lon: 107.5892 } },
    // Hotels
    { label: "The Trans Luxury Hotel Bandung", value: "The Trans Luxury Hotel Bandung", caption: "Hotel", meta: { address: "Batununggal, Bandung", lat: -6.9261, lon: 107.6365 } },
    { label: "Hilton Bandung", value: "Hilton Bandung", caption: "Hotel", meta: { address: "Cicendo, Bandung", lat: -6.9157, lon: 107.5969 } },
    { label: "Padma Hotel Bandung", value: "Padma Hotel Bandung", caption: "Hotel", meta: { address: "Cidadap, Bandung", lat: -6.8485, lon: 107.6101 } },
    { label: "Crowne Plaza Bandung", value: "Crowne Plaza Bandung", caption: "Hotel", meta: { address: "Sumur Bandung, Bandung", lat: -6.9185, lon: 107.6128 } },
    { label: "GH Universal Hotel Bandung", value: "GH Universal Hotel Bandung", caption: "Hotel", meta: { address: "Cidadap, Bandung", lat: -6.8369, lon: 107.5947 } }
  ],
  "MEDAN": [
    { label: "Kualanamu International Airport (KNO)", value: "Kualanamu International Airport", caption: "Airport", meta: { address: "Deli Serdang", lat: 3.6422, lon: 98.8852 } },
    { label: "Stasiun Medan (City Railway)", value: "Stasiun Medan", caption: "Train Station", meta: { address: "Medan Barat", lat: 3.5930, lon: 98.6787 } },
    { label: "Terminal Amplas", value: "Terminal Amplas", caption: "Bus Terminal", meta: { address: "Medan Amplas", lat: 3.5386, lon: 98.7187 } },
    { label: "Terminal Pinang Baris", value: "Terminal Pinang Baris", caption: "Bus Terminal", meta: { address: "Medan Sunggal", lat: 3.5936, lon: 98.6083 } },
    { label: "Pelabuhan Belawan", value: "Pelabuhan Belawan", caption: "Port", meta: { address: "Medan Belawan", lat: 3.7845, lon: 98.6833 } },
    // Hotels
    { label: "JW Marriott Hotel Medan", value: "JW Marriott Hotel Medan", caption: "Hotel", meta: { address: "Medan Barat, Medan", lat: 3.5967, lon: 98.6756 } },
    { label: "Grand Swiss-Belhotel Medan", value: "Grand Swiss-Belhotel Medan", caption: "Hotel", meta: { address: "Medan Petisah, Medan", lat: 3.5938, lon: 98.6775 } },
    { label: "Aryaduta Medan", value: "Aryaduta Medan", caption: "Hotel", meta: { address: "Medan Petisah, Medan", lat: 3.5901, lon: 98.6751 } },
    { label: "Adimulia Hotel Medan", value: "Adimulia Hotel Medan", caption: "Hotel", meta: { address: "Medan Petisah, Medan", lat: 3.5855, lon: 98.6713 } },
    { label: "Cambridge Hotel Medan", value: "Cambridge Hotel Medan", caption: "Hotel", meta: { address: "Medan Petisah, Medan", lat: 3.5815, lon: 98.6655 } }
  ],
  "PADANG": [
    { label: "Minangkabau International Airport (PDG)", value: "Minangkabau International Airport", caption: "Airport", meta: { address: "Padang Pariaman", lat: -0.7858, lon: 100.2918 } },
    { label: "Stasiun Padang (Simpang Haru)", value: "Stasiun Padang", caption: "Train Station", meta: { address: "Padang Timur", lat: -0.9428, lon: 100.3734 } },
    { label: "Terminal Anak Air", value: "Terminal Anak Air", caption: "Bus Terminal", meta: { address: "Koto Tangah", lat: -0.8666, lon: 100.3393 } },
    { label: "Masjid Raya Sumatera Barat", value: "Masjid Raya Sumbar", caption: "Landmark", meta: { address: "Padang Utara", lat: -0.9242, lon: 100.3623 } },
    { label: "Pelabuhan Teluk Bayur", value: "Pelabuhan Teluk Bayur", caption: "Port", meta: { address: "Padang Selatan", lat: -0.9996, lon: 100.3698 } },
    // Hotels
    { label: "The ZHM Premiere Padang", value: "The ZHM Premiere Padang", caption: "Hotel", meta: { address: "Padang Barat, Padang", lat: -0.9500, lon: 100.3585 } },
    { label: "Mercure Padang", value: "Mercure Padang", caption: "Hotel", meta: { address: "Padang Barat, Padang", lat: -0.9587, lon: 100.3556 } },
    { label: "Pangeran Beach Hotel", value: "Pangeran Beach Hotel", caption: "Hotel", meta: { address: "Padang Utara, Padang", lat: -0.9238, lon: 100.3506 } },
    { label: "ibis Padang", value: "ibis Padang", caption: "Hotel", meta: { address: "Padang Utara, Padang", lat: -0.9388, lon: 100.3605 } },
    { label: "Truntum Padang", value: "Truntum Padang", caption: "Hotel", meta: { address: "Padang Barat, Padang", lat: -0.9535, lon: 100.3550 } }
  ],
  "BALI": [
    { label: "I Gusti Ngurah Rai International Airport (DPS)", value: "I Gusti Ngurah Rai International Airport", caption: "Airport", meta: { address: "Tuban, Badung", lat: -8.7482, lon: 115.1672 } },
    { label: "Terminal Mengwi", value: "Terminal Mengwi", caption: "Bus Terminal", meta: { address: "Mengwi, Badung", lat: -8.5417, lon: 115.1744 } },
    { label: "Terminal Ubung", value: "Terminal Ubung", caption: "Bus Terminal", meta: { address: "Denpasar Utara", lat: -8.6366, lon: 115.1952 } },
    { label: "Pelabuhan Sanur (Fast Boat)", value: "Sanur Harbour", caption: "Port", meta: { address: "Sanur, Denpasar", lat: -8.6738, lon: 115.2631 } },
    { label: "Pelabuhan Benoa", value: "Benoa Harbour", caption: "Port", meta: { address: "Denpasar Selatan", lat: -8.7437, lon: 115.2155 } },
    { label: "Ubud Central Parking", value: "Ubud Central Parking", caption: "Parking/Hub", meta: { address: "Ubud, Gianyar", lat: -8.5069, lon: 115.2625 } },
    { label: "Kuta Central Parking", value: "Kuta Central Parking", caption: "Parking/Hub", meta: { address: "Kuta, Badung", lat: -8.7105, lon: 115.1729 } },
    // Hotels
    { label: "The St. Regis Bali Resort", value: "The St. Regis Bali Resort", caption: "Hotel", meta: { address: "Nusa Dua, Badung", lat: -8.8143, lon: 115.2255 } },
    { label: "Ayana Resort and Spa, BALI", value: "Ayana Resort and Spa, BALI", caption: "Hotel", meta: { address: "Jimbaran, Badung", lat: -8.7863, lon: 115.1438 } },
    { label: "W Bali - Seminyak", value: "W Bali - Seminyak", caption: "Hotel", meta: { address: "Seminyak, Badung", lat: -8.6766, lon: 115.1534 } },
    { label: "Hard Rock Hotel Bali", value: "Hard Rock Hotel Bali", caption: "Hotel", meta: { address: "Kuta, Badung", lat: -8.7235, lon: 115.1699 } },
    { label: "Grand Hyatt Bali", value: "Grand Hyatt Bali", caption: "Hotel", meta: { address: "Nusa Dua, Badung", lat: -8.8049, lon: 115.2280 } }
  ]
};

/**
 * Composable: useTripForm
 * Handles trip generation form logic, city search, and itinerary processing.
 * Refactored for Enterprise standards: scalable, documented, and optimized.
 */
export const useTripForm = () => {
  // --- Dependencies ---
  const { $api } = useNuxtApp();
  const router = useRouter();
  const toastStore = useToastStore();
  const { generateTrip, getStartingPoints } = useGenerateItinerary();

  // --- State ---
  const isLoadingCities = ref(false);
  const isLoadingCitiesDest = ref(false);
  const isLoadingStartingPoints = ref(false);
  
  const filteredCities = ref([]);
  const filteredCitiesDest = ref([]);
  const filteredStartingPoints = ref([]);

  // --- Actions ---

  /**
   * Fetches cities based on query.
   * Generic handler for both departure and destination.
   * @param {string} query 
   * @param {Ref} targetRef 
   * @param {Ref} loadingRef 
   */
  const fetchCities = async (query, targetRef, loadingRef) => {
    loadingRef.value = true;
    try {
      // Use Dummy Data Directly
      const lowerQuery = (query || "").toLowerCase();
      
      const matchedDummies = DUMMY_CITIES.filter(c => 
        c.label.toLowerCase().includes(lowerQuery) || c.value.toLowerCase().includes(lowerQuery)
      );
      
      targetRef.value = matchedDummies;

    } catch (err) {
      console.error("[useTripForm] Failed to fetch cities:", err);
      targetRef.value = [];
    } finally {
      loadingRef.value = false;
    }
  };

  const filterCities = debounce(
    (query) => fetchCities(query, filteredCities, isLoadingCities),
    400
  );

  const filterCitiesDest = debounce(
    (query) => fetchCities(query, filteredCitiesDest, isLoadingCitiesDest),
    400
  );

  /**
   * Fetches starting points from API.
   */
  const fetchStartingPoints = async ({ query, country, lat, lon }) => {
    isLoadingStartingPoints.value = true;
    const destinationName = (country || "").toLowerCase();
    
    // console.log("Fetching starting points for:", destinationName, "Query:", query);

    try {
      let dummyPoints = [];
      
      // Find matching dummy key (e.g. "Bali" in "Bali, Indonesia")
      // Bidirectional check to be safe
      const matchedKey = Object.keys(DUMMY_STARTING_POINTS).find(key => {
        const k = key.toLowerCase();
        return destinationName.includes(k) || k.includes(destinationName);
      });

      if (matchedKey) {
        dummyPoints = DUMMY_STARTING_POINTS[matchedKey];
        
        // Filter by query if present
        if (query) {
          const lowerQ = query.toLowerCase();
          dummyPoints = dummyPoints.filter(p => {
            const label = (p.label || "").toLowerCase();
            const value = (p.value || "").toLowerCase();
            const caption = (p.caption || "").toLowerCase();
            const address = (p.meta?.address || "").toLowerCase();
            
            return label.includes(lowerQ) || 
                   value.includes(lowerQ) || 
                   caption.includes(lowerQ) || 
                   address.includes(lowerQ);
          });
        }
      }

      filteredStartingPoints.value = dummyPoints;

    } catch (err) {
      console.error("[useTripForm] Error fetching starting points:", err);
      filteredStartingPoints.value = [];
    } finally {
      isLoadingStartingPoints.value = false;
    }
  };

  const filterStartingPoints = debounce(
    ({ query, country, lat, lon }) =>
      fetchStartingPoints({ query, country, lat, lon }),
    400
  );

  /**
   * Enriches trip items with photos.
   * Uses Parallel execution for performance optimization.
   * Prioritizes backend photo -> Unsplash specific -> Unsplash fallback.
   */
  const enrichTripWithPhotos = async (trip) => {
    if (!trip?.days?.length) return trip;

    const newTrip = JSON.parse(JSON.stringify(trip));

    // Optimize: Parallel processing of days
    await Promise.all(newTrip.days.map(async (day) => {
      if (!day.items) return;

      // Optimize: Parallel processing of items within a day
      await Promise.all(day.items.map(async (item) => {
        // Priority 1: Backend provided photo
        if (item.photo_url) {
          item.photo = item.photo_url;
          return;
        }

        // Priority 2: Fallback to Unsplash
        try {
          // Attempt specific search
          let res = await $fetch(
            `/api/unsplash?query=${encodeURIComponent(item.name)}`
          );

          // Attempt generic fallback
          if (!res?.image) {
            res = await $fetch(`/api/unsplash?query=wisata`);
          }

          item.photo = res?.image ?? null;
        } catch (err) {
          // Graceful degradation
          // console.warn(`[useTripForm] Photo fetch failed for ${item.name}`, err);
          item.photo = null;
        }
      }));
    }));

    return newTrip;
  };

  /**
   * Main function to generate trip.
   * Handles flow: Generate -> Enrich -> Store -> Redirect.
   */
  const tryGenerate = async (payload, isSubmitting, emit) => {
    try {
      const res = await generateTrip(payload);
      emit("doneGenerate");

      const tripData = res?.data ?? res;
      
      // Enrich with photos (Async/Parallel)
      const enriched = await enrichTripWithPhotos(tripData);

      // Store result
      localStorage.setItem("tripResponse", JSON.stringify(enriched));

      // Redirect logic
      if (router.currentRoute.value.path === "/trip-management/create") {
        router.go(0);
      } else {
        router.push("/trip-management/create");
      }
    } catch (err) {
      const code = err?.statusCode || err?.status;
      const apiData = err?.data;

      if (code === 400) {
        emit("budgetTight", apiData);
        emit("doneGenerate");
        return;
      }
      
      console.error("[useTripForm] Generate trip error:", err);
    } finally {
      isSubmitting.value = false;
    }
  };

  return {
    filteredCities,
    filteredCitiesDest,
    filteredStartingPoints,
    isLoadingCities,
    isLoadingCitiesDest,
    isLoadingStartingPoints,
    filterCities,
    filterCitiesDest,
    filterStartingPoints,
    formatDateOnly,
    enrichTripWithPhotos,
    tryGenerate,
  };
};
