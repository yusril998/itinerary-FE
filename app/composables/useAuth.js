import { useNuxtApp } from "nuxt/app";
import { ref, computed } from "vue";

export function useAuth() {
  const { $api } = useNuxtApp();
  // Register
  const firstname = ref("");
  const lastname = ref("");

  // login register
  const email = ref("");
  const password = ref("");

  const loading = ref(false);

  const register = async () => {
    loading.value = true;
    try {
      const res = await $api.post("/auth/register", {
        method: "POST",
      });
    } catch (error) {
      console.log(error);
    }
  };

  const login = async (email, password) => {
    loading.value = true;
    try {
      const res = await $fetch("/api/login", {
        method: "POST",
        body: { email, password },
      });

      user.value = res.user;
      token.value = res.token;
      return true;
    } catch (err) {
      console.error("Login failed:", err);
      return false;
    } finally {
      loading.value = false;
    }
  };

  const logout = () => {
    user.value = null;
    token.value = null;
  };

  const isLoggedIn = computed(() => !!user.value && !!token.value);

  return {
    loading,
    login,
    logout,
    register,
    isLoggedIn,
  };
}
