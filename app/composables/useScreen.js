export function useScreen() {
  const width = ref(process.client ? window.innerWidth : 1024);

  if (process.client) {
    window.addEventListener("resize", () => {
      width.value = window.innerWidth;
    });
  }

  const isMobile = computed(() => width.value < 768);
  const isDesktop = computed(() => width.value >= 768);

  return { isMobile, isDesktop };
}
