// plugins/firebase.client.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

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
  const appFire = initializeApp(firebaseConfig);
  const auth = getAuth(appFire);

  const { getRemoteConfig, fetchAndActivate } = await import(
    "firebase/remote-config"
  );
  const remoteConfig = getRemoteConfig(appFire);

  remoteConfig.settings = {
    minimumFetchIntervalMillis: 0,
    fetchTimeoutMillis: 10000,
  };

  remoteConfig.defaultConfig = {
    welcome_message: "Default",
  };

  fetchAndActivate(remoteConfig)
    .then(() => {
      console.log("✅ Remote Config activated");
    })
    .catch((error) => {
      console.error("❌ Remote Config activation failed:", error);
    });

  return {
    provide: {
      remoteConfig,
      auth,
    },
  };
});
