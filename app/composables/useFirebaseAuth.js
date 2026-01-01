import { getFirebaseAuth } from "@/utils/firebase.client";
import { useSession } from "./useSession";
import { useUserStore } from "../stores/user";
import { useRouter } from "vue-router";

const loadingFirebaseAuth = ref(false);

export const useFirebaseAuth = () => {
  const { $auth, $api } = useNuxtApp();
  const saveSession = useSession();
  const userStore = useUserStore();
  const router = useRouter();
  const error = ref("");

  const isMobile = () => {
    const ua = navigator.userAgent || "";
    return /Android|iPhone|iPad|iPod/i.test(ua);
  };

  const loginWithGoogle = async () => {
    loadingFirebaseAuth.value = true;
    error.value = "";

    try {
      const auth = await getFirebaseAuth();

      const { GoogleAuthProvider, signInWithPopup, signInWithRedirect } =
        await import("firebase/auth");

      const provider = new GoogleAuthProvider();

      let result;
      if (isMobile()) {
        await signInWithRedirect(auth, provider);
        return;
      } else {
        result = await signInWithPopup(auth, provider);
      }

      const user = result.user;

      const res = await $api.post("/auth/firebase", {
        firebase_uid: user.uid,
      });

      saveSession.saveSession({
        access_token: res.access_token.access_token,
        expires_at: res.access_token.expires_at,
      });

      userStore.setUser(res.user);
      router.push("/home");
    } catch (err) {
      console.error("Login Google failed:", err);
      if (err?.code === "auth/popup-closed-by-user") {
        error.value = "Maaf, proses login dibatalkan. Silakan coba lagi.";
      } else if (err?.code === "auth/cancelled-popup-request") {
        error.value = "Terjadi konflik dengan popup lain. Silakan coba lagi.";
      } else {
        error.value = err?.message || "Terjadi kesalahan. Silakan coba lagi.";
      }
    } finally {
      loadingFirebaseAuth.value = false;
    }
  };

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
