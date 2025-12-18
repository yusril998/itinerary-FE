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
  const confirmPassword = ref("");
  const username = ref("");

  const user = ref(null);
  const token = ref(null);
  const errorMsg = ref(null);

  const router = useRouter();

  const errors = reactive({
    firstname: "",
    lastname: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const isEmail = (v) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(v || "").trim());

  const validatePasswordRegister = (v) => {
    const s = String(v || "");

    if (s.length < 8) return "Password must be at least 8 characters";
    if (!/[A-Za-z]/.test(s)) return "Password must contain at least one letter";
    if (!/[0-9]/.test(s)) return "Password must contain at least one number";

    return ""; // valid
  };

  const validatePassword = (v) => {
    const s = String(v || "");
    if (s.length === 0) return "Password is required.";
    return "";
  };

  const clearErrors = () => {
    errors.firstname = "";
    errors.lastname = "";
    errors.email = "";
    errors.password = "";
    errors.confirmPassword = "";
    errorMsg.value = null;
  };

  const validateRegister = () => {
    clearErrors();

    const fn = String(firstname.value || "").trim();
    const ln = String(lastname.value || "").trim();
    const em = String(email.value || "").trim();
    const pw = String(password.value || "");
    const cpw = String(confirmPassword.value || ""); // <— NEW

    if (!fn) errors.firstname = "First name is required";
    if (!ln) errors.lastname = "Last name is required";
    if (!em) {
      errors.email = "Email is required";
    } else if (!isEmail(em)) {
      errors.email = "Please enter a valid email address";
    }

    const pwErr = validatePasswordRegister(pw);
    if (pwErr) errors.password = pwErr;

    if (!cpw) {
      errors.confirmPassword = "Please confirm your password";
    } else if (pw !== cpw) {
      errors.confirmPassword = "Passwords do not match";
    }

    return (
      !errors.firstname &&
      !errors.lastname &&
      !errors.email &&
      !errors.password &&
      !errors.confirmPassword
    );
  };

  const validateLogin = (em, pw) => {
    clearErrors();

    const emailVal = String(email.value || "").trim();
    const passVal = String(pw ?? password.value ?? "");

    if (!emailVal) {
      errors.email = "Email is required";
    } else if (!isEmail(emailVal)) {
      errors.email = "Please enter a valid email address";
    }

    const pwErr = validatePassword(passVal);
    if (pwErr) errors.password = pwErr;

    return !errors.email && !errors.password;
  };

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
        email: String(email.value),
        password: String(password.value),
      });
      localStorage.setItem("verify_email", email.value);
      router.push("/auth/verify-your-account");
    } catch (e) {
      errorMsg.value = "User with this email already exists";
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

  const mapUserResponse = (user) => {
    return {
      user_id: user.id,
      firebase_uid: user.firebase_uid,
      name: user.name,
      email: user.email,
      phone_number: user.phone_number,
      is_verified: user.is_verified,
      profile: {
        id: user.data_profile?.id ?? null,
        photo: user.data_profile?.photo ?? "",
        banner: user.data_profile?.banner ?? "",
        job_title: user.data_profile?.job_title ?? "",
        birthday: user.data_profile?.birthday ?? null,
        gender: user.data_profile?.gender ?? "",
        address: user.data_profile?.address ?? "",
        facebook: user.data_profile?.facebook ?? "",
        instagram: user.data_profile?.instagram ?? "",
        youtube: user.data_profile?.youtube ?? "",
        tiktok: user.data_profile?.tiktok ?? "",
        created_at: user.data_profile?.created_at ?? null,
      },
    };
  };

  const login = async () => {
    if (!validateLogin()) return;

    loading.value = true;

    try {
      const res = await $api.post("/auth/login", {
        email: email.value,
        password: password.value,
      });

      saveSession.saveSession({
        access_token: res.access_token.access_token,
        expires_at: res.access_token.expires_at,
      });

      const mappedUser = mapUserResponse(res.user);
      userStore.setUser(mappedUser);

      toastStore.handleShowToast({
        isShow: true,
        message: "Login successfully!",
        timer: 3000,
        type: "success",
      });

      router.push("/home");
    } catch (e) {
      errorMsg.value = "Invalid email or password";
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

  const isLoggedIn = computed(() => !!userStore.user);

  return {
    ...toRefs({ loading }),
    user,
    token,
    firstname,
    lastname,
    email,
    password,
    confirmPassword,
    username,
    errorMsg,
    errors,
    isLoggedIn,
    register,
    login,
    logout,
  };
}
