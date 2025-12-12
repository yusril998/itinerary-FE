<template>
  <section class="bg-white w-full rounded-3xl overflow-y-visible p-0 md:p-6">
    <div class="flex items-center justify-between mb-7">
      <h1 class="text-sm md:text-lg font-semibold">Social Media</h1>
    </div>
    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
      <UiInput
        label="Instagram"
        v-model="socialMedia.instagram"
        placeholder="https://www.instagram.com/yourpacker"
        :error="errors?.socialMedia?.instagram"
        leftIcon="skill-icons:instagram"
      />
      <UiInput
        label="Facebook"
        v-model="socialMedia.facebook"
        leftIcon="logos:facebook"
        placeholder="https://www.facebook.com/yourpacker"
        :error="errors?.socialMedia?.facebook"
      />
      <UiInput
        label="TikTok"
        v-model="socialMedia.tiktok"
        placeholder="https://www.tiktok.com/@yourpacker"
        leftIcon="streamline-flex:tiktok-solid"
        :error="errors?.socialMedia?.tiktok"
      />
      <UiInput
        label="YouTube"
        v-model="socialMedia.youtube"
        placeholder="https://youtube.com/@yourpacker"
        leftIcon="logos:youtube-icon"
        :error="errors?.socialMedia?.youtube"
      />
    </div>
  </section>
</template>

<script setup>
import { Edit02Icon } from "@hugeicons/core-free-icons";
import { useUser } from "../../../composables/useUser";

const { socialMedia, editUser, errors } = useUser();

const list = ref([
  { label: "Male", value: "male" },
  { label: "Female", value: "female" },
]);
</script>

<style lang="scss" scoped></style>
