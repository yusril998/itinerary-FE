<template>
  <section class="flex flex-col items-center justify-center">
    <NuxtImg
      src="/images/trip/empty-state.webp"
      class="object-cover"
      :width="width"
      :height="height"
      alt="Empty State"
      loading="lazy"
      format="webp"
    />

    <h1 class="text-m-regular text-center text-on-surface mt-3">
      {{ text }}
    </h1>

    <div class="my-6">
      <slot />
    </div>
  </section>
</template>

<script setup>
defineProps({
  text: {
    Type: String,
    default: "No travel plans yet. 🛫",
  },
  width: {
    Type: String,
    default: "180px",
  },
  height: {
    Type: String,
    default: "180px",
  },
});
</script>
