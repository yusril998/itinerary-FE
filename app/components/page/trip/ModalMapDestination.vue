<template>
  <div
    v-if="isVisible"
    class="fixed inset-0 z-50 flex justify-start pointer-events-none"
  >
    <!-- Backdrop -->
    <!-- <div
      class="absolute inset-0 bg-black/20 pointer-events-auto"
      @click="handleClose"
    ></div> -->

    <!-- Drawer -->
    <div
      class="relative bg-white w-[400px] max-w-[90%] h-full p-4 shadow-xl flex flex-col transform transition-transform duration-300 ease-in-out mt-[86px] pointer-events-auto ml-[var(--sidebar-width)] transition-[margin] duration-300 no-scrollbar overflow-y-auto"
      :class="drawerClass"
    >
      <button
        class="fixed top-2 z-80 right-2 w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center cursor-pointer"
        @click="handleClose"
      >
        ✕
      </button>

      <div class="p-4 border border-outline rounded-[18px]">
        <h2 class="text-base font-semibold mb-4 flex gap-3">
          <UiIcon :icon="Route03FreeIcons" size="22" class="text-primary" />
          <span>Start & Destination</span>
        </h2>
        <div class="flex gap-3 border-b border-outline pb-4">
          <div>
            <div
              class="w-4 h-4 rounded-full border-2 border-primary mt-3 ml-[3px]"
            ></div>
            <div
              class="border-r-2 border-primary border-dashed h-7 w-3 my-2"
            ></div>
            <UiIcon :icon="Location01Icon" size="22" class="text-primary" />
          </div>
          <div class="w-full">
            <div
              class="border border-outline rounded-lg p-3 text-sm w-full mb-4"
            >
              {{ data.from.title }}
            </div>
            <div class="border border-outline rounded-lg p-3 text-sm w-full">
              {{ data.to.title }}
            </div>
          </div>
        </div>

        <div
          class="border border-outline flex rounded-xl bg-gray-50 divide-x divide-gray-200 text-sm mt-4"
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
          <div class="mt-4 space-y-2">
            <p class="capitalize text-xl font-semibold flex gap-3 items-center">
              <UiIcon
                :icon="
                  selectedMode === 'car'
                    ? Car01Icon
                    : selectedMode === 'motor'
                    ? Motorbike01FreeIcons
                    : RunningShoesIcon
                "
                class="text-primary"
                size="20"
              />By {{ selectedMode }}
            </p>
            <p class="flex justify-between text-sm">
              <span>Estimated time :</span>
              <span class="font-semibold"
                >{{
                  Math.ceil(dataByMode[selectedMode].totalTime / 60)
                }}
                mins</span
              >
            </p>
            <p class="flex justify-between text-sm">
              Distance :
              <span class="font-semibold"
                >{{
                  (dataByMode[selectedMode].totalDistance / 1000).toFixed(2)
                }}
                km</span
              >
            </p>
            <p class="flex justify-between text-sm">
              Estimated Cost :
              <span class="font-semibold">{{
                formatNumber(dataByMode[selectedMode].price)
              }}</span>
            </p>
          </div>
        </div>
      </div>

      <div v-if="dataByMode[selectedMode]" class="mt-5">
        <div class="text-lg font-semibold">Route Overview</div>
        <div>
          <div class="mt-4 pr-2">
            <ol class="list-decimal list-inside space-y-3 text-sm">
              <li
                v-for="(step, idx) in dataByMode[selectedMode].steps"
                :key="idx"
                class="flex gap-3"
              >
                <UiIcon
                  :icon="
                    getStepIcon(step) === 'left'
                      ? ArrowMoveUpLeftFreeIcons
                      : getStepIcon(step) === 'right'
                      ? ArrowMoveUpRightFreeIcons
                      : getStepIcon(step) === 'u-turn'
                      ? RefreshFreeIcons
                      : getStepIcon(step) === 'destination'
                      ? Location01Icon
                      : ArrowUp02Icon
                  "
                  size="18"
                  class="text-primary mt-1"
                />
                <div class="border-b border-gray-100 flex-grow pb-3">
                  {{ step }}
                </div>
              </li>
            </ol>
          </div>
        </div>
      </div>

      <div class="mt-5 mb-24">
        <button
          class="w-full flex items-center justify-center gap-3 border border-neutral-on-surface rounded-full py-3 font-semibold transition text-sm cursor-pointer"
          @click="openInGoogleMaps"
        >
          <NuxtImg
            :src="'/icons/google-maps.svg'"
            alt="Google Maps icon"
            width="20"
            height="20"
            loading="lazy"
          />
          Open in Google Maps
        </button>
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
  Route03FreeIcons,
  Location01Icon,
  ArrowMoveUpLeftFreeIcons,
  ArrowMoveUpRightFreeIcons,
  RefreshFreeIcons,
  ArrowUp02Icon,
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
  if (isClosing.value) return "-translate-x-full";
  if (isOpening.value) return "translate-x-0";
  return "-translate-x-full";
});

const getStepIcon = (step) => {
  const text = step.toLowerCase();

  if (text.includes("u-turn")) return "u-turn";
  if (text.includes("arrived") || text.includes("destination"))
    return "destination";
  if (
    text.includes("keep left") ||
    text.includes("turn left") ||
    text.includes("slight left")
  )
    return "left";
  if (
    text.includes("keep right") ||
    text.includes("turn right") ||
    text.includes("slight right")
  )
    return "right";
  if (
    text.includes("straight") ||
    text.includes("continue") ||
    text.includes("head") ||
    text.includes("proceed")
  )
    return "straight";

  return "straight";
};

const openInGoogleMaps = () => {
  if (!props.data?.from || !props.data?.to) return;

  const origin = `${props.data.from.lat},${props.data.from.lon}`;
  const destination = `${props.data.to.lat},${props.data.to.lon}`;

  const mode =
    selectedMode.value === "motor"
      ? "motorcycle"
      : selectedMode.value === "walk"
      ? "walking"
      : "driving";

  const url = `https://www.google.com/maps/dir/?api=1&origin=${origin}&destination=${destination}&travelmode=${mode}`;

  window.open(url, "_blank", "noopener");
};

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

<style scoped>
.no-scrollbar {
  scrollbar-width: none;
  -ms-overflow-style: none;
}

.no-scrollbar::-webkit-scrollbar {
  display: none;
}
</style>
