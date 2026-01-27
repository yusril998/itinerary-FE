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
              :src="
                index < activeStep
                  ? '/icons/check.svg'
                  : index === activeStep
                    ? '/icons/loading-check.svg'
                    : '/icons/uncheck.svg'
              "
              alt="Check icon"
              class="w-10 md:w-12 h-10 md:h-12 mt-[2px]"
              :class="{
                'animate-spin animate-pulse': index === activeStep,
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

const isOpen = ref(props.modelValue);
const activeStep = ref(0);
let intervalId = null;
const GENERATE_STEP = 2;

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

function startProgress() {
  activeStep.value = 0;
  clearInterval(intervalId);

  intervalId = setInterval(() => {
    if (activeStep.value < GENERATE_STEP) {
      activeStep.value++;
    }
  }, 1000);
}

watch(
  () => props.isLoadingDone,
  (done) => {
    if (done) {
      clearInterval(intervalId);
      activeStep.value = GENERATE_STEP + 1;
      setTimeout(() => {
        activeStep.value = steps.length;
      }, 800);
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
  clearInterval(intervalId);
});
</script>
