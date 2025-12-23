<script setup>
import { ref, onMounted, onBeforeUnmount, watch, nextTick } from "vue";

const props = defineProps({
  modelValue: { type: Number, required: true },
  tabs: { type: Array, required: true },
  isMobileFull: { type: Boolean, default: false },
});
const emit = defineEmits(["update:modelValue"]);

const setActive = (i) => emit("update:modelValue", i);

const scroller = ref(null);
const showLeft = ref(false);
const showRight = ref(false);

const updateShadows = () => {
  const el = scroller.value;
  if (!el) return;
  showLeft.value = el.scrollLeft > 0;
  showRight.value = el.scrollLeft + el.clientWidth < el.scrollWidth - 1;
};

const scrollToActive = () => {
  const el = scroller.value;
  if (!el) return;
  const btn = el.querySelector(`[data-tab-index="${props.modelValue}"]`);
  if (!btn) return;
  const btnLeft = btn.offsetLeft;
  const btnRight = btnLeft + btn.offsetWidth;
  const viewLeft = el.scrollLeft;
  const viewRight = viewLeft + el.clientWidth;

  if (btnLeft < viewLeft) {
    el.scrollTo({ left: btnLeft - 16, behavior: "smooth" });
  } else if (btnRight > viewRight) {
    el.scrollTo({ left: btnRight - el.clientWidth + 16, behavior: "smooth" });
  }
};

onMounted(() => {
  const el = scroller.value;
  if (!el) return;

  const onWheel = (e) => {
    const horizontal = Math.abs(e.deltaX) > Math.abs(e.deltaY);
    if (!horizontal) {
      el.scrollLeft += e.deltaY;
      e.preventDefault();
    }
  };

  el.addEventListener("scroll", updateShadows, { passive: true });
  el.addEventListener("wheel", onWheel, { passive: false });
  window.addEventListener("resize", updateShadows);

  nextTick(() => {
    updateShadows();
    scrollToActive();
  });

  onBeforeUnmount(() => {
    el.removeEventListener("scroll", updateShadows);
    el.removeEventListener("wheel", onWheel);
    window.removeEventListener("resize", updateShadows);
  });
});

watch(
  () => props.modelValue,
  async () => {
    await nextTick();
    scrollToActive();
  }
);
</script>

<template>
  <div class="relative">
    <div
      v-show="showLeft"
      class="pointer-events-none absolute left-0 top-0 h-full w-6 bg-gradient-to-r from-white to-transparent"
    />
    <div
      v-show="showRight"
      class="pointer-events-none absolute right-0 top-0 h-full w-6 bg-gradient-to-l from-white to-transparent"
    />

    <div
      ref="scroller"
      class="w-auto inline-flex max-w-full overflow-x-auto scrollbar-none border-b border-gray-200"
      :class="isMobileFull && 'w-full md:w-auto'"
      style="-webkit-overflow-scrolling: touch"
    >
      <div
        class="inline-flex gap-4 md:gap-8 whitespace-nowrap px-2"
        :class="isMobileFull && 'w-full md:w-auto'"
      >
        <button
          v-for="(tab, index) in props.tabs"
          :key="index"
          :data-tab-index="index"
          @click="setActive(index)"
          class="relative inline-flex items-center gap-2 text-gray-600 pb-1 transition-colors shrink-0 rounded-full px-2 flex-1 justify-center"
          :class="{
            'font-medium text-black border-primary': props.modelValue === index,
            'hover:text-black border-outline': props.modelValue !== index,
            'justify-center': props.isMobileFull === true,
          }"
        >
          <component v-if="tab.icon" :is="tab.icon" class="w-4 h-4" />
          <span class="cursor-pointer p-2 text-sm">{{ tab.label }}</span>

          <span
            v-if="props.modelValue === index"
            class="absolute left-0 -bottom-[2px] w-full h-1 bg-primary"
          />
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.scrollbar-none::-webkit-scrollbar {
  display: none;
}
.scrollbar-none {
  -ms-overflow-style: none;
  scrollbar-width: none;
}
</style>
