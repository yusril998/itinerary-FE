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
    if (!query || query.length < 2) return;

    loadingRef.value = true;
    try {
      const res = await $api.get(`/umum/indonesia-cities?lokasi=${query}`);
      const cityList = res ?? [];

      targetRef.value = cityList.map((city) => ({
        label: `${city.departure}`,
        value: `${city.departure}`,
        lat: `${city.lat}`,
        lon: `${city.lon}`,
      }));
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
    if (!query || query.length < 2) return;

    const trimmed = `${query.trim()} ${country}`;
    if (!trimmed || trimmed.length < 2) {
      filteredStartingPoints.value = [];
      return;
    }

    isLoadingStartingPoints.value = true;
    try {
      const points = await getStartingPoints(trimmed, lat, lon);
      const data = points?.data ?? points ?? [];

      filteredStartingPoints.value = data.map(formatStartingPoint);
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