import { ref } from "vue";

export const useItinerary = () => {
  const { $api } = useNuxtApp();
  const loading = ref(false);
  const isSuccess = ref(false);
  const isError = ref(false);
  const errorMessage = ref("");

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
      budget: trip.budget,
      departure: trip.departure,
      destination: trip.destination,
      start_date: trip.start_date,
      end_date: trip.end_date,
      days: trip.days || [],
    };

    loading.value = true;
    try {
      const res = await $api.post("/itineraries", payload);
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

  return {
    loading,
    isSuccess,
    isError,
    errorMessage,
    saveItinerary,
  };
};
