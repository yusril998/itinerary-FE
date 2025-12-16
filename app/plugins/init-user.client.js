export default defineNuxtPlugin(async () => {
  const { $api } = useNuxtApp();
  const userStore = useUserStore();
  const accessToken = useCookie("access_token");

  if (!accessToken.value) return;
  if (userStore.user) return;

  try {
    const res = await $api.get("/auth/me");
    userStore.setUser(res.data);
  } catch (e) {
    userStore.clear();
  }
});
