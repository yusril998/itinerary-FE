import AOS from "aos";
import "aos/dist/aos.css";

export default defineNuxtPlugin(() => {
  // eslint-disable-next-line nuxt/prefer-import-meta
  if (process.client) {
    AOS.init({
      duration: 800, // durasi animasi
      once: true, // animasi hanya sekali
    });

    // refresh saat route berubah
    window.addEventListener("resize", () => {
      AOS.refresh();
    });
  }
});
