<template>
  <UiModal
    v-model="model"
    :is-header="false"
    :is-footer="false"
    :close-on-outside-click="false"
    :width-class="'w-[min(90vw,1000px)] rounded-[10px]'"
  >
    <div class="p-6 space-y-4 relative">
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
      <div class="text-[34px] font-semibold mb-3 text-primary">
        Privacy Policy
      </div>

      <div class="text-on-surface-variant space-y-5">
        <p><strong>We value your privacy.</strong></p>
        <p>
          We collect basic account information (such as email) and travel
          preferences you provide to generate personalized itineraries using AI.
          Your data is used only to operate and improve our service.
        </p>
        <p>
          We do not sell your personal data. Information may be shared only with
          trusted services necessary to run the platform.
        </p>
        <p>
          We apply reasonable security measures to protect your data, but no
          system can guarantee complete security. By using this service, you
          agree to this Privacy Policy.
        </p>
        <p>
          We may update this policy from time to time. If you have any
          questions, contact us at <strong>support@yourpacker.com</strong>
        </p>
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
