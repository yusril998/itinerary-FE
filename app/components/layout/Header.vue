<template>
  <header
    class="flex items-center justify-between p-5 md:border-b border-[#E5E6E6] bg-white"
  >
    <!-- Logo -->
    <div class="flex items-center justify-between relative" v-if="isShowLogo">
      <NuxtImg
        src="/images/icons/logo.webp"
        class="transition-all duration-300 w-[175px] cursor-pointer"
        alt="Logo"
        width="175"
        height="auto"
        @click="$router.push('/')"
      />
    </div>

    <h1
      class="text-base font-montserrat md:text-[20px] font-semibold capitalize flex items-center gap-3"
    >
      <span v-if="backLink" class="flex-none flex items-center">
        <button @click="goBack" class="cursor-pointer">
          <UiIcon :icon="ArrowLeft01Icon" size="24" />
        </button>
      </span>
      {{ title }}
    </h1>

    <!-- No Profile Dropdown -->
  </header>
</template>

<script setup>
import { computed } from "vue";
import { useRoute, useRouter } from "vue-router";
import { ArrowLeft01Icon } from "@hugeicons/core-free-icons";

const route = useRoute();
const router = useRouter();

const backLinkMeta = computed(() => route.meta?.backLink);

const props = defineProps({
  isShowLogo: {
    type: Boolean,
    default: false,
  },
});

const startCase = (s = "") =>
  s.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());

const title = computed(() => {
  return route.meta?.headerTitle || startCase(String(route.name || ""));
});

const backLink = computed(() => {
  return route.meta?.backLink || "";
});

function goBack() {
  const meta = backLinkMeta.value;

  if (typeof meta === "function") {
    meta();
    return;
  }

  if (typeof meta === "string") {
    router.push(meta);
    return;
  }

  if (meta === true) {
    if (window.history.length > 1) {
      router.back();
    } else {
      router.push("/");
    }
  }
}
</script>

<style scoped></style>
