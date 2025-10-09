// plugins/api.js
export default defineNuxtPlugin(() => {
  const api = $fetch.create({
    baseURL: import.meta.env.VITE_API_URL,
    headers: { "Content-Type": "application/json" },
    timeout: 15_000,

    onRequest({ options }) {
      try {
        // Ambil token dari cookie
        const accessToken = useCookie("access_token").value;

        if (accessToken) {
          options.headers = {
            ...options.headers,
            Authorization: `Bearer ${accessToken}`,
          };
        }
      } catch (err) {
        console.warn("Error reading access token:", err);
      }
    },

    onResponse({ response }) {
      if (
        response?._data &&
        typeof response._data === "object" &&
        "data" in response._data
      ) {
        response._data = response._data.data;
      }
    },

    onResponseError({ response }) {
      if (response?.status === 401) {
        // Hapus token & redirect ke /auth
        const token = useCookie("access_token");
        token.value = null;

        // Optional: kalau kamu punya logout logic
        try {
          const authStore = useAuthStore?.();
          authStore?.logout?.();
        } catch (_) {}

        if (process.client) {
          navigateTo("/auth");
        }
      }

      // throw createError({
      //   statusCode: response?.status || 500,
      //   statusMessage: response?._data?.message || "Request error",
      // });
    },
  });

  // Shortcut methods
  api.get = (url, opts = {}) => api(url, { ...opts, method: "GET" });
  api.post = (url, body, opts = {}) =>
    api(url, { ...opts, method: "POST", body });
  api.put = (url, body, opts = {}) =>
    api(url, { ...opts, method: "PUT", body });
  api.delete = (url, opts = {}) => api(url, { ...opts, method: "DELETE" });

  return { provide: { api } };
});
