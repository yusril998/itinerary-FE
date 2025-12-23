<template>
  <UiModal
    v-model="model"
    :is-header="false"
    :is-footer="false"
    :close-on-outside-click="true"
    :width-class="'w-[min(90vw,500px)] rounded-[10px]'"
  >
    <div class="p-6 space-y-4 relative text-center">
      <button
        class="text-[16px] p-2 rounded-full leading-none bg-surface-tint text-on-surface hover:text-primary cursor-pointer absolute right-5 top-5 w-8 h-8"
        @click="cancel"
        aria-label="Close dialog"
      >
        ✕
      </button>

      <div class="flex">
        <div>
          <NuxtImg
            src="/images/icons/logo-2.webp"
            class="w-[125px] md:w-[170px] object-cover mb-5"
            alt="Logo"
            width="170"
            height="auto"
          />
        </div>
      </div>
      <div class="p-10">
        <div class="text-[34px] font-semibold mb-3 text-primary">
          Coming Soon
        </div>

        <div class="text-on-surface-variant space-y-5 pb-10">
          <p>
            We’re building this feature right now. <br /><strong
              >Stay tuned!</strong
            >
          </p>
        </div>
      </div>
    </div>
  </UiModal>
</template>

<script setup>
const props = defineProps({
  modelValue: { type: Boolean, default: false },
});

const emit = defineEmits(["update:modelValue"]);

const model = computed({
  get: () => props.modelValue,
  set: (v) => emit("update:modelValue", v),
});

const cancel = () => {
  emit("update:modelValue", false);
};
</script>
