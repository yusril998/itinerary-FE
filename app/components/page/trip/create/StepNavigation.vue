<template>
  <div class="h-20 inline md:hidden"></div>
  <div
    class="flex justify-end mt-8 absolute md:relative bottom-0 left-0 right-0 shadow-mobile p-5 pt-3 md:p-0 gap-4 bg-white"
  >
    <div v-if="step >= 2" class="flex-1">
      <UiButton
        button-type="white"
        text="Previous Step"
        customClass="w-full md:w-40"
        @click="$emit('previous')"
      />
    </div>
    <!-- <div v-else class="flex-1"></div> -->

    <div v-if="step === 3" class="w-full flex-1 md:w-auto flex justify-end">
      <UiButton
        :loading="isSubmitting"
        button-type="black"
        :icon="SparklesIcon"
        :icon-position="'left'"
        text="Generate"
        customClass="w-full md:w-52"
        @click="$emit('submit')"
      />
    </div>
    <div v-else class="w-full flex-1 md:w-auto flex justify-end">
      <UiButton
        button-type="black"
        :icon="ArrowRight02Icon"
        :icon-position="'right'"
        text="Next Step"
        customClass="w-full md:w-40"
        @click="$emit('next')"
      />
    </div>
  </div>
</template>

<script setup>
import { ArrowRight02Icon, SparklesIcon } from "@hugeicons/core-free-icons";

defineProps({
  step: {
    type: Number,
    required: true,
  },
  isSubmitting: {
    type: Boolean,
    default: false,
  },
});

defineEmits(["next", "previous", "submit"]);
</script>
