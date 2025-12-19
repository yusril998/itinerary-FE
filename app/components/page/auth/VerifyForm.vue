<template>
  <form
    class="flex flex-col items-center w-full"
    @submit.prevent="handleSubmit"
  >
    <div
      class="size-[100px] bg-surface-tint rounded-full flex items-center justify-center mb-7"
    >
      <UiIcon :icon="MailValidation02Icon" size="60" />
    </div>

    <h1 class="text-[28px] font-semibold mb-3">Verify Your Account</h1>

    <p class="text-on-surface-variant text-m mb-7 text-center">
      Enter code we’ve sent to your inbox {{ displayEmail }}
    </p>

    <UiOtpInput v-model="otpCode" />

    <div class="my-7 grid grid-cols-1 w-full px-5 mb-2">
      <UiButton
        type="submit"
        :buttonType="isButtonDisabled ? 'disable' : 'primary'"
        text="Verify"
        inputClass="w-full"
        :loading="loading"
      />
    </div>

    <p v-if="errorMsg" class="text-red-500 text-sm text-center my-2">
      {{ errorMsg }}
    </p>
  </form>
</template>

<script setup>
import { MailValidation02Icon } from "@hugeicons/core-free-icons";
import UiOtpInput from "./UiOtpInput.vue";
import { ref, computed } from "vue";
import { useVerifyYourAccount } from "~/composables/useVerifyYourAccount";
import { useRouter } from "vue-router";

const router = useRouter();
const otpCode = ref("");
const verifyEmail = localStorage.getItem("verify_email") || "";
const displayEmail = verifyEmail || "your email";

const { verifyAccount, loading, errorMsg } = useVerifyYourAccount();

const isButtonDisabled = computed(() => otpCode.value.length < 5);

const handleSubmit = async () => {
  if (isButtonDisabled.value) return;
  const result = await verifyAccount(otpCode.value);

  if (result.success) {
    localStorage.removeItem("verify_email");
    router.push("/profile");
  }
  // kalau gagal, tidak redirect — cukup tampilkan pesan error
};
</script>
