import { defineStore } from "pinia";

export const useAuthStore = defineStore(
  "auth",
  () => {
    const token = ref(null); // menyimpan token (firebase ID token / token app kamu)
    const user = ref(null); // menyimpan data user { id, email, name, avatarUrl }

    const expiredAt = ref(null); // opsional: untuk cek masa berlaku token

    // set session (token + user + ttl opsional)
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

    // hapus session
    const logout = () => {
      token.value = null;
      user.value = null;
      expiredAt.value = null;
    };

    // getters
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
