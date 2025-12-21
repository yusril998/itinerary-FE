<template>
  <UiModal
    v-model="model"
    :is-header="false"
    :is-footer="false"
    :auto-close="false"
    :width-class="'w-[min(90vw,400px)] rounded-[24px]'"
  >
    <div class="p-6 text-center space-y-4 relative">
      <div
        class="w-[100px] h-[100px] rounded-full bg-surface-tint mx-auto flex items-center justify-center"
      >
        <NuxtImg
          src="/icons/limit-budget.svg"
          alt="Limit budget"
          width="48"
          height="48"
          loading="lazy"
        />
      </div>
      <p class="text-xl md:text-2xl font-semibold mb-3">
        That budget’s a bit tight!
      </p>

      <p class="text-on-surface-variant text-sm md:text-base">
        <span class="normal-case"
          >{{ reason || "This amount might not cover your trip" }}.
        </span>
        <span>{{
          suggestion ||
          "Let’s bump it up a little so I can plan something awesome!"
        }}</span>
      </p>

      <div class="flex justify-center gap-3 mt-6">
        <UiButton
          button-type="primary"
          text="Edit budget"
          customClass="w-full"
          @click="confirm"
        />
      </div>
    </div>
  </UiModal>
</template>

<script setup>
const props = defineProps({
  modelValue: { type: Boolean, default: false },
  reason: { type: String, default: "" },
  suggestion: { type: String, default: "" },
});

const emit = defineEmits([
  "update:modelValue",
  "confirm-close",
  "cancel-close",
]);

const model = computed({
  get: () => props.modelValue,
  set: (v) => emit("update:modelValue", v),
});

const confirm = () => {
  emit("confirm-close");
  emit("update:modelValue", false);
};

const cancel = () => {
  emit("cancel-close");
  emit("update:modelValue", false);
};
</script>
