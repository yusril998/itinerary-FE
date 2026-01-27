<template>
  <UiModal
    v-model="isOpen"
    :is-header="true"
    :is-footer="false"
    title="Generate Itinerary"
    :close-on-outside-click="false"
    :show-close-button="false"
    :width-class="`
      w-[min(100vw-32px,700px)]
      md:w-[720px]
      lg:w-[840px]
      max-h-[90vh]
      overflow-y-visible
      rounded-2xl
    `"
  >
    <div class="px-5 md:px-8 pb-6 sm:pb-8 font-semibold text-lg">
      <div v-for="(step, index) in steps" :key="index">
        <div
          class="flex gap-3 md:gap-5 items-start transition-all duration-300"
        >
          <div class="flex-none">
            <NuxtImg
              :src="getStepIcon(index)"
              alt="Check icon"
              class="w-10 md:w-12 h-10 md:h-12 mt-[2px]"
              :class="{
                'animate-spin animate-pulse': index === activeStep && index !== steps.length,
              }"
              width="48"
              height="48"
              loading="lazy"
            />
            <div
              class="bg-success w-[2px] h-6 md:h-8 ml-5 md:ml-6 my-2"
              v-if="index !== steps.length - 1"
            ></div>
          </div>
          <div class="flex-grow">
            <div
              class="text-base md:text-lg"
              :class="{
                'text-success': index <= activeStep,
                'text-on-surface-variant': index >= activeStep,
              }"
            >
              {{ step.title }}
            </div>
            <div
              class="text-sm md:text-base font-light transition-opacity duration-300"
              :class="{
                'text-on-surface-variant opacity-80': index >= activeStep,
                'text-success/80': index < activeStep,
              }"
            >
              {{ step.subtitle }}
            </div>
          </div>
        </div>
      </div>

      <transition name="fade">
        <div
          v-if="activeStep === steps.length"
          class="text-success mt-8 text-center"
        >
          Thanks for waiting! Your itinerary is ready, feel free to start
          editing now!
        </div>
      </transition>
    </div>
  </UiModal>
</template>

<script setup>
import { ref, watch, onBeforeUnmount } from "vue";

const props = defineProps({
  modelValue: Boolean,
  isLoadingDone: Boolean,
});
const emit = defineEmits(["update:modelValue"]);

// Constants for maintainability
const STEP_INTERVAL_MS = 1000;
const COMPLETION_DELAY_MS = 800;
const WAIT_AT_STEP_INDEX = 2; // Waits at "Crafting your journey..."

const isOpen = ref(props.modelValue);
const activeStep = ref(0);
let intervalId = null;

const steps = [
  {
    title: "Understanding your needs",
    subtitle: "Processing the travel requirement for your trip...",
  },
  {
    title: "Scouting out the perfect attraction for you.",
    subtitle: "Retrieving AI-recommended content.",
  },
  {
    title: "Crafting your journey...",
    subtitle: "Calculating suitable hotel location.",
  },
  {
    title: "Optimizing your travel details...",
    subtitle: "Calculating the route distance.",
  },
  { title: "Your itinerary is ready to go!", subtitle: "" },
];

/**
 * Helper to determine step icon state
 */
const getStepIcon = (index) => {
  if (index < activeStep.value) return "/icons/check.svg";
  if (index === activeStep.value) return "/icons/loading-check.svg";
  return "/icons/uncheck.svg";
};

function startProgress() {
  activeStep.value = 0;
  if (intervalId) clearInterval(intervalId);

  intervalId = setInterval(() => {
    // Stop at the "heavy lifting" step until API responds
    if (activeStep.value < WAIT_AT_STEP_INDEX) {
      activeStep.value++;
    }
  }, STEP_INTERVAL_MS);
}

watch(
  () => props.isLoadingDone,
  (done) => {
    if (done) {
      if (intervalId) clearInterval(intervalId);
      // Fast forward logic
      activeStep.value = WAIT_AT_STEP_INDEX + 1;
      setTimeout(() => {
        activeStep.value = steps.length;
      }, COMPLETION_DELAY_MS);
    }
  },
);

watch(
  () => props.modelValue,
  (val) => {
    isOpen.value = val;
    if (val) startProgress();
  },
);
watch(isOpen, (val) => emit("update:modelValue", val));

onBeforeUnmount(() => {
  if (intervalId) clearInterval(intervalId);
});
</script>
