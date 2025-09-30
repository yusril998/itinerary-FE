<script setup lang="ts">
import { HugeiconsIcon } from "@hugeicons/vue";
import {
  Delete02Icon,
  CheckmarkCircle01Icon,
  AlertCircleIcon,
  DownloadCircle02Icon,
} from "@hugeicons/core-free-icons";
import { reactive, computed } from "vue";

const props = withDefaults(
  defineProps<{
    modelValue: boolean;
    contentType?: "danger" | "success" | "info";
    title?: string;
    description?: string;
  }>(),
  {
    contentType: "info", // default type
    title: "Default Title",
    description: "Default description text goes here.",
  }
);

const emit = defineEmits<{
  (e: "update:modelValue", value: boolean): void;
  (e: "submit", payload: { name: string; email: string }): void;
}>();

// v-model binding
const isOpen = computed({
  get: () => props.modelValue,
  set: (val: boolean) => emit("update:modelValue", val),
});

// Dummy form (opsional, bisa dihapus kalau modalnya hanya konfirmasi)
const form = reactive({
  name: "",
  email: "",
});

const handleSubmit = () => {
  emit("submit", { ...form });
  isOpen.value = false;
};

// 🎨 Dynamic styles & icons berdasarkan contentType
const iconBoxClass = computed(() => {
  switch (props.contentType) {
    case "danger":
      return "bg-danger-surface";
    case "success":
      return "bg-success-surface";
    case "info":
      return "bg-info-surface";
    default:
      return "bg-warning-surface";
  }
});

const iconClass = computed(() => {
  switch (props.contentType) {
    case "danger":
      return "text-danger";
    case "success":
      return "text-success";
    case "info":
      return "text-info";
    default:
      return "text-warning";
  }
});

const icon = computed(() => {
  switch (props.contentType) {
    case "danger":
      return Delete02Icon;
    case "success":
      return CheckmarkCircle01Icon;
    case "info":
      return DownloadCircle02Icon;
    default:
      return AlertCircleIcon;
  }
});
</script>

<template>
  <UiModal
    v-model="isOpen"
    :is-header="true"
    :is-footer="true"
    @confirm="handleSubmit"
    :width-class="'w-[448px]'"
  >
    <div
      class="px-8 pb-[30px] w-full flex items-center justify-center flex-col gap-7 bg-white"
    >
      <!-- Icon -->
      <div
        class="w-[90px] h-[90px] rounded-[20px] flex items-center justify-center"
        :class="iconBoxClass"
      >
        <HugeiconsIcon :icon="icon" size="61" :class="iconClass" />
      </div>

      <!-- Title & Description -->
      <div class="flex flex-col gap-[10px] items-center text-center">
        <h1 class="heading-m">{{ title }}</h1>
        <p class="text-s-regular text-inverse-surface">
          {{ description }}
        </p>
      </div>
    </div>
  </UiModal>
</template>
