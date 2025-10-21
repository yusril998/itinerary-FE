<template>
  <ClientOnly>
    <section class="grid grid-cols-3 gap-5 min-h-screen">
      <div class="col-span-1 relative" data-aos="fade-up">
        <PageProfilePhotoSection />
      </div>
      <div class="col-span-2 flex flex-col gap-5 bg-white" data-aos="fade-up">
        <PageProfilePersonalSection />
        <hr class="text-outline mx-6" />
        <PageProfileSocialMediaSection />
      </div>
    </section>

    <GlobalModalLoading v-if="user.loading.value" />
  </ClientOnly>
</template>

<script setup>
import { onMounted } from "vue";
import { useUser } from "../composables/useUser";

const user = useUser();
console.log(user);

onMounted(() => {
  user.getMe();
});

definePageMeta({
  layout: "dashboard",
  requiresAuth: true,
});

useHead({
  title: "YourPacker | Profile",
});
</script>

<style lang="scss" scoped></style>
