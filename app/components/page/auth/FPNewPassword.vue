<template>
  <div
    class="size-[100px] bg-surface-tint rounded-full flex items-center justify-center mb-7"
  >
    <UiIcon :icon="LockKeyIcon" size="60" />
  </div>

  <h1 class="text-[28px] font-semibold mb-3">Set New Password?</h1>
  <p class="text-on-surface-variant text-m mb-5 text-center">
    Create your new password to secure your account.
  </p>

  <!-- Info email (prefill dari link reset jika tersedia) -->
  <p v-if="email" class="text-s text-center text-on-surface-variant mb-4">
    For account: <span class="font-semibold">{{ email }}</span>
  </p>

  <!-- Error global / invalid link -->
  <div v-if="isError || !linkValid" class="mb-4">
    <UiToast
      text="Reset link invalid/expired atau terjadi kesalahan. Coba buka ulang tautan dari email."
      type="danger"
    />
  </div>

  <!-- Success -->
  <div v-if="isSuccess" class="mb-4">
    ss
    <UiToast
      text="Password berhasil diubah. Silakan login dengan password baru."
      type="success"
    />
  </div>

  <!-- Input Password -->
  <UiInput
    v-model="newPassword"
    label="Password"
    type="password"
    placeholder="At least 8 character"
    :error="errors.newPassword"
    class="mb-4"
  />
  <UiInput
    v-model="reTypePassword"
    label="Confirm Password"
    type="password"
    placeholder="At least 8 character"
    :error="errors.password"
  />

  <!-- Hint -->
  <p class="text-xs text-on-surface-variant mt-2">
    Minimal 8 karakter. Pastikan kedua password sama.
  </p>

  <div class="my-7 grid grid-cols-1 w-full px-5">
    <UiButton
      :buttonType="disabled ? 'disable' : 'primary'"
      :text="isSuccess ? 'Password Updated' : 'Set Password'"
      inputClass="w-full"
      @doAction="handleNewPassword"
      :loading="loading"
    />
  </div>
</template>

<script setup>
import { computed, onMounted } from "vue";
import { LockKeyIcon } from "@hugeicons/core-free-icons";
import { useForgotPassword } from "#imports";

const {
  email,
  newPassword,
  reTypePassword,
  loading,
  errors,
  isError,
  isSuccess,
  linkValid,
  handleNewPassword,
  redirectHandling,
  verifyLink, // validasi oobCode & prefill email
} = useForgotPassword();

// Cek link reset saat komponen mount (aman walau composable juga sudah onMounted)
onMounted(() => verifyLink?.());

// Disable rules: loading || < 8 char || mismatch || link invalid
const disabled = computed(() => {
  if (loading.value) return true;
  if (!linkValid.value) return true;
  if (!newPassword.value || newPassword.value.length < 8) return true;
  if (newPassword.value !== reTypePassword.value) return true;
  return false;
});
</script>

<style lang="scss" scoped></style>
