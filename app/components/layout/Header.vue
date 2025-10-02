<template>
  <header
    class="flex items-center justify-between p-6 border-b border-[#E5E6E6] bg-white"
  >
    <h1 class="heading-s font-semibold capitalize">
      {{ $route.name.split("-").join(" ") }}
    </h1>
  </header>
</template>

<script setup></script>

<style lang="scss" scoped></style>
