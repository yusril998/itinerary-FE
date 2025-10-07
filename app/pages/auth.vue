<template>
  <section class="p-5 md:p-10 flex items-center min-h-screen justify-center">
    <div class="grid grid-cols-1 lg:grid-cols-2">
      <PageAuthRegisterForm v-if="$route.query.register" />
      <PageAuthLoginForm v-else />
      <img
        src="/images/auth/auth-image.webp"
        class="w-[620px] md:block hidden object-contain max-h-[769px]"
        alt=""
      />
    </div>
  </section>

  <ModalLoading
    v-if="auth.loading.value || firebaseAuth.loadingFirebaseAuth.value"
  />
</template>

<script setup>
import ModalLoading from "~/components/global/ModalLoading.vue";
import { useAuth } from "~/composables/useAuth";
import { useFirebaseAuth } from "../composables/useFirebaseAuth";
import { definePageMeta } from "#imports";

definePageMeta({ layout: "blank" });
useHead({
  title: "YourPacker | Authentications",
});

const auth = useAuth(); // semua state & actions sudah siap dipakai
const firebaseAuth = useFirebaseAuth();
</script>
