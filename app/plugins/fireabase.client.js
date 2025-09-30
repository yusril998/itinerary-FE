// plugins/firebase.client.js
import { initializeApp } from "firebase/app";
import {
  getAuth,
  setPersistence,
  browserLocalPersistence,
  onAuthStateChanged,
  GoogleAuthProvider,
  FacebookAuthProvider,
  OAuthProvider,
  signInWithPopup,
  signInWithRedirect,
  getRedirectResult,
  signOut,
} from "firebase/auth";
import { useAuthStore } from "~/stores/auth";

const shouldUseRedirect = () => {
  const ua = navigator.userAgent || "";
  const isMobile = /Android|iPhone|iPad|iPod/i.test(ua);
  const isIOS = /iPhone|iPad|iPod/i.test(ua);
  const isSafari = /^((?!chrome|android).)*safari/i.test(ua);
  return isMobile || (isIOS && isSafari);
};

export default defineNuxtPlugin(async () => {
  // 1) Init Firebase
  const firebaseConfig = {
    apiKey: import.meta.env.VITE_FIREBASE_APIKEY,
    authDomain: import.meta.env.VITE_FIREBASE_AUTHDOMAIN,
    projectId: import.meta.env.VITE_FIREBASE_PROJECTID,
    storageBucket: import.meta.env.VITE_FIREBASE_STORAGEBUCKET,
    messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGINGSENDERID,
    appId: import.meta.env.VITE_FIREBASE_APPID,
  };
  const app = initializeApp(firebaseConfig);
  const auth = getAuth(app);
  await setPersistence(auth, browserLocalPersistence);

  // 2) Providers
  const googleProvider = new GoogleAuthProvider();
  googleProvider.setCustomParameters({ prompt: "select_account" });

  const facebookProvider = new FacebookAuthProvider();
  facebookProvider.addScope("email");

  const appleProvider = new OAuthProvider("apple.com");
  appleProvider.addScope("email");
  appleProvider.addScope("name");

  // 3) Sinkron user → Pinia
  const authStore = useAuthStore();
  onAuthStateChanged(auth, async (firebaseUser) => {
    if (!firebaseUser) {
      authStore.logout();
      return;
    }
    const idToken = await firebaseUser.getIdToken();
    authStore.setAuth({
      tokenValue: idToken,
      userData: {
        id: firebaseUser.uid,
        email: firebaseUser.email || "",
        name: firebaseUser.displayName || "",
        avatarUrl: firebaseUser.photoURL || null,
      },
      ttlMs: 55 * 60 * 1000, // opsional: refresh sebelum ~1 jam
    });
  });

  // 4) Handle hasil redirect (mobile/Safari)
  try {
    await getRedirectResult(auth);
  } catch {
    /* noop */
  }

  // 5) Helper login/logout generik (dipakai composable)
  const signInWithProvider = async ({ provider }) => {
    if (shouldUseRedirect()) {
      await signInWithRedirect(auth, provider);
      return;
    }
    await signInWithPopup(auth, provider);
  };

  const signOutFirebase = async () => {
    await signOut(auth);
    authStore.logout();
  };

  // Expose ke Nuxt app
  return {
    provide: {
      firebase: { app, auth },
      firebaseProviders: { googleProvider, facebookProvider, appleProvider },
      firebaseAuthFx: {
        signInWithProvider,
        signOutFirebase,
        shouldUseRedirect,
      },
    },
  };
});
