<template>
  <UiModal
    v-model="modelValue"
    :title="selectedId ? 'Edit Itinerary' : 'Add Itinerary'"
    :isFooter="false"
  >
    <div class="px-8 pb-8 space-y-5 min-w-2xl">
      <Category
        :categories="getCategoriesModal"
        v-model:activeCategory="activeCategoryModal"
      />

      <div class="relative w-full">
        <div class="absolute text-inverse-surface top-[14px] left-3">
          <UiIcon :icon="SearchIcon" size="20" class="mb-6 mx-auto" />
        </div>
        <div class="flex gap-2">
          <input
            v-model="searchQuery"
            type="text"
            placeholder="Search itinerary location..."
            class="flex-grow pl-10 border border-outline rounded-full px-4 py-2 text-on-surface focus:outline-none focus:ring-2 focus:ring-primary placeholder:text-sm"
            @keyup.enter="handleSearchRecommendation"
          />
          <div class="flex-none">
            <UiButton
              :disabled="isSearching"
              button-type="black"
              text="Search"
              class="flex-none"
              @click="handleSearchRecommendation"
            />
          </div>
        </div>
      </div>

      <div
        v-if="searchResults.length"
        class="space-y-2 max-h-64 overflow-y-auto"
      >
        <div
          v-for="(item, index) in searchResults"
          :key="item.uuid"
          @click="selectedRecommendation = item"
          :class="[
            'flex gap-5 p-4 border rounded-[24px] cursor-pointer transition items-center',
            selectedRecommendation?.uuid === item.uuid
              ? 'border-primary bg-primary text-white'
              : 'border-outline hover:border-primary',
          ]"
        >
          <div class="flex-none">
            <img
              :src="thumbnails[item.uuid] || fallbackImage"
              alt="thumbnail"
              class="size-[94px] rounded-[20px] object-cover"
            />
          </div>

          <div class="flex-grow">
            <p class="font-bold text-xl mb-2">{{ item.name }}</p>
            <p
              class="text-base mb-2"
              :class="[
                selectedRecommendation?.uuid === item.uuid
                  ? 'text-white'
                  : 'text-inverse-surface',
              ]"
            >
              {{ item.address }}
            </p>
            <p
              class="flex gap-2"
              :class="[
                selectedRecommendation?.uuid === item.uuid
                  ? 'text-white'
                  : 'text-inverse-surface',
              ]"
            >
              <UiIcon :icon="Money02Icon" size="20" />
              {{ item.cost_estimate }}
            </p>
          </div>
        </div>
      </div>

      <div
        v-else-if="isSearching"
        class="text-on-surface-variant flex gap-2 items-center"
      >
        <svg
          class="animate-spin h-4 w-4"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
        >
          <circle
            class="opacity-25"
            cx="12"
            cy="12"
            r="10"
            stroke-width="4"
          ></circle>
          <path
            class="opacity-75"
            d="M4 12a8 8 0 018-8"
            stroke-width="4"
            stroke-linecap="round"
          ></path>
        </svg>
        Searching recommendations...
      </div>

      <div
        v-else-if="!isSearching && searchQuery && !searchResults.length"
        class="text-on-surface-variant"
      >
        No results found.
      </div>

      <div v-else class="text-inverse-surface text-center py-10">
        <UiIcon :icon="SearchIcon" size="40" class="mb-6 mx-auto" />
        Search for destination, hotel, transport or attractions.
      </div>

      <div class="pt-4 flex justify-center" v-if="selectedRecommendation">
        <UiButton
          :disabled="!selectedRecommendation"
          button-type="black"
          text="Add to itinerary"
          @click="handleAddItinerary"
        />
      </div>
    </div>
  </UiModal>
</template>

<script setup>
import { ref, watch } from "vue";
import Category from "~/pages/trip-management/category.vue";
import { useToastStore } from "~/stores/toast";
import { useGenerateItinerary } from "~/composables/useGenerateItinerary";
import { SearchIcon, Money02Icon } from "@hugeicons/core-free-icons";

const props = defineProps({
  modelValue: {
    type: Boolean,
    required: true,
  },
  trip: {
    type: Object,
    required: true,
  },
  activeDayIndex: {
    type: Number,
    default: 0,
  },
  selectedId: {
    type: String,
    default: "",
  },
});

const emit = defineEmits([
  "update:modelValue",
  "add-itinerary",
  "update-itinerary",
]);

const modelValue = ref(props.modelValue);
watch(
  () => props.modelValue,
  (v) => (modelValue.value = v)
);
watch(modelValue, (v) => emit("update:modelValue", v));

const getCategoriesModal = ["Hotel", "Transport", "Food & Drink", "Attraction"];

const activeCategoryModal = ref("Hotel");
const searchQuery = ref("");
const searchResults = ref([]);
const selectedRecommendation = ref(null);
const isSearching = ref(false);

const thumbnails = ref({});
const fallbackImage =
  "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=80";

const toastStore = useToastStore();
const { searchRecommendation } = useGenerateItinerary();

watch(activeCategoryModal, () => {
  searchQuery.value = "";
  searchResults.value = [];
  selectedRecommendation.value = null;
  thumbnails.value = {};
});

const handleSearchRecommendation = async () => {
  if (!searchQuery.value) {
    toastStore.handleShowToast({
      isShow: true,
      message: "Please enter a location name.",
      type: "warning",
      timer: 2000,
    });
    return;
  }

  try {
    isSearching.value = true;
    searchResults.value = [];
    const res = await searchRecommendation(
      searchQuery.value,
      activeCategoryModal.value,
      props.trip.destination
    );

    searchResults.value = res?.data ?? res ?? [];

    for (const item of searchResults.value) {
      try {
        const query = item.name || "travel";
        const result = await $fetch(
          `/api/unsplash?query=${encodeURIComponent(query)}`
        );
        thumbnails.value[item.uuid] =
          result?.image ||
          "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=80";
      } catch (e) {
        console.warn("Gagal memuat gambar Unsplash:", e);
      }
    }
  } catch (e) {
    console.error(e);
  } finally {
    isSearching.value = false;
  }
};

const handleAddItinerary = () => {
  if (!selectedRecommendation.value) return;

  if (props.selectedId) {
    emit("update-itinerary", {
      uuid: props.selectedId,
      recommendation: {
        ...selectedRecommendation.value,
        thumbnail: selectedRecommendation.value.thumbnail,
        image_url: selectedRecommendation.value.image_url,
      },
      category: activeCategoryModal.value,
    });
  } else {
    emit("add-itinerary", {
      recommendation: selectedRecommendation.value,
      category: activeCategoryModal.value,
    });
  }

  modelValue.value = false;
  selectedRecommendation.value = null;
  searchResults.value = [];
  searchQuery.value = "";
};
</script>
