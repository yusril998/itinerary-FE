// useVerifyYourAccount.js
import { ref } from "vue";
import { useNuxtApp } from "#app";
import { useToastStore } from "~/stores/toast";

const loading = ref(false);
const errorMsg = ref(null);
const email = localStorage.getItem("verify_email");

export function useVerifyYourAccount() {
  const { $api } = useNuxtApp();
  const toastStore = useToastStore();

  const clearState = () => {
    loading.value = false;
    errorMsg.value = null;
  };

  const validate = (otpCode) => {
    if (!email) {
      errorMsg.value = "Email tidak boleh kosong.";
      return false;
    }
    if (!otpCode || otpCode.length < 5) {
      errorMsg.value = "Kode OTP harus 5 digit.";
      return false;
    }
    return true;
  };

  const verifyAccount = async (otpCode) => {
    if (!validate(otpCode)) return { success: false, message: errorMsg.value };

    loading.value = true;
    errorMsg.value = null;

    try {
      const res = await $api.put("/auth/verify-otp", {
        email,
        otp: otpCode,
      });

      toastStore.handleShowToast({
        isShow: true,
        message: "Akun berhasil diverifikasi!",
        timer: 3000,
        type: "success",
      });

      localStorage.removeItem("verify_email");

      return { success: true, data: res };
    } catch (error) {
      const status =
        error?.response?.status ?? error?.status ?? error?.statusCode ?? null;

      if (status === 401) {
        errorMsg.value = "Email or OTP code invalid.";
      } else {
        errorMsg.value = "Invalid OTP code.";
        // errorMsg.value =
        //   error?.response?.data?.meta?.message ||
        //   error?.message ||
        //   "Terjadi kesalahan. Silakan coba lagi.";
      }

      toastStore.handleShowToast({
        isShow: true,
        message: errorMsg.value,
        timer: 3000,
        type: "danger",
      });

      return { success: false, message: errorMsg.value };
    } finally {
      loading.value = false;
    }
  };

  return {
    email,
    loading,
    errorMsg,
    verifyAccount,
    clearState,
  };
}
