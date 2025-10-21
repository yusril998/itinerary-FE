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
      max-h-[80vh]
      overflow-y-visible
      rounded-2xl
    `"
  >
    <div class="px-5 md:px-8 pb-6 sm:pb-8 font-semibold text-lg">
      <div v-for="(step, index) in steps" :key="index">
        <div class="bg-success w-[2px] h-8 ml-6 my-2" v-if="index !== 0"></div>
        <div class="flex gap-5 items-center transition-all duration-300">
          <div class="flex-none">
            <img
              :src="
                index < activeStep ? '/icons/check.svg' : '/icons/check.svg'
              "
              alt="Check icon"
              width="48"
              height="48"
              class="w-12 h-12 transition-opacity duration-300"
              :class="{
                'opacity-100': index <= activeStep,
                'opacity-50 grayscale': index >= activeStep,
              }"
            />
          </div>
          <div class="flex-grow">
            <div
              :class="{
                'text-success': index <= activeStep,
                'text-on-surface-variant': index >= activeStep,
              }"
            >
              {{ step.title }}
            </div>
            <div
              class="text-base font-light transition-opacity duration-300"
              :class="{
                'text-on-surface-variant': index >= activeStep,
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
import { ref, watch, onMounted, onBeforeUnmount } from "vue";

const props = defineProps({
  modelValue: Boolean,
});
const emit = defineEmits(["update:modelValue"]);

const isOpen = ref(props.modelValue);
const activeStep = ref(0);
let intervalId = null;

const steps = [
  {
    title: "Understanding your needs",
    subtitle: "Processing the travel requirement for the trip to Bali.",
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
  {
    title: "Your itinerary is ready to go!",
    subtitle: "",
  },
];

watch(
  () => props.modelValue,
  (val) => {
    isOpen.value = val;
    if (val) startProgress();
  }
);
watch(isOpen, (val) => emit("update:modelValue", val));

function startProgress() {
  activeStep.value = 0;

  clearInterval(intervalId);
  intervalId = setInterval(() => {
    if (activeStep.value < steps.length) {
      activeStep.value++;
    } else {
      clearInterval(intervalId);
      setTimeout(() => {
        isOpen.value = false;
      }, 2000);
    }
  }, 2000);
}

onBeforeUnmount(() => {
  clearInterval(intervalId);
});
</script>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.5s;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
