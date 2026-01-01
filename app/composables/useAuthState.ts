import { useUserStore } from "@/stores/user";

export const useAuthState = () => {
  const userStore = useUserStore();

  const isLoggedIn = computed(() => {
    if (process.server) return false;
    return !!userStore.user;
  });

  return { isLoggedIn };
};
