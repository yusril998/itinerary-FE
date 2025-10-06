<template>
  <section class="bg-white w-full rounded-3xl overflow-y-visible p-6">
    <div class="flex items-center justify-between mb-7">
      <h1 class="heading-xs font-semibold">Social Media</h1>
      <UiButton
        @click="editUser"
        buttonType="primary-none"
        text="Edit"
        iconPosition="left"
        :icon="Edit02Icon"
      />
    </div>
    <div class="grid grid-cols-2 gap-6">
      <UiInput
        label="Instagram"
        v-model="socialMedia.instagram"
        placeholder=""
        leftIcon="skill-icons:instagram"
      />
      <UiInput
        label="Facebook"
        v-model="socialMedia.facebook"
        leftIcon="logos:facebook"
        placeholder=""
      />
      <UiInput
        label="TikTok"
        v-model="socialMedia.tiktok"
        placeholder=""
        leftIcon="streamline-flex:tiktok-solid"
      />
      <UiInput
        label="YouTube"
        v-model="socialMedia.youtube"
        placeholder=""
        leftIcon="logos:youtube-icon"
      />
    </div>
  </section>
</template>

<script setup>
import { Edit02Icon } from "@hugeicons/core-free-icons";
import { useUser } from "../../../composables/useUser";

const { socialMedia, editUser } = useUser();

const list = ref([
  { label: "Male", value: "male" },
  { label: "Female", value: "female" },
]);
</script>

<style lang="scss" scoped></style>
