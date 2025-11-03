<template>
  <div
    class="size-[100px] bg-surface-tint rounded-full flex items-center justify-center mb-7"
  >
    <UiIcon :icon="Mail01Icon" size="60" />
  </div>

  <h1 class="text-[28px] font-semibold mb-3">Check Your Email</h1>
  <div class="text-m font-montserrat text-center">
    We sent a password reset link to
    <div class="font-semibold">{{ email }}</div>
  </div>

  <UiButton
    @do-action="openInbox(email)"
    button-type="primary"
    text="Open Email App"
    custom-class="mt-[36px] mb-7 w-full"
  />

  <p class="text-s font-montserrat text-on-surface-variant mb-7">
    Don’t receive the email?
    <span
      class="font-semibold text-primary cursor-pointer"
      @click="handleResend"
    >
      Click to resend
    </span>
  </p>

  <div v-if="loading" class="mt-2 text-primary text-center text-sm">
    Sending again...
  </div>
</template>

<script setup>
import { Mail01Icon } from "@hugeicons/core-free-icons";
import { useForgotPassword } from "#imports";
import { useOpenMailbox } from "#imports";

const { openInbox } = useOpenMailbox();

const { email, handleSubmit, loading } = useForgotPassword();

const handleResend = async () => {
  await handleSubmit();
};
</script>

<style lang="scss" scoped></style>
