<template>
  <ClientOnly>
    <section class="grid grid-cols-1 md:grid-cols-3 gap-5 min-h-screen">
      <div class="col-span-1 relative" data-aos="fade-up">
        <PageProfilePhotoSection />
      </div>
      <div
        class="col-span-2 flex flex-col gap-5 rounded-3xl bg-white mb-5"
        data-aos="fade-up"
      >
        <div class="">
          <div
            class="flex p-0 md:p-6 pb-4 border-b border-b-outline items-center justify-between"
          >
            <div class="text-base md:text-xl font-montserrat font-semibold">
              Profile Information
            </div>
          </div>
          <PageProfilePersonalSection />
        </div>
        <hr class="text-outline mx-0 md:mx-6" />
        <PageProfileSocialMediaSection />

        <div class="flex justify-center md:justify-end p-5 pt-0">
          <UiButton
            @click="user.editUser"
            :button-type="'primary'"
            text="Save changes"
            class="w-40"
          />
        </div>
      </div>
    </section>

    <GlobalModalLoading v-if="user.loading.value" />
  </ClientOnly>
</template>

<script setup>
import { onMounted } from "vue";
import { useUser } from "../composables/useUser";
import { Edit02Icon } from "@hugeicons/core-free-icons";

const user = useUser();

onMounted(() => {
  user.getMe();
});

definePageMeta({
  layout: "dashboard",
  requiresAuth: true,
  headerTitle: "My Account",
});

useHead({
  title: "YourPacker | My Account",
});
</script>

<style lang="scss" scoped></style>
