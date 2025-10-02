<template>
  <section class="p-10 flex items-center min-h-screen justify-center">
    <div class="grid grid-cols-1 lg:grid-cols-2">
      <!-- LEFT: form -->
      <PageAuthRegisterForm v-if="$route.query.register" />
      <PageAuthLoginForm v-else />
      <img
        src="/images/auth/auth-image.webp"
        class="w-[620px] object-contain max-h-[769px]"
        alt=""
      />
    </div>
  </section>
</template>

<script setup>
import { ref, computed } from "vue";
import { definePageMeta } from "~~/node_modules/nuxt/dist/pages/runtime/composables";

const form = ref({
  firstName: "",
  lastName: "",
  email: "",
  password: "",
});
const showPassword = ref(false);

const isValid = computed(
  () =>
    form.value.firstName &&
    form.value.lastName &&
    /\S+@\S+\.\S+/.test(form.value.email) &&
    (form.value.password?.length || 0) >= 8
);

function onSubmit() {
  // TODO: ganti dengan action sebenarnya (mis. panggil API / Firebase)
  alert(
    `Registered: ${form.value.firstName} ${form.value.lastName} <${form.value.email}>`
  );
}

definePageMeta({
  layout: "blank",
});
</script>
