<template>
  <div
    @click="$router.push(`/trip-management/${id}`)"
    class="relative overflow-hidden rounded-2xl w-full aspect-[4/2] md:aspect-[3/2] group cursor-pointer"
  >
    <div
      v-if="isLoading"
      class="absolute inset-0 w-full h-full bg-gray-300 animate-pulse rounded-2xl"
    ></div>

    <NuxtImg
      v-show="!isLoading"
      :src="resolvedThumbnail"
      alt="destination"
      class="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
      @load="handleImageLoaded"
    />

    <div
      v-show="!isLoading"
      class="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent"
    ></div>

    <button
      @click.stop="handleDelete"
      class="absolute cursor-pointer top-3 right-3 bg-red-600 hover:bg-red-700 text-white text-xs px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"
    >
      <UiIcon :icon="Delete01Icon" size="20" />
    </button>

    <div
      v-show="!isLoading"
      class="absolute bottom-0 left-0 right-0 p-3 md:p-4 text-white"
    >
      <h3 class="font-semibold text-base md:text-lg line-clamp-2">
        {{ title }}
      </h3>
      <p class="text-xs md:text-sm text-white/90 mt-1">
        {{ days }} {{ days === 1 ? "day" : "days" }} • {{ travelers }}
        {{ travelers === 1 ? "traveler" : "travelers" }} • Rp{{
          formatNumber(price)
        }}
      </p>
    </div>
  </div>
</template>

<script setup>
import { ref, watchEffect } from "vue";
import { formatNumber } from "@/utils/format";
import { useItinerary } from "~/composables/useItinerary";
import { useToastStore } from "~/stores/toast";
import { Delete01Icon } from "@hugeicons/core-free-icons";

const props = defineProps({
  image: { type: String, default: "/images/home/hero-image.webp" },
  title: { type: String, default: "Holiday to Bali" },
  days: { type: Number, default: 2 },
  travelers: { type: Number, default: 2 },
  price: { type: String, default: "10.000.000" },
  id: { type: [String, Number], required: true },
});

const emit = defineEmits(["deleted"]);
const toastStore = useToastStore();

const { deleteItinerary } = useItinerary();

const resolvedThumbnail = ref(props.image);
const isLoading = ref(true);

// Handle delete
const handleDelete = async () => {
  const { isError, errorMessage } = await deleteItinerary(props.id);

  if (isError.value) {
    toastStore.handleShowToast({
      isShow: true,
      message: errorMessage.value || "Failed to delete itinerary",
      timer: 3000,
      type: "error",
    });
  } else {
    toastStore.handleShowToast({
      isShow: true,
      message: "Itinerary successfully deleted",
      timer: 3000,
      type: "success",
    });
    emit("deleted");
  }
};

const handleImageLoaded = () => {
  isLoading.value = false;
};

watchEffect(async () => {
  try {
    const res = await $fetch(
      `/api/unsplash?query=${encodeURIComponent(props.title)}`
    );

    resolvedThumbnail.value = res?.image || props.image;
  } catch (e) {
    console.error("Failed to load Unsplash:", e);
    resolvedThumbnail.value = props.image;
  }
});
</script>
