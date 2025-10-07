// middleware/auth.global.js
export default defineNuxtRouteMiddleware((to, from) => {
  const token = useCookie("access_token");
  const isAuthenticated = !!token.value;

  // Simpan rute terakhir yang butuh login
  if (to.meta.requiresAuth) {
    const lastRoute = useCookie("last_protected_route");
    lastRoute.value = to.fullPath;
  }

  // Belum login, tapi butuh login
  if (to.meta.requiresAuth && !isAuthenticated) {
    return navigateTo("/auth");
  }

  // Sudah login, tapi buka /auth manual
  if (isAuthenticated && to.path.startsWith("/auth")) {
    const lastRoute = useCookie("last_protected_route");

    // Kalau ada rute terakhir, arahkan ke sana
    // if (lastRoute.value) {
    //   return navigateTo(lastRoute.value);
    // }

    // Kalau tidak ada, fallback
    // if (process.client) {
    //   window.history.length > 1 ? window.history.back() : navigateTo("/");
    // } else {
    return navigateTo("/");
    // }
  }
});
