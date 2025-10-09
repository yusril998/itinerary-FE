import { defineStore } from "pinia";

export const useAuthStore = defineStore(
  "auth",
  () => {
    const token = ref(null);
    const user = ref(null);

    const expiredAt = ref(null);

    const setAuth = ({ tokenValue, userData, ttlMs }) => {
      token.value = tokenValue;
      user.value = {
        id: userData?.id ?? null,
        email: userData?.email ?? null,
        name: userData?.name ?? null,
        avatarUrl: userData?.avatarUrl ?? null,
      };
      if (ttlMs) {
        expiredAt.value = Date.now() + ttlMs;
      }
    };

    const logout = () => {
      token.value = null;
      user.value = null;
      expiredAt.value = null;
    };

    const isAuthenticated = computed(() => !!token.value && !!user.value?.id);
    const isExpired = computed(
      () => expiredAt.value && Date.now() > expiredAt.value
    );

    return {
      token,
      user,
      expiredAt,
      setAuth,
      logout,
      isAuthenticated,
      isExpired,
    };
  },
  {
    persist: true, // auto simpan di cookie (sesuai nuxt.config.js)
  }
);
