<script setup>
import { ref, onMounted, onBeforeUnmount, watch, nextTick } from "vue";

const props = defineProps({
  modelValue: { type: Number, required: true },
  tabs: { type: Array, required: true }, // [{ label, icon? }]
});
const emit = defineEmits(["update:modelValue"]);

const setActive = (i) => emit("update:modelValue", i);

// refs & state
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

  // translate scroll wheel vertikal -> horizontal
  const onWheel = (e) => {
    // kalau user memang geser horizontal, hormati itu
    const horizontal = Math.abs(e.deltaX) > Math.abs(e.deltaY);
    if (!horizontal) {
      el.scrollLeft += e.deltaY;
      e.preventDefault();
    }
  };

  el.addEventListener("scroll", updateShadows, { passive: true });
  el.addEventListener("wheel", onWheel, { passive: false });
  window.addEventListener("resize", updateShadows);

  // init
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
    <!-- gradient kiri/kanan muncul hanya saat bisa scroll -->
    <div
      v-show="showLeft"
      class="pointer-events-none absolute left-0 top-0 h-full w-6 bg-gradient-to-r from-white to-transparent"
    />
    <div
      v-show="showRight"
      class="pointer-events-none absolute right-0 top-0 h-full w-6 bg-gradient-to-l from-white to-transparent"
    />

    <!-- SCROLLER -->
    <div ref="scroller" class="overflow-x-auto scrollbar-none -mx-2 px-2">
      <div class="inline-flex gap-8 whitespace-nowrap">
        <button
          v-for="(tab, index) in props.tabs"
          :key="index"
          :data-tab-index="index"
          @click="setActive(index)"
          class="relative inline-flex items-center gap-2 text-gray-600 pb-1 transition-colors shrink-0"
          :class="{
            'font-medium text-black': props.modelValue === index,
            'hover:text-black': props.modelValue !== index,
          }"
        >
          <component v-if="tab.icon" :is="tab.icon" class="w-4 h-4" />
          <span>{{ tab.label }}</span>

          <span
            v-if="props.modelValue === index"
            class="absolute left-0 -bottom-[2px] w-full h-[4px] bg-primary rounded"
          />
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
/* sembunyikan scrollbar (cross-browser) */
.scrollbar-none::-webkit-scrollbar {
  display: none;
}
.scrollbar-none {
  -ms-overflow-style: none;
  scrollbar-width: none;
}
</style>
