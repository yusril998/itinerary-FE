import { watch } from "vue";
import { useUserStore } from "@/stores/user";

export const useAuthInit = () => {
  const { $api } = useNuxtApp();
  const userStore = useUserStore();
  const accessToken = useCookie("access_token");

  watch(
    () => accessToken.value,
    async (token) => {
      if (!token) return;

      try {
        const res = await $api.get("/auth/me");
        userStore.setUser(res.data);
      } catch {
        userStore.clear();
      }
    },
    { immediate: false }
  );
};
