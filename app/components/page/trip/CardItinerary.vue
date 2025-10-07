<template>
  <div
    @click="$router.push(`/trip-management/${id}`)"
    class="relative overflow-hidden rounded-2xl w-full h-[300px] group"
  >
    <!-- Gambar -->
    <NuxtImg
      :src="image"
      alt="destination"
      class="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
    />

    <!-- Overlay gradien bawah -->
    <div
      class="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent"
    ></div>

    <!-- Konten teks -->
    <div class="absolute bottom-0 left-0 right-0 p-4 text-white">
      <h3 class="font-semibold text-lg">{{ title }}</h3>
      <p class="text-sm text-white/90 mt-1">
        {{ days }} days • {{ travelers }} travelers • Rp{{ price }}
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps({
  image: {
    type: String,
    required: true,
    default: "/images/home/hero-image.webp",
  },
  title: { type: String, default: "Holiday to Bali" },
  days: { type: Number, default: 2 },
  travelers: { type: Number, default: 2 },
  price: { type: String, default: "10.000.000" },
  id: { type: String, default: "1" },
});
</script>
