import { ref } from "vue";

export const useCalendar = () => {
  const { $api } = useNuxtApp();

  const loading = ref(false);
  const isSuccess = ref(false);
  const isError = ref(false);
  const errorMessage = ref("");

  const calendarItems = ref([]);

  const getCalendarWidgetData = async ({
    type = "weekly",
    start_date,
    end_date,
  }) => {
    loading.value = true;
    isSuccess.value = false;
    isError.value = false;
    errorMessage.value = "";

    try {
      const res = await $api.get(
        `/calendar/widget-data?type=${type}&start_date=${start_date}&end_date=${end_date}`
      );

      calendarItems.value = res || [];
      isSuccess.value = true;
    } catch (e) {
      console.error("Fetch calendar widget error:", e);
      isError.value = true;
      errorMessage.value =
        e?.response?.data?.message ||
        e?.message ||
        "Terjadi kesalahan saat mengambil data kalender.";
    } finally {
      loading.value = false;
    }
  };

  return {
    loading,
    isSuccess,
    isError,
    errorMessage,
    calendarItems,
    getCalendarWidgetData,
  };
};
