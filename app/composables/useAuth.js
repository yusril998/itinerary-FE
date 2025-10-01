// composables/useAuth.js
import { useSession } from "~/composables/useSession";

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const validateLogin = ({ email, password }) => {
  const errors = {};
  if (!email || !emailRegex.test(email)) errors.email = "Email tidak valid";
  if (!password || password.length < 6)
    errors.password = "Password minimal 6 karakter";
  return errors;
};

const validateRegister = ({ name, email, password }) => {
  const errors = {};
  if (!name || name.trim().length < 2) errors.name = "Nama minimal 2 karakter";
  if (!email || !emailRegex.test(email)) errors.email = "Email tidak valid";
  if (!password || password.length < 6)
    errors.password = "Password minimal 6 karakter";
  return errors;
};

export const useAuth = () => {
  const { $api$ } = useNuxtApp();
  const { saveSession } = useSession();

  const loading = reactive({
    login: false,
    register: false,
  });
  const error = ref(null);
  const fieldErrors = ref({}); // { email: '...', password: '...', name: '...' }
  const resetErrors = () => {
    error.value = null;
    fieldErrors.value = {};
  };

  const loginWithPassword = async ({ email, password }) => {
    resetErrors();
    // validasi
    const v = validateLogin({ email, password });
    if (Object.keys(v).length) {
      fieldErrors.value = v;
      throw new Error("Validasi gagal");
    }

    loading.login = true;
    try {
      const res = await $api$.post({
        url: "/auth/login",
        body: { email, password },
      });
      const { token, user, ttlMs } = res || {};
      saveSession({ tokenValue: token, userData: user, ttlMs });
      return res;
    } catch (e) {
      error.value = e?.statusMessage || e?.message || "Login gagal";
      throw e;
    } finally {
      loading.login = false;
    }
  };

  const registerWithPassword = async ({ name, email, password }) => {
    resetErrors();
    const v = validateRegister({ name, email, password });
    if (Object.keys(v).length) {
      fieldErrors.value = v;
      throw new Error("Validasi gagal");
    }

    loading.register = true;
    try {
      const res = await $api$.post({
        url: "/auth/register",
        body: { name, email, password },
      });
      const { token, user, ttlMs } = res || {};
      saveSession({ tokenValue: token, userData: user, ttlMs });
      return res;
    } catch (e) {
      error.value = e?.statusMessage || e?.message || "Registrasi gagal";
      throw e;
    } finally {
      loading.register = false;
    }
  };

  return {
    // state
    loading,
    error,
    fieldErrors,
    resetErrors,
    // actions
    loginWithPassword,
    registerWithPassword,
  };
};
