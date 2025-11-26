<template>
  <div
    class="fixed bottom-0 left-0 z-50 w-full h-[102px] bg-white border-t border-gray-200 dark:bg-gray-700 dark:border-gray-600"
  >
    <div class="grid h-full max-w-lg grid-cols-4 mx-auto font-medium">
      <NuxtLink
        :to="item.url"
        v-for="(item, index) in listMenu"
        :key="index"
        type="button"
        class="inline-flex flex-col gap-1 items-center relative justify-start pt-5 px-5 hover:bg-gray-50 dark:hover:bg-gray-800 group"
        :class="[
          item.url === $route.fullPath
            ? ' text-primary'
            : 'text-on-surface-variant hover:bg-primary-surface hover:text-primary',
        ]"
      >
        <UiIcon :icon="item.icon" size="24" />
        <span
          v-if="item.url === $route.fullPath"
          class="text-center leading-tight bottom-4 text-xs mt-1"
          >{{ item.name }}</span
        >
      </NuxtLink>
    </div>
  </div>
</template>

<script setup>
import {
  Home12Icon,
  Calendar04Icon,
  ShoppingBag01Icon,
  User02Icon,
} from "@hugeicons/core-free-icons";
const listMenu = ref([
  { name: "Home", url: "/home", icon: Home12Icon },
  {
    name: "Trip Management",
    url: "/trip-management",
    icon: ShoppingBag01Icon,
  },
  { name: "Calendar", url: "/calendar", icon: Calendar04Icon },
  {
    name: "Profile",
    url: "/profile",
    icon: User02Icon,
  },
]);
</script>

<style lang="scss" scoped></style>
