<template>
  <UiModal
    v-model="model"
    :is-header="false"
    :is-footer="false"
    :close-on-outside-click="false"
    :width-class="'w-[min(90vw,400px)] rounded-[24px]'"
  >
    <div class="p-6 text-center space-y-4 relative">
      <button
        class="text-[16px] p-2 rounded-full leading-none bg-surface-tint text-on-surface hover:text-primary cursor-pointer absolute right-5 top-5"
        @click="cancel"
        aria-label="Close dialog"
      >
        ✕
      </button>

      <div
        class="w-[100px] h-[100px] rounded-full bg-surface-tint mx-auto flex items-center justify-center"
      >
        <NuxtImg
          src="/icons/warning.svg"
          alt="Warning"
          width="48"
          height="48"
        />
      </div>

      <p class="text-2xl font-semibold mb-3">Are You Sure?</p>

      <p class="text-on-surface-variant text-base">
        If you delete this destination then your itinerary will change.
      </p>

      <div class="flex justify-center gap-3 mt-6">
        <UiButton
          button-type="white"
          text="No, thanks"
          customClass="w-1/2 border border-primary text-primary"
          @click="cancel"
        />
        <UiButton
          button-type="primary"
          text="Yes"
          customClass="w-1/2 bg-danger text-white"
          @click="confirm"
        />
      </div>
    </div>
  </UiModal>
</template>

<script setup>
import { computed } from "vue";

const props = defineProps({
  modelValue: { type: Boolean, default: false },
});

const emit = defineEmits([
  "update:modelValue",
  "confirm-delete",
  "cancel-delete",
]);

const model = computed({
  get: () => props.modelValue,
  set: (v) => emit("update:modelValue", v),
});

const confirm = () => {
  emit("confirm-delete");
  emit("update:modelValue", false);
};

const cancel = () => {
  emit("cancel-delete");
  emit("update:modelValue", false);
};
</script>
