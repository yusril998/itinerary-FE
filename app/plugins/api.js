// plugins/api.js
export default defineNuxtPlugin(() => {
  const auth = useAuthStore?.();

  const api = $fetch.create({
    baseURL: import.meta.env.VITE_API_URL,
    headers: { "Content-Type": "application/json" },
    timeout: 15_000,

    onRequest({ options }) {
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
        try {
          (auth || useAuthStore?.())?.logout?.();
        } catch (_) {}
      }
      throw createError({
        statusCode: response?.status || 500,
        statusMessage: response?._data?.message || "Request error",
      });
    },
  });

  // langsung kasih method di instance api
  api.get = (url, opts = {}) => api(url, { ...opts, method: "GET" });
  api.post = (url, body, opts = {}) =>
    api(url, { ...opts, method: "POST", body });
  api.put = (url, body, opts = {}) =>
    api(url, { ...opts, method: "PUT", body });
  api.delete = (url, opts = {}) => api(url, { ...opts, method: "DELETE" });

  return {
    provide: { api },
  };
});
