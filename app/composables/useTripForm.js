import { ref } from "vue";
import { debounce } from "~/utils/debounce";
import { useGenerateItinerary } from "~/composables/useGenerateItinerary";
import { useToastStore } from "~/stores/toast";
import { useRouter } from "vue-router";

export const useTripForm = () => {
  const router = useRouter();
  const toastStore = useToastStore();
  const { generateTrip, getStartingPoints } = useGenerateItinerary();
  const isLoadingCities = ref(false);
  const isLoadingCitiesDest = ref(false);
  const isLoadingStartingPoints = ref(false);
  const filteredCities = ref([]);
  const filteredCitiesDest = ref([]);
  const filteredStartingPoints = ref([]);
  const fetchCities = async (query, targetRef, loadingRef) => {
    if (!query || query.length < 2) return;

    loadingRef.value = true;
    try {
      const res = await $fetch(
        `/api/local-cities?search=${encodeURIComponent(query)}`
      );
      const cityList = res?.data ?? [];

      targetRef.value = cityList.map((city) => ({
        label: `${city.name}, ${city.country}`,
        value: `${city.name}, ${city.country}`,
      }));
    } catch (err) {
      console.error("Failed to fetch cities:", err);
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

  const fetchStartingPoints = async ({ query, country }) => {
    if (!query || query.length < 2) return;

    const trimmed = `${query.trim()} ${country}`;

    if (!trimmed || trimmed.length < 2) {
      filteredStartingPoints.value = [];
      return;
    }

    isLoadingStartingPoints.value = true;
    try {
      const points = await getStartingPoints(trimmed, country);
      const data = points?.data ?? points ?? [];

      if (!Array.isArray(data)) {
        filteredStartingPoints.value = [];
        return;
      }

      filteredStartingPoints.value = data.map((p) => {
        const [lat, lon] = (p.coordinates || "")
          .split(",")
          .map((x) => parseFloat(x.trim()));

        const addressText = Array.isArray(p.address)
          ? p.address.join(", ")
          : "";

        return {
          label: p.name || "Unnamed Place",
          value: p.name || "",
          caption: addressText,
          meta: {
            address: addressText,
            lat: lat || null,
            lon: lon || null,
            link: p.link || "",
            category: p.category || "",
          },
        };
      });
    } catch (err) {
      console.error("Error fetching starting points:", err);
      filteredStartingPoints.value = [];
    } finally {
      isLoadingStartingPoints.value = false;
    }
  };

  const filterStartingPoints = debounce(
    (query) => fetchStartingPoints(query),
    400
  );

  const formatDateOnly = (date) => {
    if (!date) return null;
    const d = new Date(date);
    return d.toISOString().split("T")[0];
  };

  const enrichTripWithPhotos = async (trip) => {
    if (!trip?.days?.length) return trip;

    const newTrip = JSON.parse(JSON.stringify(trip));

    for (const day of newTrip.days) {
      for (const item of day.items) {
        try {
          const res = await $fetch(
            `/api/unsplash?query=${encodeURIComponent(item.name)}`
          );
          item.photo = res?.image ?? null;
        } catch {
          item.photo = null;
        }
      }
    }
    return newTrip;
  };

  const tryGenerate = async (payload, isSubmitting, emit) => {
    const attemptGenerate = async (attempt = 1) => {
      try {
        const res = await generateTrip(payload);
        emit("doneGenerate");

        const tripData = res?.data ?? res;
        const enriched = await enrichTripWithPhotos(tripData);

        localStorage.setItem("tripResponse", JSON.stringify(enriched));
        router.push("/trip-management/create");
      } catch (err) {
        console.error(`Generate trip failed (attempt ${attempt}):`, err);

        toastStore.handleShowToast({
          isShow: true,
          message: `Failed to generate itinerary (attempt ${attempt})`,
          type: "error",
          timer: 3000,
        });

        emit("doneGenerate");

        if (attempt < 3) {
          await new Promise((r) => setTimeout(r, 1000));
          emit("openGenerate");
          await attemptGenerate(attempt + 1);
        } else {
          toastStore.handleShowToast({
            isShow: true,
            message: "All retry attempts failed. Please try again later.",
            type: "error",
            timer: 4000,
          });
        }
      } finally {
        isSubmitting.value = false;
      }
    };

    await attemptGenerate(1);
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
