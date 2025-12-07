import EmblaCarousel from "embla-carousel";
import { ref, onMounted, onBeforeUnmount } from "vue";

export const useEmbla = (options = {}) => {
  const viewportRef = ref(null);
  const instance = ref(null);

  onMounted(() => {
    if (viewportRef.value) {
      instance.value = EmblaCarousel(viewportRef.value, options);
    }
  });

  onBeforeUnmount(() => {
    instance.value?.destroy();
  });

  return {
    viewportRef,
    embla: () => instance.value,
  };
};
