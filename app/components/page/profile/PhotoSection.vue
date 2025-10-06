<template>
  <div class="relative">
    <!-- Bagian Atas -->
    <div class="w-full bg-secondary-surface h-[140px] rounded-t-3xl"></div>

    <!-- Konten -->
    <div class="w-full bg-white max-h-[760px] rounded-b-3xl">
      <div class="py-[150px] flex flex-col items-center justify-center">
        <h1 class="heading-xs font-semibold text-on-surface mb-1">Photo</h1>
        <p class="text-s-regular text-on-surface-variant mb-8">
          150x150px JPEG, PNG Image
        </p>

        <div class="flex flex-col gap-4">
          <!-- Tombol Upload -->
          <UiButton
            buttonType="primary"
            text="Upload Photo"
            icon-position="left"
            :icon="Upload04Icon"
            @click="openFilePicker"
          />

          <!-- Tombol Delete -->
          <UiButton
            buttonType="primary-outline"
            text="Delete Photo"
            icon-position="left"
            :icon="Delete01Icon"
            @click="removePhoto"
          />
        </div>
      </div>
    </div>

    <!-- Foto Preview -->
    <img
      v-if="previewUrl"
      :src="previewUrl"
      class="size-[200px] rounded-full object-cover absolute left-1/2 -translate-x-1/2 top-10 border-4 border-white shadow-lg"
      alt="preview"
    />
    <img
      v-else
      src="/images/auth/auth-image.webp"
      class="size-[200px] rounded-full object-cover absolute left-1/2 -translate-x-1/2 top-10 border-4 border-white shadow-lg"
      alt="default"
    />

    <!-- Input File Hidden -->
    <input
      type="file"
      ref="fileInput"
      accept="image/png, image/jpeg"
      class="hidden"
      @change="handleFileChange"
    />
  </div>
</template>

<script setup>
import { ref } from "vue";
import { Upload04Icon, Delete01Icon } from "@hugeicons/core-free-icons";
import { useUser } from "../../../composables/useUser";

const {
  selectedFile,
  editUser,
  previewUrl,
  fileInput,
  handleFileChange,
  openFilePicker,
  removePhoto,
} = useUser();
</script>
