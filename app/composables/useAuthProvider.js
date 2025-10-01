// composables/useAuthProvider.js
import { useSession } from "~/composables/useSession";

export const useAuthProvider = () => {
  const { $firebase, $firebaseProviders, $firebaseAuthFx, $api$ } =
    useNuxtApp();
  const { saveSession, clearSession } = useSession();

  const loading = reactive({
    google: false,
    facebook: false,
    apple: false,
    exchange: false,
    logout: false,
  });
  const error = ref(null);
  const resetError = () => {
    error.value = null;
  };

  // Tukar Firebase ID Token -> App Token (kalau backend tersedia)
  const exchangeFirebaseToAppToken = async () => {
    loading.exchange = true;
    try {
      const user = $firebase.auth.currentUser;
      if (!user) return false;
      const idToken = await user.getIdToken(true);
      const res = await $api$.post({
        url: "/auth/firebase",
        body: { idToken },
      }); // { token, user, ttlMs? }
      const { token, user: userData, ttlMs } = res || {};
      if (token && userData) {
        saveSession({ tokenValue: token, userData, ttlMs });
        return true;
      }
      return false;
    } catch {
      return false;
    } finally {
      loading.exchange = false;
    }
  };

  const loginWithGoogle = async () => {
    resetError();
    loading.google = true;
    try {
      await $firebaseAuthFx.signInWithProvider({
        provider: $firebaseProviders.googleProvider,
      });
      const exchanged = await exchangeFirebaseToAppToken();
      if (!exchanged) {
        const u = $firebase.auth.currentUser;
        const idToken = await u.getIdToken();
        saveSession({
          tokenValue: idToken,
          userData: {
            id: u.uid,
            email: u.email || "",
            name: u.displayName || "",
            avatarUrl: u.photoURL || null,
          },
          ttlMs: 55 * 60 * 1000,
        });
      }
    } catch (e) {
      error.value = e?.message || "Login Google gagal";
      throw e;
    } finally {
      loading.google = false;
    }
  };

  const loginWithFacebook = async () => {
    resetError();
    loading.facebook = true;
    try {
      await $firebaseAuthFx.signInWithProvider({
        provider: $firebaseProviders.facebookProvider,
      });
      const exchanged = await exchangeFirebaseToAppToken();
      if (!exchanged) {
        const u = $firebase.auth.currentUser;
        const idToken = await u.getIdToken();
        saveSession({
          tokenValue: idToken,
          userData: {
            id: u.uid,
            email: u.email || "",
            name: u.displayName || "",
            avatarUrl: u.photoURL || null,
          },
          ttlMs: 55 * 60 * 1000,
        });
      }
    } catch (e) {
      error.value = e?.message || "Login Facebook gagal";
      throw e;
    } finally {
      loading.facebook = false;
    }
  };

  const loginWithApple = async () => {
    resetError();
    loading.apple = true;
    try {
      await $firebaseAuthFx.signInWithProvider({
        provider: $firebaseProviders.appleProvider,
      });
      const exchanged = await exchangeFirebaseToAppToken();
      if (!exchanged) {
        const u = $firebase.auth.currentUser;
        const idToken = await u.getIdToken();
        saveSession({
          tokenValue: idToken,
          userData: {
            id: u.uid,
            email: u.email || "",
            name: u.displayName || "",
            avatarUrl: u.photoURL || null,
          },
          ttlMs: 55 * 60 * 1000,
        });
      }
    } catch (e) {
      error.value = e?.message || "Login Apple gagal";
      throw e;
    } finally {
      loading.apple = false;
    }
  };

  const logoutProvider = async () => {
    resetError();
    loading.logout = true;
    try {
      await $firebaseAuthFx.signOutFirebase();
      clearSession();
    } catch (e) {
      error.value = e?.message || "Gagal keluar";
      throw e;
    } finally {
      loading.logout = false;
    }
  };

  return {
    // state
    loading,
    error,
    resetError,
    // actions
    loginWithGoogle,
    loginWithFacebook,
    loginWithApple,
    exchangeFirebaseToAppToken,
    logoutProvider,
  };
};
