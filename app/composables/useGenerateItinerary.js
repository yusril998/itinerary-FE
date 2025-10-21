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
        {
          headers: {
            Authorization: `Bearer ${accessToken.value}`,
            "Content-Type": "application/json",
          },
          body: payload,
        }
      );

      toastStore.handleShowToast({
        isShow: true,
        message: "Itinerary berhasil dibuat!",
        type: "success",
        timer: 3000,
      });

      return res;
    } catch (err) {
      console.error("Error generating itinerary:", err);

      toastStore.handleShowToast({
        isShow: true,
        message:
          err?.response?._data?.message ||
          "Gagal membuat itinerary. Silakan coba lagi.",
        type: "error",
        timer: 4000,
      });

      throw err;
    }
  };

  return {
    generateTrip,
  };
}
