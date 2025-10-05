<template>
  <ClientOnly>
    <section class="grid grid-cols-3 gap-5 min-h-screen">
      <div class="col-span-1 relative" data-aos="fade-up">
        <PageProfilePhotoSection />
      </div>
      <div class="col-span-2" data-aos="fade-up">
        <PageProfilePersonalSection />
      </div>
    </section>
    <GlobalModalLoading v-if="user.loading.value" />
  </ClientOnly>
</template>

<script setup>
import { onMounted } from "vue";
import { useUser } from "../composables/useUser";

const user = useUser();

onMounted(() => {
  user.getMe();
});

definePageMeta({
  layout: "dashboard",
  requiresAuth: true,
});
</script>

<style lang="scss" scoped></style>
