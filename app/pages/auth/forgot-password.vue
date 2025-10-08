<template>
  <section class="min-h-screen flex items-center flex-col justify-center">
    <div
      class="max-w-[511px] md:mx-0 mx-6 flex items-center justify-center flex-col"
    >
      <PageAuthFPEmail v-if="!isSended" />
      <PageAuthFPSended v-if="isSended" />
      <div
        @click="redirectHandling"
        class="cursor-pointer flex items-center justify-center gap-2"
      >
        <UiIcon :icon="ArrowLeft02Icon" size="20" />
        <span class="text-s font-semibold">Back to Login</span>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ArrowLeft02Icon } from "@hugeicons/core-free-icons";
const { isSended, isSuccess, redirectHandling } = useForgotPassword();

definePageMeta({ layout: "blank" });
useHead({ title: "YourPacker | Forgot Password" });
</script>
