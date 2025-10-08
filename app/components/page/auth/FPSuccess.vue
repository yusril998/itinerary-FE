<template>
  <div
    class="size-[100px] bg-success-surface rounded-full flex items-center justify-center mb-7"
  >
    <UiIcon :icon="CheckmarkCircle03Icon" class="text-success" size="60" />
  </div>

  <h1 class="text-[28px] font-semibold mb-3">Password Reset</h1>
  <div class="text-m font-montserrat text-center">
    Your password has been successfullyreset. Click belof to login magically.
  </div>

  <UiButton
    @do-action="redirectHandling"
    button-type="primary"
    text="Continue"
    custom-class="mt-[36px] mb-7 w-full"
  />
</template>

<script setup>
import { CheckmarkCircle03Icon } from "@hugeicons/core-free-icons";
const { openInbox, openComposer } = useOpenMailbox();
const { email, redirectHandling } = useForgotPassword();
</script>

<style lang="scss" scoped></style>
