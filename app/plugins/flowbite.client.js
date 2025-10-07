import { initFlowbite } from "flowbite";

export default defineNuxtPlugin((nuxtApp) => {
  if (process.client) initFlowbite();
  nuxtApp.hook("page:finish", () => {
    initFlowbite();
  });
});
