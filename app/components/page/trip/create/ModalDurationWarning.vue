<template>
  <UiModal
    :model-value="modelValue"
    title="Trip Duration"
    :is-header="true"
    :is-footer="false"
    :close-on-outside-click="false"
    width-class="w-[min(100vw-32px,400px)]"
    @update:model-value="$emit('update:modelValue', $event)"
  >
    <div class="p-6 text-center space-y-4 relative">
      <div
        class="w-[100px] h-[100px] rounded-full bg-surface-tint mx-auto flex items-center justify-center"
      >
        <NuxtImg
          src="/icons/limit-duration.svg"
          alt="Limit duration"
          width="60"
          height="60"
          loading="lazy"
        />
      </div>
      <p class="text-xl md:text-2xl font-semibold mb-3">
        Trips work best within 7 day
      </p>

      <p class="text-on-surface-variant text-sm md:text-base">
        For better recommendations and smoother planning, we suggest creating
        trips only 7 days.
      </p>

      <div class="flex justify-center gap-3 mt-6">
        <UiButton
          button-type="primary"
          text="Edit Form"
          customClass="w-full"
          @click="$emit('confirm')"
        />
      </div>
    </div>
  </UiModal>
</template>

<script setup>
defineProps({
  modelValue: Boolean,
});

defineEmits(["update:modelValue", "confirm"]);
</script>
