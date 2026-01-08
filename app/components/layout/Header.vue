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

    <!-- Dropdown Profil -->
    <div
      v-if="!hideProfileDropdown"
      class="relative"
      v-click-outside="{ handler: close, esc: true }"
    >
      <button
        class="flex items-center gap-3 px-0 md:px-3 rounded-lg border border-transparent hover:border-[#E5E6E6] hover:bg-gray-50 transition"
        @click="toggle"
        :aria-expanded="open ? 'true' : 'false'"
        aria-haspopup="menu"
      >
        <!-- Avatar kecil -->
        <NuxtImg
          v-if="user?.user?.profile?.photo"
          :src="user.user.profile.photo"
          alt="Profile"
          class="size-11 rounded-full object-cover"
          width="44"
          height="44"
        />
        <NuxtImg
          v-else
          src="/images/auth/auth-image.webp"
          alt="Profile"
          class="size-11 rounded-full object-cover"
          width="44"
          height="44"
        />

        <span class="text-m font-medium text-gray-700 hidden md:inline">
          {{ user?.user?.name }}
        </span>

        <svg
          class="w-4 h-4 text-gray-500 transition-transform hidden md:inline"
          :class="{ 'rotate-180': open }"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            d="M6 9l6 6 6-6"
          />
        </svg>
      </button>

      <!-- Dropdown Menu -->
      <transition
        enter-active-class="transition ease-out duration-150"
        enter-from-class="opacity-0 translate-y-1"
        enter-to-class="opacity-100 translate-y-0"
        leave-active-class="transition ease-in duration-100"
        leave-from-class="opacity-100 translate-y-0"
        leave-to-class="opacity-0 translate-y-1"
      >
        <div
          v-if="open"
          class="absolute right-0 mt-2 w-[320px] p-2 bg-white rounded-lg shadow-lg border border-gray-100 overflow-hidden z-50"
          role="menu"
        >
          <div
            class="p-4 mb-4 bg-surface-tint rounded-[16px] flex items-center justify-center gap-5"
          >
            <!-- Avatar besar -->
            <NuxtImg
              v-if="user?.user?.profile?.photo"
              :src="user.user.profile.photo"
              alt="Profile"
              class="size-[60px] rounded-full object-cover"
              width="60"
              height="60"
            />
            <NuxtImg
              v-else
              src="/images/auth/auth-image.webp"
              alt="Profile"
              class="size-[60px] rounded-full object-cover"
              width="60"
              height="60"
            />

            <div class="space-y-1">
              <h1 class="text-heading-xs fontmontserrat font-semibold">
                {{ user?.user?.name }}
              </h1>
              <p class="text-s text-on-surface-variant">
                {{ user?.user?.email }}
              </p>
            </div>
          </div>

          <div class="mx-[16px]">
            <NuxtLink
              to="/trip-management"
              class="flex items-center gap-3 mb-4"
              @click="close"
            >
              <UiIcon :icon="PlusSignIcon" size="22" />
              <h1 class="text-s font-montserrat">New trip</h1>
            </NuxtLink>

            <NuxtLink
              to="/home"
              class="flex items-center gap-3 mb-4"
              @click="close"
            >
              <UiIcon :icon="Location01Icon" size="22" />
              <h1 class="text-s font-montserrat">My trip</h1>
            </NuxtLink>

            <NuxtLink
              to="/profile"
              class="flex items-center gap-3 mb-4"
              @click="close"
            >
              <UiIcon :icon="Settings01Icon" size="22" />
              <h1 class="text-s font-montserrat">Account settings</h1>
            </NuxtLink>
          </div>

          <hr class="mb-4 text-outline" />

          <div class="mx-[16px]">
            <div
              @click="showPrivacyPolicy = true"
              class="flex items-center gap-3 mb-4 cursor-pointer"
            >
              <UiIcon :icon="Shield02Icon" size="22" />
              <h1 class="text-s font-montserrat">Privacy policy</h1>
            </div>

            <div
              @click="showTermsOfService = true"
              class="flex items-center gap-3 mb-4 cursor-pointer"
            >
              <UiIcon :icon="File01Icon" size="22" />
              <h1 class="text-s font-montserrat">Term & condition</h1>
            </div>
          </div>

          <hr class="mb-4 text-outline" />

          <div class="mx-[16px]">
            <div
              @click="logout"
              class="flex items-center cursor-pointer gap-3 mb-4"
            >
              <UiIcon :icon="Logout02Icon" class="text-danger" size="22" />
              <h1 class="text-s font-montserrat text-danger">Sign out</h1>
            </div>
          </div>
        </div>
      </transition>

      <PagePrivacyPolicy v-model="showPrivacyPolicy" />
      <PageTermsOfService v-model="showTermsOfService" />
    </div>
  </header>
</template>

<script setup>
import { ref, computed, watch } from "vue";
import { useAuth } from "../../composables/useAuth";
import { useUserStore } from "../../stores/user";
import { useRoute, useRouter } from "vue-router";
import {
  PlusSignIcon,
  Location01Icon,
  Settings01Icon,
  Shield02Icon,
  File01Icon,
  Logout02Icon,
  ArrowLeft01Icon,
} from "@hugeicons/core-free-icons";

const auth = useAuth();
const user = useUserStore();
const route = useRoute();
const router = useRouter();
const isMobile = ref(false);
const showPrivacyPolicy = ref(false);
const showTermsOfService = ref(false);

const backLinkMeta = computed(() => route.meta?.backLink);

const props = defineProps({
  isShowLogo: {
    type: Boolean,
    default: false,
  },
});

const open = ref(false);
const toggle = () => (open.value = !open.value);
const close = () => (open.value = false);
const checkMobile = () => {
  isMobile.value = window.innerWidth < 768;
};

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

function logout() {
  auth.logout();
  close();
}

watch(
  () => route.fullPath,
  () => close()
);

onMounted(() => {
  checkMobile();
  window.addEventListener("resize", checkMobile);
});

onUnmounted(() => {
  window.removeEventListener("resize", checkMobile);
});

const hideProfileDropdown = computed(() => {
  return route.path === "/profile" && isMobile.value;
});
</script>

<style scoped></style>
