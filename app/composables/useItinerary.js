import { ref } from "vue";

export const useItinerary = () => {
  const loading = ref(false);
  const isSuccess = ref(false);
  const isError = ref(false);
  const errorMessage = ref("");
  const itineraries = ref([]);
  const itinerary = ref(null);
  const pagination = ref({ page: 1, total_pages: 1 });

  // Load from LocalStorage
  const getItineraries = async (page = 1, limit = 8, append = false) => {
    loading.value = true;
    isSuccess.value = false;
    isError.value = false;
    errorMessage.value = "";

    try {
      // Simulate API delay
      await new Promise((resolve) => setTimeout(resolve, 500));

      const storedTrip = localStorage.getItem("tripResponse");
      const data = [];
      if (storedTrip) {
        try {
          const parsed = JSON.parse(storedTrip);
          // Ensure it has a uuid for keying
          if (!parsed.uuid) parsed.uuid = "local-trip";
          
          // Map to match CardItinerary props if needed
          // Card expects: trip_name, total_days, who, budget, uuid
          // The stored trip usually has these fields from backend response
          
          // Calculate total days if missing
          if (!parsed.total_days && parsed.days) {
             parsed.total_days = parsed.days.length;
          }

          data.push(parsed);
        } catch (e) {
          console.error("Error parsing stored trip", e);
        }
      }

      itineraries.value = data;
      isSuccess.value = true;
    } catch (e) {
      console.error("Fetch itineraries error:", e);
      isError.value = true;
      errorMessage.value = "Failed to load local itinerary.";
    } finally {
      loading.value = false;
    }
  };

  const getItineraryById = async (id) => {
    loading.value = true;
    isError.value = false;
    errorMessage.value = "";
    itinerary.value = null;

    try {
      await new Promise((resolve) => setTimeout(resolve, 300));
      const storedTrip = localStorage.getItem("tripResponse");
      if (storedTrip) {
        const parsed = JSON.parse(storedTrip);
        itinerary.value = parsed;
        isSuccess.value = true;
        return parsed;
      }
      return null;
    } catch (e) {
      isError.value = true;
      return null;
    } finally {
      loading.value = false;
    }
  };

  const saveItinerary = async () => {
    // In this "No DB" version, saving is just ensuring it's in LocalStorage (which it is).
    // We can simulate a success.
    loading.value = true;
    await new Promise((resolve) => setTimeout(resolve, 500));
    isSuccess.value = true;
    loading.value = false;
  };

  const updateItinerary = async (id, payload) => {
    // Update LocalStorage
    try {
        const storedTrip = localStorage.getItem("tripResponse");
        if (storedTrip) {
            const parsed = JSON.parse(storedTrip);
            const updated = { ...parsed, ...payload };
            localStorage.setItem("tripResponse", JSON.stringify(updated));
            isSuccess.value = true;
        }
    } catch(e) {
        isError.value = true;
    }
    return { isError, errorMessage };
  };

  const deleteItinerary = async (id) => {
    loading.value = true;
    try {
        localStorage.removeItem("tripResponse");
        itineraries.value = [];
        isSuccess.value = true;
    } catch(e) {
        isError.value = true;
    } finally {
        loading.value = false;
    }
    return { isError, errorMessage };
  };

  return {
    loading,
    isSuccess,
    isError,
    errorMessage,
    itineraries,
    itinerary,
    pagination,
    getItineraries,
    getItineraryById,
    saveItinerary,
    updateItinerary,
    deleteItinerary,
  };
};
