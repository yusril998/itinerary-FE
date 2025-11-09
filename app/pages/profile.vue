<template>
  <ClientOnly>
    <section class="grid grid-cols-3 gap-5 min-h-screen">
      <div class="col-span-1 relative" data-aos="fade-up">
        <PageProfilePhotoSection />
      </div>
      <div
        class="col-span-2 flex flex-col gap-5 rounded-3xl bg-white"
        data-aos="fade-up"
      >
        <div class="">
          <div
            class="flex p-6 border-b border-b-outline items-center justify-between"
          >
            <div class="text-heading-s font-montserrat font-semibold">
              Profile Information
            </div>
          </div>
          <PageProfilePersonalSection />
        </div>
        <hr class="text-outline mx-6" />
        <PageProfileSocialMediaSection />
      </div>
    </section>
    <div
      class="w-full min-h-[88px] bg-white my-5 flex items-center justify-end px-7 rounded-lg"
    >
      <UiButton
        @click="user.editUser"
        :button-type="'primary'"
        text="Save changes"
      />
    </div>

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
});

useHead({
  title: "YourPacker | Profile",
});
</script>

<style lang="scss" scoped></style>
