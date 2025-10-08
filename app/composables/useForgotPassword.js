// composables/useForgotPassword.js
import {
  getAuth,
  sendPasswordResetEmail,
  verifyPasswordResetCode,
  confirmPasswordReset,
} from "firebase/auth";

// ===== Shared (singleton) state di luar fungsi (lintas komponen/halaman) =====
const isError = ref(false);
const isSended = ref(false);
const isSuccess = ref(false);
const email = ref("");

// Optional: status validasi link reset dari email Firebase
const linkValid = ref(false);

export const useForgotPassword = () => {
  const { $api } = useNuxtApp();
  const newPassword = ref("");
  const reTypePassword = ref("");
  const errors = reactive({ email: "", password: "", newPassword: "" });
  const loading = ref(false);

  const router = useRouter();
  const route = useRoute();

  const validateEmail = (value) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value || "");
  const validatePassword = (value) => {
    if (!value) return "Password is required";
    if (value.length < 8) return "Password must be at least 8 character";
    return "";
  };

  const mapFirebaseError = (err) => {
    const code = err?.code || err?.message || "";
    if (code.includes("auth/user-not-found")) return "Email tidak terdaftar";
    if (code.includes("auth/invalid-email")) return "Format email tidak valid";
    if (code.includes("auth/expired-action-code"))
      return "Tautan reset sudah kedaluwarsa";
    if (code.includes("auth/invalid-action-code"))
      return "Tautan reset tidak valid";
    if (code.includes("auth/weak-password"))
      return "Password terlalu lemah (min. 8 karakter)";
    if (code.includes("auth/too-many-requests"))
      return "Terlalu banyak percobaan, coba lagi nanti";
    if (code.includes("network"))
      return "Jaringan bermasalah, periksa koneksi Anda";
    return "Terjadi kesalahan. Coba lagi.";
  };

  const handleSubmit = async () => {
    errors.email = "";
    isError.value = false;
    isSended.value = false;

    if (!email.value) {
      errors.email = "Email is required";
      return;
    }
    if (!validateEmail(email.value)) {
      errors.email = "Invalid email format";
      return;
    }

    loading.value = true;
    try {
      await $api.post("/auth/check-by-email", { email: email.value });

      const auth = getAuth();
      auth.languageCode = "id";
      await sendPasswordResetEmail(auth, email.value);

      isSended.value = true;
    } catch (error) {
      isError.value = true;
      errors.email = mapFirebaseError(error);
    } finally {
      loading.value = false;
    }
  };

  const verifyLink = async () => {
    if (!process.client) return;
    const code = route.query?.oobCode;
    const mode = route.query?.mode;
    if (mode !== "resetPassword" || !code) return;

    try {
      const auth = getAuth();
      const mail = await verifyPasswordResetCode(auth, code);
      if (mail) email.value = mail; // prefill email dari kode Firebase
      linkValid.value = true;
    } catch (e) {
      isError.value = true;
      errors.newPassword = mapFirebaseError(e);
      linkValid.value = false;
    }
  };

  const handleNewPassword = async () => {
    errors.password = "";
    errors.newPassword = "";
    isError.value = false;
    isSuccess.value = false;
    const v = validatePassword(newPassword.value);
    if (v) {
      errors.newPassword = v;
      return;
    }
    if (newPassword.value !== reTypePassword.value) {
      errors.password = "Password does not matched";
      return;
    }

    loading.value = true;
    try {
      const auth = getAuth();
      const code = route.query?.oobCode;
      const res = await $api.post("/auth/reset-password", {
        oobCode: code,
        new_password: newPassword.value,
        password_confirmation: reTypePassword.value,
        email: email.value,
      });

      isSuccess.value = true;
    } catch (e) {
      isError.value = true;
      errors.newPassword = mapFirebaseError(e);
    } finally {
      loading.value = false;
    }
  };

  const resendResetEmail = async () => {
    errors.email = "";
    isError.value = false;
    isSended.value = false;

    if (!validateEmail(email.value)) {
      errors.email = "Invalid email format";
      return;
    }

    loading.value = true;
    try {
      const auth = getAuth();
      auth.languageCode = "id";
      await sendPasswordResetEmail(auth, email.value);
      isSended.value = true;
    } catch (e) {
      isError.value = true;
      errors.email = mapFirebaseError(e);
    } finally {
      loading.value = false;
    }
  };

  const redirectHandling = () => {
    router.push("/auth");
    setTimeout(() => {
      isError.value = false;
      isSended.value = false;
      isSuccess.value = false;
      email.value = "";
      newPassword.value = "";
      newPassword.value = "";
    }, 1000);
  };

  return {
    email,
    newPassword,
    reTypePassword,
    loading,
    errors,
    isError,
    isSuccess,
    isSended,
    linkValid,
    redirectHandling,
    handleSubmit,
    handleNewPassword,
    verifyLink,
    resendResetEmail,
  };
};
