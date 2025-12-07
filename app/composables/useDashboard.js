import { ref } from "vue";

export const useDashboard = () => {
  const { $api } = useNuxtApp();

  const loading = ref(false);
  const isSuccess = ref(false);
  const isError = ref(false);
  const errorMessage = ref("");
  const upcomingTrips = ref([]);
  const pagination = ref({});

  const getUpcomingTrips = async (page = 1, limit = 10) => {
    loading.value = true;
    isSuccess.value = false;
    isError.value = false;
    errorMessage.value = "";

    try {
      const res = await $api.get(
        `/itineraries?page=${page}&limit=${limit}&tipe=upcoming`
      );

      upcomingTrips.value = res?.data || [];
      pagination.value = res?.pagination || {};

      isSuccess.value = true;
    } catch (e) {
      console.error("Fetch upcoming trip error:", e);
      isError.value = true;
      errorMessage.value =
        e?.response?.data?.message ||
        e?.message ||
        "Failed to load upcoming trip.";
    } finally {
      loading.value = false;
    }
  };

  return {
    loading,
    isSuccess,
    isError,
    errorMessage,
    upcomingTrips,
    pagination,
    getUpcomingTrips,
  };
};
