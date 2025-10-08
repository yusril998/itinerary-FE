<template>
  <section class="min-h-screen flex items-center flex-col justify-center">
    <div
      class="max-w-[511px] md:mx-0 mx-6 flex items-center justify-center flex-col"
    >
      <div
        class="size-[100px] bg-surface-tint rounded-full flex items-center justify-center mb-7"
      >
        <UiIcon :icon="LockKeyIcon" size="60" />
      </div>

      <h1 class="text-[28px] font-semibold mb-3">Forgot Password?</h1>
      <p class="text-on-surface-variant text-m mb-7 text-center">
        Enter the email address you used to create the account, and we will
        email you instructions to reset your password.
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
          :buttonType="loading ? 'disable' : 'primary'"
          text="Send Email"
          inputClass="w-full"
          :loading="loading"
          @click="handleSubmit"
        />
      </div>
      <div class="flex items-center justify-center gap-2">
        <UiIcon :icon="ArrowLeft02Icon" size="20" />
        <span class="text-s font-semibold">Back to Login</span>
      </div>
    </div>
  </section>
</template>

<script setup>
import {
  ArrowLeft02Icon,
  ArrowRight02Icon,
  LockKeyIcon,
} from "@hugeicons/core-free-icons";

definePageMeta({ layout: "blank" });
useHead({ title: "YourPacker | Forgot Password" });

const { $api } = useNuxtApp();
const email = ref("");
const errors = reactive({ email: "" });
const loading = ref(false);
const isError = ref(false);

// --- Email validation ---
const validateEmail = (value) => {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(value);
};

// --- Handle submit ---
const handleSubmit = async () => {
  errors.email = "";
  isError.value = false;
  // 1️⃣ Validasi email sebelum submit
  if (!email.value) {
    errors.email = "Email is required";
    return;
  }

  if (!validateEmail(email.value)) {
    errors.email = "Invalid email format";
    return;
  }

  // 2️⃣ Lanjut request ke API
  loading.value = true;
  try {
    const res = await $api.post("/auth/check-by-email", { email: email.value });
    console.log("Response:", res);
  } catch (error) {
    isError.value = true;
  } finally {
    loading.value = false;
  }
};
</script>
