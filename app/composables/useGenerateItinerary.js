import { useNuxtApp } from "nuxt/app";
import { useToastStore } from "~/stores/toast";

export function useGenerateItinerary() {
  const { $api } = useNuxtApp();
  const accessToken = useCookie("access_token");
  const toastStore = useToastStore();

  const generateTrip = async (payload) => {
    try {
      const res = await $api.post(
        "https://ai.goitinerary.xyz/v2/generate-trip",
        payload,
        {
          headers: {
            Authorization: `Bearer ${accessToken.value}`,
            "Content-Type": "application/json",
          },
          timeout: 300000,
        }
      );

      return res;
    } catch (err) {
      console.error("Error generating itinerary:", err);

      // toastStore.handleShowToast({
      //   isShow: true,
      //   message:
      //     err?.response?._data?.message ||
      //     "Sorry we couldn’t create your itinerary. Please try again.",
      //   type: "error",
      //   timer: 4000,
      // });

      throw err;
    }
  };

  const searchRecommendation = async (title, category, location) => {
    try {
      const res = await $api.post(
        "https://ai.goitinerary.xyz/v2/recommendation",
        { title, category, location },
        {
          headers: {
            Authorization: `Bearer ${accessToken.value}`,
            "Content-Type": "application/json",
          },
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
    try {
      const res = await $api.post(
        "https://ai.goitinerary.xyz/v2/starting-point",
        { departure, lat, lon },
        {
          headers: {
            Authorization: `Bearer ${accessToken.value}`,
            "Content-Type": "application/json",
          },
          timeout: 300000,
        }
      );

      return res?.data ?? res;
    } catch (err) {
      console.error("Error fetching starting points:", err);

      toastStore.handleShowToast({
        isShow: true,
        message:
          err?.response?._data?.message || "Failed to get starting point.",
        type: "error",
        timer: 3000,
      });

      return [];
    }
  };

  const getDetailItinerary = async (payload) => {
    try {
      const res = await $api.post(
        "https://ai.goitinerary.xyz/v2/detail-itinerary",
        payload,
        {
          headers: {
            Authorization: `Bearer ${accessToken.value}`,
            "Content-Type": "application/json",
          },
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
