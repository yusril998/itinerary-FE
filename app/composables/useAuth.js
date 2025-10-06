// composables/useAuth.js
import { useNuxtApp } from "nuxt/app";
import { ref, computed, reactive, toRaw, toRefs } from "vue";
import { useSession } from "./useSession";
import { useUserStore } from "../stores/user";
import { useToastStore } from "../stores/toast";

const loading = ref(false);

export function useAuth() {
  const { $api } = useNuxtApp();
  const toastStore = useToastStore();
  const saveSession = useSession();
  const accessToken = useCookie("access_token");
  const refreshToken = useCookie("refresh_token");
  const userStore = useUserStore();
  const firstname = ref("");
  const lastname = ref("");
  const email = ref("");
  const password = ref("");
  const username = ref("");
  const user = ref(null);
  const token = ref(null);
  const errorMsg = ref(null);

  // Router
  const router = useRouter();

  // Objek error per-field (untuk dikirim / ditampilkan)
  const errors = reactive({
    firstname: "",
    lastname: "",
    email: "",
    password: "",
  });

  // ====== HELPERS: VALIDATION RULES ======
  const isEmail = (v) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(v || "").trim());

  // Aturan password: min 8, boleh tambah aturan lain (angka/huruf besar, dsb)
  const validatePassword = (v) => {
    const s = String(v || "");
    if (s.length < 8) return "Password must be at least 8 characters";
    return ""; // valid
  };

  const clearErrors = () => {
    errors.firstname = "";
    errors.lastname = "";
    errors.email = "";
    errors.password = "";
    errorMsg.value = null;
  };

  // ====== VALIDASI REGISTER ======
  const validateRegister = () => {
    clearErrors();

    // trim untuk cek kosong
    const fn = String(firstname.value || "").trim();
    const ln = String(lastname.value || "").trim();
    const em = String(email.value || "").trim();
    const pw = String(password.value || "");

    if (!fn) errors.firstname = "First name is required";
    if (!ln) errors.lastname = "Last name is required";
    if (!em) {
      errors.email = "Email is required";
    } else if (!isEmail(em)) {
      errors.email = "Email format is invalid";
    }

    const pwErr = validatePassword(pw);
    if (pwErr) errors.password = pwErr;

    // valid bila semua error kosong
    return (
      !errors.firstname && !errors.lastname && !errors.email && !errors.password
    );
  };

  // ====== VALIDASI LOGIN ======
  const validateLogin = (em, pw) => {
    clearErrors();

    const emailVal = String(email.value || "").trim();
    const passVal = String(pw ?? password.value ?? "");

    if (!emailVal) {
      errors.email = "Email is required";
    } else if (!isEmail(emailVal)) {
      errors.email = "Email format is invalid";
    }

    const pwErr = validatePassword(passVal);
    if (pwErr) errors.password = pwErr;

    return !errors.email && !errors.password;
  };

  // ====== ACTIONS ======
  const register = async () => {
    if (!validateRegister()) {
      const err = { type: "validation", errors: toRaw(errors) };
      throw err;
    }
    loading.value = true;

    errorMsg.value = null;
    try {
      const res = await $api.post("/auth/register", {
        name: `${String(firstname.value).trim()} ${String(
          lastname.value
        ).trim()}`.trim(),
        email: String(email.value).trim(),
        password: String(password.value),
      });
      await verifyFirebaseIdLogin(res.firebase_uid);
    } catch (e) {
      toastStore.handleShowToast({
        isShow: true,
        message: "Login Failed!",
        timer: 3000,
        type: "success",
      });
    } finally {
      loading.value = false;
    }
  };

  const verifyFirebaseIdLogin = async (id) => {
    try {
      const res = await $api.post("/auth/firebase", {
        firebase_uid: id,
      });

      const token = res.access_token;
      saveSession.saveSession({
        access_token: token.access_token,
        expires_at: token.expires_at,
      });
      userStore.setUser(res.user);
      toastStore.handleShowToast({
        isShow: true,
        message: "Login successfully!",
        timer: 3000,
        type: "success",
      });
      router.push("/profile");
    } catch (error) {
      toastStore.handleShowToast({
        isShow: true,
        message: "Login Failed!",
        timer: 3000,
        type: "success",
      });
    }
  };

  const login = async (emailArg, passwordArg) => {
    const em = emailArg ?? email.value;
    const pw = passwordArg ?? password.value;

    if (!validateLogin(em, pw)) {
      const err = { type: "validation", errors: toRaw(errors) };
      throw err;
    }

    loading.value = true;
    errorMsg.value = null;
    try {
      const res = await $api.post("/auth/login", {
        email: email.value,
        password: password.value,
      });
      saveSession.saveSession({
        access_token: res.access_token.access_token,
        expires_at: res.access_token.expires_at,
      });
      userStore.setUser(res.user);
      toastStore.handleShowToast({
        isShow: true,
        message: "Login successfully!",
        timer: 3000,
        type: "success",
      });
      router.push("/profile");
      return true;
    } catch (e) {
      toastStore.handleShowToast({
        isShow: true,
        message: "Login Failed!",
        timer: 3000,
        type: "success",
      });
    } finally {
      loading.value = false;
    }
  };

  const logout = () => {
    userStore.clear();
    accessToken.value = null;
    refreshToken.value = null;
    router.push("/");
  };

  const isLoggedIn = computed(() => !!user.value && !!token.value);

  return {
    // state
    ...toRefs({ loading }),
    user,
    token,
    firstname,
    lastname,
    email,
    password,
    username,
    errorMsg,
    errors, // <- objek error per field
    isLoggedIn,

    // actions
    register,
    login,
    logout,

    // expose validator (opsional kalau mau dipakai manual di UI)
    validateRegister,
    validateLogin,
    clearErrors,
  };
}
