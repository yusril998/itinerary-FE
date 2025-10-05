import {
  GoogleAuthProvider,
  FacebookAuthProvider,
  signInWithPopup,
  signInWithRedirect,
} from "firebase/auth";
import { useSession } from "./useSession";
import { useUserStore } from "../stores/user";
import { useRouter } from "vue-router";

// Global State
const loadingFirebaseAuth = ref(false);

export const useFirebaseAuth = () => {
  const { $auth, $api } = useNuxtApp();
  const saveSession = useSession();
  const userStore = useUserStore();
  const router = useRouter();
  const error = ref(null);

  // deteksi redirect / popup
  const isMobile = () => {
    const ua = navigator.userAgent || "";
    return /Android|iPhone|iPad|iPod/i.test(ua);
  };

  /** 🔹 Login dengan Google */
  const loginWithGoogle = async () => {
    loadingFirebaseAuth.value = true;
    error.value = null;

    try {
      const provider = new GoogleAuthProvider();

      let result;
      if (isMobile()) {
        await signInWithRedirect($auth, provider);
        return;
      } else {
        result = await signInWithPopup($auth, provider);
      }

      const user = result.user;

      // kirim ke API backend kamu
      const res = await $api.post("/auth/firebase", {
        firebase_uid: user.uid,
      });

      saveSession.saveSession({
        access_token: res.access_token.access_token,
        expires_at: res.access_token.expires_at,
      });

      userStore.setUser(res.user);
      router.push("/profile");

      return res;
    } catch (err) {
      console.error("❌ Login Google failed:", err);
      error.value = err.message;
    } finally {
      loadingFirebaseAuth.value = false;
    }
  };

  /** 🔹 Login dengan Facebook */
  const loginWithFacebook = async () => {
    loadingFirebaseAuth.value = true;
    error.value = null;

    try {
      const provider = new FacebookAuthProvider();

      let result;
      if (isMobile()) {
        await signInWithRedirect($auth, provider);
        return;
      } else {
        result = await signInWithPopup($auth, provider);
      }

      const user = result.user;
      const token = await user.getIdToken();

      const res = await $fetch("/auth/firebase", {
        method: "POST",
        body: { firebase_uid: user.uid, id_token: token },
      });
      saveSession;
      console.log("✅ Login Facebook success:", res);
      return res;
    } catch (err) {
      console.error("❌ Login Facebook failed:", err);
      error.value = err.message;
    } finally {
      loadingFirebaseAuth.value = false;
    }
  };

  return {
    loadingFirebaseAuth,
    error,
    loginWithGoogle,
    loginWithFacebook,
  };
};
