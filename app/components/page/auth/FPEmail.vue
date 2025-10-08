<template>
  <div
    class="size-[100px] bg-surface-tint rounded-full flex items-center justify-center mb-7"
  >
    <UiIcon :icon="LockKeyIcon" size="60" />
  </div>

  <h1 class="text-[28px] font-semibold mb-3">Forgot Password?</h1>
  <p class="text-on-surface-variant text-m mb-7 text-center">
    Enter the email address you used to create the account, and we will email
    you instructions to reset your password.
  </p>

  <div v-if="isError" class="mb-7">
    <UiToast text="Email not found — please check and try again " />
  </div>

  <!-- Input Email -->
  <UiInput
    v-model="email"
    label="Email"
    placeholder="Enter your email"
    :error="errors.email"
  />

  <div class="my-7 grid grid-cols-1 w-full px-5 mb-7">
    <UiButton
      :buttonType="loading || email.length === 0 ? 'disable' : 'primary'"
      text="Send Email"
      inputClass="w-full"
      @doAction="handleSubmit"
      :loading="loading"
    />
  </div>
</template>

<script setup>
import {
  ArrowLeft02Icon,
  ArrowRight02Icon,
  LockKeyIcon,
} from "@hugeicons/core-free-icons";

import { useForgotPassword } from "#imports";

const { email, handleSubmit, loading, isError, errors } = useForgotPassword();
</script>

<style lang="scss" scoped></style>
