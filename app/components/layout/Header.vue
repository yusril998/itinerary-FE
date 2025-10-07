<template>
  <header
    class="flex items-center justify-between p-6 border-b border-[#E5E6E6] bg-white relative"
  >
    <!-- Judul halaman -->
    <h1
      class="text-[14px] font-montserrat md:text-[20px] font-semibold capitalize"
    >
      {{ title }}
    </h1>

    <!-- Dropdown Profil -->
    <div class="relative md:block hidden">
      <button
        class="flex items-center gap-3 px-3 py-2 rounded-lg border border-transparent hover:border-[#E5E6E6] hover:bg-gray-50 transition"
        @click="toggle"
      >
        <img
          v-if="user?.user?.profile?.photo"
          :src="user?.user?.profile?.photo"
          alt="Profile"
          class="w-8 h-8 rounded-full object-cover"
        />
        <img
          v-else
          src="/images/auth/auth-image.webp"
          alt="Profile"
          class="w-8 h-8 rounded-full object-cover"
        />
        <span class="text-sm font-medium text-gray-700">{{
          user?.user?.name
        }}</span>
        <svg
          class="w-4 h-4 text-gray-500 transition-transform"
          :class="{ 'rotate-180': open }"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          viewBox="0 0 24 24"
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
          class="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-100 overflow-hidden z-50"
        >
          <NuxtLink
            to="/profile"
            class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
          >
            Profile
          </NuxtLink>

          <button
            class="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50"
            @click="logout"
          >
            Logout
          </button>
        </div>
      </transition>
    </div>
  </header>
</template>

<script setup>
import { ref } from "vue";
import { useAuth } from "../../composables/useAuth";
import { useUserStore } from "../../stores/user";
import { useRoute } from "vue-router";

const auth = useAuth();
const user = useUserStore();
const route = useRoute();

const open = ref(false);
const toggle = () => (open.value = !open.value);

// util fallback: ubah 'trip-management-id' → 'Trip Management Id'
const startCase = (s = "") =>
  s.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());

const title = computed(() => {
  return route.meta?.headerTitle || startCase(String(route.name || ""));
});
function logout() {
  // contoh handler logout
  auth.logout();
  open.value = false;
}
</script>

<style scoped>
/* Tambahan opsional agar klik luar menutup dropdown */
</style>
