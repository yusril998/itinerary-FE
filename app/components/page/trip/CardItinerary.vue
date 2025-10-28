<template>
  <div
    @click="$router.push(`/trip-management/${id}`)"
    class="relative overflow-hidden rounded-2xl w-full aspect-[3/2] group"
  >
    <NuxtImg
      :src="resolvedThumbnail"
      alt="destination"
      class="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
    />

    <div
      class="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent"
    ></div>

    <div class="absolute bottom-0 left-0 right-0 p-4 text-white">
      <h3 class="font-semibold text-lg">{{ title }}</h3>
      <p class="text-sm text-white/90 mt-1">
        {{ days }} days • {{ travelers }} travelers • Rp{{
          formatNumber(price)
        }}
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { formatNumber } from "@/utils/format";
const props = defineProps({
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

const resolvedThumbnail = ref("");

watchEffect(async () => {
  try {
    const res = await $fetch<
      | { error: string }
      | {
          query: string;
          image: string | null;
          photographer: string | null;
          source_url: string | null;
        }
    >(`/api/unsplash?query=${encodeURIComponent(props.title)}`);

    if ("image" in res && res.image) {
      resolvedThumbnail.value = res.image;
    } else {
      resolvedThumbnail.value = props.image;
    }
  } catch (e) {
    console.error("Gagal memuat gambar Unsplash:", e);
    resolvedThumbnail.value = props.image;
  }
});
</script>
