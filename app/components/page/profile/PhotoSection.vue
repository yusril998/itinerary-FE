<template>
  <div class="w-full bg-secondary-surface h-[140px] rounded-t-3xl"></div>
  <div class="w-full bg-white max-h-[760px] rounded-b-3xl">
    <div class="py-[150px] flex flex-col items-center justify-center">
      <h1 class="heading-xs font-semibold text-on-surface mb-1">Photo</h1>
      <p class="text-s-regular text-on-surface-variant mb-8">
        150x150px JPEG, PNG Image
      </p>
      <div class="flex flex-col gap-4">
        <UiButton
          buttonType="primary"
          text="Upload Photo"
          icon-position="left"
          :icon="Upload04Icon"
        />
        <UiButton
          buttonType="primary-outline"
          text="Delete Photo"
          icon-position="left"
          :icon="Delete01Icon"
        />
      </div>
    </div>
  </div>
  <img
    src="/images/auth/auth-image.webp"
    class="size-[200px] rounded-full object-cover absolute left-1/2 -translate-x-1/2 top-10"
    alt=""
  />
</template>

<script setup>
import { Upload04Icon, Delete01Icon } from "@hugeicons/core-free-icons";
</script>

<style lang="scss" scoped></style>
