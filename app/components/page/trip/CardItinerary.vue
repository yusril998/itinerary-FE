<template>
  <div
    @click="$router.push(`/trip-management/${id}`)"
    class="relative overflow-hidden rounded-2xl w-full aspect-[3/2] group cursor-pointer"
  >
    <NuxtImg
      :src="resolvedThumbnail"
      alt="destination"
      class="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
      @click="$router.push(`/trip-management/${id}`)"
    />

    <div
      class="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent"
    ></div>

    <button
      @click.stop="handleDelete"
      class="absolute cursor-pointer top-3 right-3 bg-red-600 hover:bg-red-700 text-white text-xs px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"
    >
      <UiIcon :icon="Delete01Icon" size="20" />
    </button>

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

<script setup>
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

const resolvedThumbnail = ref("");
const { deleteItinerary } = useItinerary();

watchEffect(async () => {
  try {
    const res = await $fetch(
      `/api/unsplash?query=${encodeURIComponent(props.title)}`
    );

    resolvedThumbnail.value =
      "image" in res && res.image ? res.image : props.image;
  } catch (e) {
    console.error("Failed to load Unsplash images:", e);
    resolvedThumbnail.value = props.image;
  }
});
</script>
