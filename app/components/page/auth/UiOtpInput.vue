<template>
  <div class="flex gap-2 justify-center">
    <input
      v-for="(digit, index) in otp"
      :key="index"
      v-model="otp[index]"
      :ref="(el) => (inputs[index] = el)"
      type="text"
      maxlength="1"
      inputmode="numeric"
      class="w-12 h-14 text-center text-xl font-semibold bg-surface-tint rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
      @input="onInput(index, $event)"
      @keydown.backspace="onBackspace(index, $event)"
      @paste="onPaste($event)"
    />
  </div>
</template>

<script setup>
import { ref, watch, nextTick } from "vue";

const props = defineProps({
  modelValue: {
    type: String,
    default: "",
  },
});

const emit = defineEmits(["update:modelValue"]);

const otp = ref(["", "", "", "", ""]);
const inputs = ref([]);

watch(
  () => props.modelValue,
  (newValue) => {
    if (newValue !== otp.value.join("")) {
      otp.value = newValue.split("").concat(Array(5).fill("")).slice(0, 5);
    }
  }
);

watch(
  otp,
  () => {
    emit("update:modelValue", otp.value.join(""));
  },
  { deep: true }
);

const focusInput = (index) => {
  nextTick(() => {
    inputs.value[index]?.focus();
  });
};

const onInput = (index, event) => {
  const value = event.target.value.replace(/\D/g, "");
  otp.value[index] = value;
  if (value && index < otp.value.length - 1) {
    focusInput(index + 1);
  }
};

const onBackspace = (index) => {
  if (!otp.value[index] && index > 0) {
    focusInput(index - 1);
  }
};

const onPaste = (event) => {
  event.preventDefault();
  const pasteData = event.clipboardData.getData("text").trim().slice(0, 5);
  pasteData.split("").forEach((char, i) => {
    if (i < otp.value.length) otp.value[i] = char;
  });
  focusInput(pasteData.length - 1);
};
</script>
