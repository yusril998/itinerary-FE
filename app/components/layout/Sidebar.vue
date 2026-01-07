<template>
  <div
    ref="sidebarRef"
    id="sidebar"
    :class="[
      'bg-white flex flex-col transition-all duration-300 border border-r border-outline h-screen relative z-1',
      isOpen ? 'w-[240px]' : 'w-[80px]',
    ]"
  >
    <!-- Logo + Toggle -->
    <div
      class="flex items-center justify-between mt-3 mb-6 relative"
      :class="isOpen ? 'p-6' : 'p-4'"
    >
      <NuxtImg
        :src="
          isOpen ? '/images/icons/logo.webp' : '/images/icons/logo-small.webp'
        "
        class="transition-all duration-300 object-contain mx-auto cursor-pointer"
        :class="[
          isOpen ? 'max-w-[175px]' : 'max-w-[40px]',
          isOpen ? 'opacity-100 scale-100' : 'opacity-100 scale-90',
        ]"
        alt="Logo"
        width="175"
        height="auto"
        @click="$router.push('/')"
      />
    </div>

    <button
      class="absolute z-1 -right-4 top-16 w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-200 transition bg-white border border-outline cursor-pointer"
      @click="isOpen = !isOpen"
    >
      <UiIcon
        :icon="isOpen ? ArrowLeft01Icon : ArrowRight01Icon"
        size="20"
        class="transition-transform duration-300"
      />
    </button>

    <!-- Title -->

    <div class="flex flex-col justify-between flex-1 mb-5">
      <!-- Menu Utama -->
      <ul class="px-2">
        <li
          v-for="(item, index) in listMenu"
          :key="index"
          class="group px-2 py-[5px] mb-1 cursor-pointer rounded-[10px] transition-colors duration-200 flex items-center"
          :class="[
            isActive(item.url)
              ? 'bg-primary-surface text-primary'
              : 'text-on-surface-variant hover:bg-primary-surface hover:text-primary',
            isOpen ? 'gap-2' : 'justify-center',
          ]"
          @click="router.push(item.url)"
        >
          <div
            class="w-9 h-9 flex items-center justify-center rounded-[6px] transition-colors duration-200"
            :class="
              isActive(item.url) ? 'text-primary' : 'text-on-surface-variant'
            "
          >
            <UiIcon :icon="item.icon" size="22" />
          </div>

          <span
            v-show="isOpen"
            class="font-mons leading-tight whitespace-nowrap transition-all duration-300 overflow-hidden text-sm"
            :class="isActive(item.url) ? 'font-bold' : 'font-normal'"
          >
            {{ item.name }}
          </span>
        </li>
      </ul>

      <div
        class="bg-primary-surface rounded-[14px] p-4 mx-4 transition-all absolute bottom-5"
        v-show="delayedOpen && !isActive('/trip-management')"
        :class="isOpen ? 'opacity-100 scale-100' : 'opacity-0 scale-95'"
      >
        <div
          class="w-8 h-8 rounded-lg border border-primary flex items-center justify-center"
        >
          <UiIcon :icon="AiBrain02Icon" size="15" />
        </div>
        <div class="font-semibold text-sm mt-2">Let’s Build Your Plan!</div>
        <div class="text-xs text-on-surface-variant mt-1">
          Pick places, set the vibe, and shape your trip the fun way.
        </div>
        <UiButton
          button-type="primary"
          size="small"
          :icon="SparklesIcon"
          :icon-position="'left'"
          text="Create Itinerary"
          customClass="w-full mt-3"
          @click="$router.push(`/trip-management?action=create`)"
        />
      </div>

      <div
        class="w-12 h-12 rounded-full bg-primary text-white flex items-center justify-center mx-auto cursor-pointer transition-all duration-300"
        v-show="!delayedOpen && !isActive('/trip-management')"
        :class="!isOpen ? 'opacity-100 scale-100' : 'opacity-0 scale-90'"
      >
        <UiIcon
          :icon="SparklesIcon"
          size="20"
          class="transition-transform duration-300"
        />
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from "vue";
import { useRoute, useRouter } from "vue-router";
import {
  Home12Icon,
  Calendar03Icon,
  // TrafficLightIcon,
  ShoppingBag01Icon,
  AiBrain02Icon,
  SparklesIcon,
  ArrowLeft01Icon,
  ArrowRight01Icon,
} from "@hugeicons/core-free-icons";

const isOpen = ref(true);
const delayedOpen = ref(true);
const route = useRoute();
const router = useRouter();

const listMenu = ref([
  { name: "Home", url: "/home", icon: Home12Icon },
  { name: "Trip Management", url: "/trip-management", icon: ShoppingBag01Icon },
  { name: "Calendar", url: "/calendar", icon: Calendar03Icon },
  // { name: "World Traffic", url: "/world-traffic", icon: TrafficLightIcon },
]);

const isActive = (url) => {
  const cur = route.path.replace(/\/+$/, "") || "/";
  const base = url.replace(/\/+$/, "") || "/";
  return cur === base || cur.startsWith(base + "/");
};

const sidebarRef = ref(null);
let observer;

onMounted(() => {
  if (!sidebarRef.value) return;

  observer = new ResizeObserver((entries) => {
    const width = entries[0].contentRect.width;
    document.documentElement.style.setProperty("--sidebar-width", `${width}px`);
  });

  observer.observe(sidebarRef.value);
});

onBeforeUnmount(() => {
  observer?.disconnect();
});

watch(isOpen, (val) => {
  setTimeout(() => {
    delayedOpen.value = val;
  }, 500);
});
</script>
