<template>
  <div
    :class="[
      'bg-white flex flex-col transition-all duration-300 border border-r border-outline h-screen',
      isOpen ? 'w-[280px]' : 'w-[80px]',
    ]"
  >
    <!-- Logo + Toggle -->
    <div class="flex items-center justify-between p-6 mt-3 mb-6 relative">
      <img
        src="/images/icons/logo.webp"
        class="transition-all duration-300"
        :class="[isOpen ? 'w-[200px] mx-auto' : 'w-[40px] mx-auto']"
        alt="Logo"
        @click="$router.push('/')"
      />
      <button
        class="absolute top-2 -right-3 w-6 h-6 flex items-center justify-center bg-primary text-white rounded-full shadow"
        @click="isOpen = !isOpen"
      >
        <Icon
          :name="isOpen ? 'mdi:chevron-left' : 'mdi:chevron-right'"
          size="16"
        />
      </button>
    </div>

    <!-- Title -->

    <div class="flex flex-col justify-between flex-1 mb-5">
      <!-- Menu Utama -->
      <ul class="px-2">
        <li
          v-for="(item, index) in listMenu"
          :key="index"
          class="group px-2 py-[5px] mb-1 cursor-pointer rounded-[10px] transition-colors duration-200 flex items-center"
          :class="[
            item.url === $route.fullPath
              ? 'bg-primary-surface text-primary'
              : 'text-on-surface-variant hover:bg-primary-surface hover:text-primary',
            isOpen ? 'gap-2' : 'justify-center',
          ]"
          @click="$router.push(item.url)"
        >
          <!-- Icon -->
          <div
            class="w-9 h-9 flex items-center text-on-surface-variant justify-center rounded-[6px] transition-colors duration-200"
            :class="[
              item.url === $route.fullPath
                ? ' text-primary'
                : ' text-on-surface-variant',
            ]"
          >
            <UiIcon :icon="item.icon" size="22" />
          </div>

          <!-- Text smooth -->
          <span
            v-show="isOpen"
            class="font-mons font-bold leading-tight whitespace-nowrap transition-all duration-300 overflow-hidden"
            :class="[
              item.url === $route.fullPath ? 'text-s-bold' : 'text-s-regular',
            ]"
          >
            {{ item.name }}
          </span>
        </li>
      </ul>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";
import {
  Home12Icon,
  Calendar04Icon,
  Globe02Icon,
  TrafficLightIcon,
} from "@hugeicons/core-free-icons";

const isOpen = ref(true);

const listMenu = ref([
  { name: "Home", url: "/home", icon: Home12Icon },
  {
    name: "Trip Management",
    url: "/trip-management",
    icon: Calendar04Icon,
  },
  { name: "Calendar", url: "/calendar", icon: Globe02Icon },
  {
    name: "World Traffic",
    url: "/world-traffic",
    icon: TrafficLightIcon,
  },
]);
</script>
