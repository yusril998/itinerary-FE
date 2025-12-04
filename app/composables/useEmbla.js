import EmblaCarousel from "embla-carousel";
import { ref, onMounted, onBeforeUnmount } from "vue";

export const useEmbla = (options = {}) => {
  const viewportRef = ref(null);
  let embla = null;

  onMounted(() => {
    if (viewportRef.value) {
      embla = EmblaCarousel(viewportRef.value, options);
    }
  });

  onBeforeUnmount(() => {
    embla?.destroy();
  });

  return {
    viewportRef,
    embla: () => embla,
  };
};
