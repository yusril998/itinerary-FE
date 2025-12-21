<script setup>
import { HugeiconsIcon } from "@hugeicons/vue";
import {
  Delete02Icon,
  CheckmarkCircle01Icon,
  AlertCircleIcon,
  DownloadCircle02Icon,
} from "@hugeicons/core-free-icons";
import { reactive, computed } from "vue";
import { useUser } from "../../../composables/useUser";

const props = defineProps({
  contentType: {
    type: String,
    default: "info", // "danger" | "success" | "info"
  },
  title: {
    type: String,
    default: "Default Title",
  },
  description: {
    type: String,
    default: "Default description text goes here.",
  },
  showModal: {
    type: Boolean,
    default: true,
  },
});

const isOpen = ref(props.showModal);
const user = useUser();

const emit = defineEmits(["closeModal", "submit"]);

const handleSubmit = () => {
  emit("closeModal");
};

watch(isOpen, (val) => emit("update:modelValue", val));
</script>

<template>
  <UiModal
    v-model="isOpen"
    :is-header="true"
    :is-footer="false"
    @confirm="handleSubmit"
    :width-class="'w-[448px]'"
  >
    <div
      class="px-6 pb-[30px] w-full rounded-full flex items-center justify-center flex-col gap-7 bg-white"
    >
      <!-- Icon -->
      <div
        class="w-[90px] h-[90px] rounded-full bg-surface-tint flex items-center justify-center"
      >
        <NuxtImg
          src="/icons/warning-error.png"
          class="size-[60px]"
          alt="Warning icon"
          width="60"
          height="60"
        />
      </div>
      <!-- Title & Description -->
      <div class="flex flex-col gap-[10px] items-center text-center">
        <h1 class="text-heading-m font-montserrat font-semibold">
          {{ title }}
        </h1>
        <p class="text-m text-on-surface-variant">
          {{ description }}
        </p>
      </div>
      <div class="grid grid-cols-2 gap-3 w-full">
        <UiButton
          @click="emit('closeModal')"
          :button-type="'primary-outline'"
          :text="'No, Thanks'"
        />
        <UiButton
          @click="user.editUser"
          :button-type="'primary'"
          :text="'Delete Account'"
        />
      </div>
    </div>
  </UiModal>
</template>
