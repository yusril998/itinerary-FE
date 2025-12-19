<template>
  <div
    class="text-center text-s-regular text-on-surface-variant max-w-[380px] mt-8"
  >
    By continuing, you agree to YourPacker
    <b class="cursor-pointer hover:underline" @click="showTermsOfService = true"
      >Terms of Service</b
    >
    and
    <b class="cursor-pointer hover:underline" @click="showPrivacyPolicy = true">
      Privacy Policy
    </b>
  </div>

  <PagePrivacyPolicy v-model="showPrivacyPolicy" />
  <PageTermsOfService v-model="showTermsOfService" />
</template>

<script setup>
import { ref } from "vue";

const showPrivacyPolicy = ref(false);
const showTermsOfService = ref(false);
</script>
