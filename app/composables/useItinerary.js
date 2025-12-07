import { ref } from "vue";

export const useItinerary = () => {
  const { $api } = useNuxtApp();

  const loading = ref(false);
  const isSuccess = ref(false);
  const isError = ref(false);
  const errorMessage = ref("");
  const itineraries = ref([]);
  const itinerary = ref(null);
  const pagination = ref({});

  const getItineraries = async (page = 1, limit = 8, append = false) => {
    loading.value = true;
    isSuccess.value = false;
    isError.value = false;
    errorMessage.value = "";

    try {
      const res = await $api.get(`/itineraries?page=${page}&limit=${limit}`);

      const newData = res?.data || [];
      const newPagination = res?.pagination || {};

      itineraries.value = append ? [...itineraries.value, ...newData] : newData;

      pagination.value = newPagination;
      isSuccess.value = true;
    } catch (e) {
      console.error("Fetch itineraries error:", e);
      isError.value = true;
      errorMessage.value =
        e?.response?.data?.message ||
        e?.message ||
        "Terjadi kesalahan saat mengambil daftar itinerary.";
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
      const res = await $api.get(`/itineraries/${id}`);
      itinerary.value = res || null;
      isSuccess.value = true;
      return res || null;
    } catch (e) {
      console.error("Fetch itinerary detail error:", e);
      isError.value = true;
      errorMessage.value =
        e?.response?.data?.message ||
        e?.message ||
        "Terjadi kesalahan saat mengambil detail itinerary.";
      return null;
    } finally {
      loading.value = false;
    }
  };

  const saveItinerary = async () => {
    isSuccess.value = false;
    isError.value = false;
    errorMessage.value = "";

    const storedTrip = localStorage.getItem("tripResponse");
    if (!storedTrip) {
      isError.value = true;
      errorMessage.value = "No trip data found in localStorage.";
      return;
    }

    const trip = JSON.parse(storedTrip);

    const payload = {
      trip_name: trip.trip_name,
      who: trip.who || 1,
      budget: trip.suggest_budget,
      departure: trip.departure,
      destination: trip.destination,
      start_date: trip.start_date,
      end_date: trip.end_date,
      starting_point: trip.starting_point,
      eat_in_a_day: trip.eat_in_a_day,
      destination_in_a_day: trip.destination_in_a_day,
      travel_vibe: trip.travel_vibe,
      days: trip.days,
    };

    loading.value = true;
    try {
      await $api.post("/itineraries", payload);
      isSuccess.value = true;
    } catch (e) {
      console.error("Save itinerary error:", e);
      isError.value = true;
      errorMessage.value =
        e?.response?.data?.message ||
        e?.message ||
        "Terjadi kesalahan saat menyimpan itinerary.";
    } finally {
      loading.value = false;
    }
  };

  const updateItinerary = async (id, payload) => {
    loading.value = true;
    isError.value = false;
    isSuccess.value = false;
    errorMessage.value = "";

    try {
      await $api.put(`/itineraries/${id}`, payload);
      isSuccess.value = true;
    } catch (e) {
      console.error("Update itinerary error:", e);
      isError.value = true;
      errorMessage.value =
        e?.response?.data?.meta?.message ||
        e?.response?.data?.message ||
        e?.message ||
        "Terjadi kesalahan saat memperbarui itinerary.";
    } finally {
      loading.value = false;
    }

    return { isError, errorMessage };
  };

  const deleteItinerary = async (id) => {
    loading.value = true;
    isError.value = false;
    errorMessage.value = "";

    try {
      await $api.delete(`/itineraries/${id}`);
      isSuccess.value = true;
    } catch (e) {
      console.error("Delete itinerary error:", e);
      isError.value = true;
      errorMessage.value =
        e?.response?.data?.meta?.message ||
        e?.response?.data?.message ||
        e?.message ||
        "Terjadi kesalahan saat menghapus itinerary.";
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
