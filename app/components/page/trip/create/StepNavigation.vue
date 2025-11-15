<template>
  <div class="flex justify-between mt-8">
    <div v-if="step >= 2">
      <UiButton
        button-type="white"
        text="Previous Step"
        customClass="w-40"
        @click="$emit('previous')"
      />
    </div>
    <div v-else></div>

    <div v-if="step === 3">
      <UiButton
        :loading="isSubmitting"
        button-type="black"
        :icon="SparklesIcon"
        :icon-position="'left'"
        text="Generate Itinerary"
        customClass="w-52"
        @click="$emit('submit')"
      />
    </div>
    <div v-else>
      <UiButton
        button-type="black"
        :icon="ArrowRight02Icon"
        :icon-position="'right'"
        text="Next Step"
        customClass="w-40"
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
