<template>
  <div
    v-if="isVisible"
    class="fixed inset-0 z-50 flex justify-end pointer-events-none"
  >
    <!-- Backdrop -->
    <!-- <div
      class="absolute inset-0 bg-black/20 pointer-events-auto"
      @click="handleClose"
    ></div> -->

    <!-- Drawer -->
    <div
      class="relative bg-white w-96 max-w-[90%] h-full p-6 shadow-xl flex flex-col transform transition-transform duration-300 ease-in-out mt-[86px] pointer-events-auto"
      :class="drawerClass"
    >
      <button
        class="absolute top-2 -left-10 w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center cursor-pointer"
        @click="handleClose"
      >
        ✕
      </button>
      <h2 class="text-base font-semibold mb-4">
        Destination from {{ data.from.title }} to {{ data.to.title }}
      </h2>

      <div
        class="border border-outline flex rounded-xl bg-gray-50 divide-x divide-gray-200 text-sm"
      >
        <div
          v-for="(mode, index) in modes"
          :key="mode"
          class="p-2 flex-1 text-center cursor-pointer capitalize flex items-center justify-center gap-2"
          :class="[
            selectedMode === mode &&
              'bg-primary-surface border border-primary ',
            index === 0 && 'rounded-l-xl',
            index === 2 && 'rounded-r-xl',
          ]"
          @click="activeTab = index"
        >
          <UiIcon
            :icon="
              mode === 'car'
                ? Car01Icon
                : mode === 'motor'
                ? Motorbike01FreeIcons
                : RunningShoesIcon
            "
            size="20"
          />
          {{ mode }}
        </div>
      </div>

      <div v-if="dataByMode[selectedMode]">
        <div class="border border-outline rounded-xl mt-4 p-4 space-y-2">
          <p class="capitalize text-xl">
            <strong>By {{ selectedMode }}</strong>
          </p>
          <p>
            Estimated time:
            <strong
              >{{
                Math.ceil(dataByMode[selectedMode].totalTime / 60)
              }}
              mins</strong
            >
          </p>
          <p>
            Distance:
            <strong
              >{{
                (dataByMode[selectedMode].totalDistance / 1000).toFixed(2)
              }}
              km</strong
            >
          </p>
          <p>
            Estimated Cost:
            <strong>{{ formatNumber(dataByMode[selectedMode].price) }}</strong>
          </p>
        </div>

        <div>
          <div class="mt-4 max-h-64 overflow-y-auto pr-2">
            <ol class="list-decimal list-inside space-y-1 text-sm">
              <li
                v-for="(step, idx) in dataByMode[selectedMode].steps"
                :key="idx"
              >
                {{ step }}
              </li>
            </ol>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, watch, nextTick, computed } from "vue";
import { formatNumber } from "@/utils/format";
import {
  Car01Icon,
  Motorbike01FreeIcons,
  RunningShoesIcon,
} from "@hugeicons/core-free-icons";

const emit = defineEmits(["close"]);

const props = defineProps({
  visible: Boolean,
  data: Object,
});

const isVisible = ref(false);
const isClosing = ref(false);
const isOpening = ref(false);
const activeTab = ref(0);
const modes = ref([]);
const dataByMode = ref({});
const tabs = computed(() =>
  modes.value.map((m) => ({
    label: m,
  }))
);
const selectedMode = computed(() => modes.value[activeTab.value]);

const drawerClass = computed(() => {
  if (isClosing.value) return "translate-x-full";
  if (isOpening.value) return "translate-x-0";
  return "translate-x-full";
});

watch(
  () => props.visible,
  async (val) => {
    if (val) {
      isVisible.value = true;
      isClosing.value = false;
      isOpening.value = false;

      await nextTick();
      requestAnimationFrame(() => {
        isOpening.value = true;
      });
    } else if (isVisible.value) {
      isClosing.value = true;
      isOpening.value = false;

      setTimeout(() => {
        isVisible.value = false;
        isClosing.value = false;
      }, 300);
    }
  },
  { immediate: true }
);

watch(
  () => props.data,
  (val) => {
    modes.value = val?.modes || [];
    activeTab.value = 0;
    dataByMode.value = val?.dataByMode || {};
  },
  { immediate: true, deep: true }
);

watch(
  () => props.data,
  (val) => {
    modes.value = val?.modes || [];
    selectedMode.value = modes.value[0];
    dataByMode.value = val?.dataByMode || {};
  },
  { immediate: true, deep: true }
);

const handleClose = () => {
  isClosing.value = true;
  isOpening.value = false;
  setTimeout(() => emit("close"), 300);
};
</script>
