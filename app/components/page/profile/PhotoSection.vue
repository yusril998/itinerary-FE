<template>
  <div class="relative">
    <!-- Bagian Atas -->
    <div
      class="w-full bg-secondary-surface h-20 md:h-[140px] rounded-t-3xl"
    ></div>

    <!-- Konten -->
    <div class="w-full bg-white max-h-[760px] rounded-b-3xl">
      <div
        class="pt-16 md:pt-32 flex flex-col items-center justify-center pb-4 md:pb-32"
      >
        <h1 class="heading-xs font-semibold text-on-surface mb-1">Photo</h1>
        <p class="text-xs md:text-sm text-inverse-surface mb-2 md:mb-8">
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
        </div>
      </div>
    </div>

    <!-- Foto Preview -->
    <NuxtImg
      v-if="previewUrl"
      :src="previewUrl"
      @error="handleImageError"
      class="size-[85px] md:size-[200px] bg-neutral-100 rounded-full object-cover absolute left-1/2 -translate-x-1/2 top-10 border-4 border-white shadow-lg"
      alt="Preview"
      width="200"
      height="200"
    />

    <NuxtImg
      v-else
      src="/images/auth/auth-image.webp"
      class="size-[85px] md:size-[200px] rounded-full object-cover absolute left-1/2 -translate-x-1/2 top-10 border-4 border-white shadow-lg"
      alt="Default avatar"
      width="200"
      height="200"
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

function handleImageError(e) {
  e.target.src = "/images/auth/auth-image.webp";
}
</script>
