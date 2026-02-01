export default defineNuxtPlugin(() => {
  const api = $fetch.create({
    baseURL: import.meta.env.VITE_API_URL,
    headers: { "Content-Type": "application/json" },
    timeout: 60_000, // Increased timeout for AI generation

    onRequest({ options }) {
      // No Auth headers needed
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

    onResponseError({ request, response }) {
       console.error("API Error:", response);
    },
  });

  api.get = (url, opts = {}) => api(url, { ...opts, method: "GET" });
  api.post = (url, body, opts = {}) =>
    api(url, { ...opts, method: "POST", body });
  api.put = (url, body, opts = {}) =>
    api(url, { ...opts, method: "PUT", body });
  api.delete = (url, opts = {}) => api(url, { ...opts, method: "DELETE" });

  return { provide: { api } };
});
