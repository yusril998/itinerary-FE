export default defineNuxtRouteMiddleware((to, from) => {
  const token = useCookie("access_token");
  const isAuthenticated = !!token.value;

  if (to.meta.requiresAuth) {
    const lastRoute = useCookie("last_protected_route");
    lastRoute.value = to.fullPath;
  }

  if (to.meta.requiresAuth && !isAuthenticated) {
    return navigateTo("/auth");
  }

  // if (isAuthenticated && to.path.startsWith("/auth")) {
  //   const lastRoute = useCookie("last_protected_route");

  //   return navigateTo("/");
  // }
});
