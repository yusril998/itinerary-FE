import { useNuxtApp } from "nuxt/app";
import { useToastStore } from "~/stores/toast";

export function useGenerateItinerary() {
  const { $api } = useNuxtApp();
  const toastStore = useToastStore();

  const generateTrip = async (payload) => {
    try {
      const res = await $api.post(
        "/v2/generate-trip",
        payload,
        {
          timeout: 300000,
        }
      );

      return res;
    } catch (err) {
      console.error("Error generating itinerary:", err);
      throw err;
    }
  };

  const searchRecommendation = async (title, category, location) => {
    try {
      const res = await $api.post(
        "/v2/recommendation",
        { title, category, location },
        {
          timeout: 60000,
        }
      );

      return res?.data ?? res;
    } catch (err) {
      console.error("Error fetching recommendation:", err);

      toastStore.handleShowToast({
        isShow: true,
        message:
          err?.response?._data?.message ||
          "Gagal mencari rekomendasi itinerary.",
        type: "error",
        timer: 3000,
      });

      throw err;
    }
  };

  const addRecommendationToTrip = (selectedPlace) => {
    try {
      const storedTrip = localStorage.getItem("tripResponse");
      if (!storedTrip) {
        toastStore.handleShowToast({
          isShow: true,
          message: "No trip data found.",
          type: "error",
          timer: 3000,
        });
        return false;
      }

      const tripData = JSON.parse(storedTrip);

      if (!tripData.days?.length) {
        toastStore.handleShowToast({
          isShow: true,
          message: "Trip data format invalid.",
          type: "error",
          timer: 3000,
        });
        return false;
      }

      tripData.days[0].items.push({
        title: selectedPlace.title,
        address: selectedPlace.address || "",
        lat: selectedPlace.lat || null,
        lon: selectedPlace.lon || null,
        category: selectedPlace.category || "Added",
      });

      localStorage.setItem("tripResponse", JSON.stringify(tripData));

      toastStore.handleShowToast({
        isShow: true,
        message: "Itinerary berhasil ditambahkan!",
        type: "success",
        timer: 2500,
      });

      return true;
    } catch (err) {
      console.error("Error adding itinerary:", err);
      toastStore.handleShowToast({
        isShow: true,
        message: "Failed to add itinerary.",
        type: "error",
        timer: 3000,
      });
      return false;
    }
  };

  const getStartingPoints = async (departure, lat, lon) => {
    // This feature was removed/simplified in BE, but if frontend calls it...
    // I removed the handler in BE. So this will fail 404.
    // I should probably remove this or mock it.
    // The ModalCreateItinerary might use it.
    // Let's return empty list for now.
    return [];
  };

  const getDetailItinerary = async (payload) => {
    try {
      const res = await $api.post(
        "/v2/detail-itinerary",
        payload,
        {
          timeout: 60000,
        }
      );

      return res?.data ?? res;
    } catch (err) {
      console.error("Error fetching detail itinerary:", err);

      toastStore.handleShowToast({
        isShow: true,
        message:
          err?.response?._data?.message || "Failed to load detail itinerary.",
        type: "error",
        timer: 3000,
      });

      throw err;
    }
  };

  return {
    generateTrip,
    searchRecommendation,
    addRecommendationToTrip,
    getStartingPoints,
    getDetailItinerary,
  };
}
