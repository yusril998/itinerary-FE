// plugins/api.js
export default defineNuxtPlugin(() => {
  const auth = useAuthStore?.(); // ada saat client; saat awal SSR bisa belum ada

  // Base URL: pakai proxy '/api' jika kamu aktifkan proxy Nitro. Jika tidak, pakai config.public.apiBase

  const api = $fetch.create({
    baseURL: import.meta.env.VITE_API_URL,
    headers: { "Content-Type": "application/json" },
    timeout: 15_000,

    onRequest({ options }) {
      // Inject token (jika ada)
      try {
        const store = auth || useAuthStore?.();
        if (store?.token) {
          options.headers = {
            ...options.headers,
            Authorization: `Bearer ${store.token}`,
          };
        }
      } catch (_) {}
    },

    onResponse({ response }) {
      // Normalisasi kecil (opsional): ambil payload.data jika backend membungkus response
      if (
        response?._data &&
        typeof response._data === "object" &&
        "data" in response._data
      ) {
        response._data = response._data.data;
      }
    },

    onResponseError({ response }) {
      // Handler error terpusat
      if (response?.status === 401) {
        try {
          (auth || useAuthStore?.())?.logout?.();
        } catch (_) {}
        // optional: navigateTo('/login')
      }
      // Lempar error agar bisa ditangkap caller
      throw createError({
        statusCode: response?.status || 500,
        statusMessage: response?._data?.message || "Request error",
      });
    },
  });

  // Helper ringan biar enak dipakai
  const helper = {
    get: (url, opts = {}) => api(url, { ...opts, method: "GET" }),
    post: (url, body, opts = {}) => api(url, { ...opts, method: "POST", body }),
    put: (url, body, opts = {}) => api(url, { ...opts, method: "PUT", body }),
    del: (url, opts = {}) => api(url, { ...opts, method: "DELETE" }),
  };

  return {
    provide: {
      api, // low-level $fetch instance (punya interceptors)
      api$: helper, // helper methods
    },
  };
});
