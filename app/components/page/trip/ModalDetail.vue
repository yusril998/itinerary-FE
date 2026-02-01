<template>
  <transition name="drawer-slide">
    <div
      v-if="show"
      class="fixed inset-0 z-60 flex justify-end"
      @click.self="close"
    >
      <!-- <button
        class="text-black hover:text-gray-600 w-10 h-10 bg-white mt-5 mr-5 font-bold rounded-full cursor-pointer hidden md:inline"
        @click="close"
      >
        ✕
      </button> -->
      <div
        class="bg-white w-full md:w-[43vw] h-full sm:h-auto p-5 md:p-6 sm:p-8 shadow-lg relative overflow-y-auto md:rounded-l-[20px]"
      >
        <div
          v-if="loading"
          class="text-center flex items-center justify-center text-gray-500 h-[80vh]"
        >
          Loading...
        </div>

        <div v-else-if="data">
          <div class="flex mb-8">
            <div class="flex-grow flex gap-3 items-center">
              <div
                class="flex-grow text-base md:text-2xl font-semibold items-center flex gap-3 cursor-pointer"
              >
                <UiIcon
                  :icon="ArrowLeft01Icon"
                  size="24"
                  @click="$emit('close')"
                />
                Detail Information
              </div>
            </div>
            <!-- <div class="flex-none flex gap-4 items-center">
              <div
                class="border rounded-full py-2 px-4 text-xs font-semibold flex gap-3"
              >
                <UiIcon :icon="CheckmarkCircle01Icon" size="16" />
                <span>Added</span>
              </div>
              <UiIcon :icon="Share01Icon" size="28" />
            </div> -->
          </div>

          <GalleryLayout :images="detailData.photo_urls" />

          <h2
            class="text-xl md:text-2xl font-semibold mb-2 md:mb-4 mt-5 md:mt-8"
          >
            {{ item.name }}
          </h2>

          <div class="flex gap-4 items-center mb-6 text-sm md:text-base">
            <span class="flex gap-2">
              <UiIcon :icon="StarIcon" size="20" />
              <span class="font-medium">{{ detailData.rating }}</span>
            </span>
            <!-- <span class="text-inverse-surface">45k reviews</span> -->
            <span class="text-inverse-surface flex gap-2">
              <UiIcon
                :icon="BedDoubleIcon"
                size="20"
                v-if="item.category === 'Hotel'"
              />
              <UiIcon
                :icon="Car01Icon"
                size="20"
                v-if="item.category === 'Transport'"
              />
              <UiIcon
                :icon="Dish02Icon"
                size="20"
                v-if="item.category === 'Food & Drink'"
              />
              <UiIcon
                :icon="BeachIcon"
                size="20"
                v-if="item.category === 'Attraction'"
              />
              <span>{{ displayCategoryName(item.category) }}</span>
            </span>
          </div>

          <UiTabs :tabs="tabs" v-model="activeTab" />

          <div v-if="activeTab === 0">
            <p
              class="text-gray-700 leading-relaxed mt-5 mb-8 text-sm md:text-base"
            >
              {{ detailData.description }}
            </p>

            <div
              class="grid grid-cols-1 md:grid-cols-2 font-semibold gap-5 mb-8 text-sm md:text-base"
            >
              <div class="flex gap-2" v-if="detailData.website">
                <UiIcon :icon="Globe02Icon" size="20" class="mt-[1px] w-5" />
                <div>
                  <div class="mb-1">Website</div>
                  <div class="font-light">
                    <a :href="detailData.website" target="_blank">{{
                      detailData.website
                    }}</a>
                  </div>
                </div>
              </div>
              <div class="flex gap-2" v-if="item.category === 'Hotel'">
                <UiIcon :icon="Clock01Icon" size="20" class="mt-[1px]" />
                <div>
                  <div class="mb-1">Check in</div>
                  <div class="font-light">2:00 PM</div>
                </div>
              </div>
              <div class="flex gap-2" v-if="detailData.phone">
                <UiIcon :icon="CallIcon" size="20" class="mt-[1px]" />
                <div>
                  <div class="mb-1">Phone</div>
                  <div class="font-light">{{ detailData.phone }}</div>
                </div>
              </div>
              <div class="flex gap-2" v-if="item.category === 'Hotel'">
                <UiIcon :icon="Clock01Icon" size="20" class="mt-[1px]" />
                <div>
                  <div class="mb-1">Check out</div>
                  <div class="font-light">12:00 PM</div>
                </div>
              </div>
            </div>
          </div>

          <div v-else-if="activeTab === 1" class="py-5">
            <PageTripReviewsSection
              :main-review="detailData.review_summary"
              :rating="detailData.rating"
              :review-count="detailData.review_count"
              :reviews="detailData.reviews"
              :google-maps-url="detailData.google_maps_url"
            />
          </div>

          <div v-else-if="activeTab === 2" class="py-5">
            <PageTripWeatherSection
              :weather="weather"
              :weather-loading="weatherLoading"
              :to-fahrenheit="toFahrenheit"
              :weather-code-to-text="weatherCodeToText"
            />
          </div>

          <hr class="border-gray-200" />

          <div class="font-semibold text-base md:text-xl mt-8">Location</div>
          <div class="flex gap-2 mt-5 mb-5">
            <UiIcon :icon="Location01Icon" size="20" class="mt-[1px]" />
            <span class="text-sm md:text-base text-on-surface-variant">{{
              item.address
            }}</span>
          </div>

          <PageTripDetailMap
            v-if="lat && lon"
            :lat="lat"
            :lon="lon"
            :title="item?.name"
            :address="item?.address"
            :category="item?.category"
          />
        </div>

        <div v-else class="text-center text-gray-500 py-10">
          Gagal memuat data.
        </div>
      </div>
    </div>
  </transition>
</template>

<script setup>
import GalleryLayout from "./GalleryLayout.vue";
import { ArrowLeft01Icon } from "@hugeicons/core-free-icons";
import { ref, watch } from "vue";
import { useFetch } from "#app";
import {
  StarIcon,
  BedDoubleIcon,
  Globe02Icon,
  Clock01Icon,
  CallIcon,
  Location01Icon,
  Car01Icon,
  Dish02Icon,
  BeachIcon,
} from "@hugeicons/core-free-icons";
import { useWeather } from "@/composables/useWeather";
import { useGenerateItinerary } from "@/composables/useGenerateItinerary";

const props = defineProps({
  show: Boolean,
  name: String,
  description: String,
  lon: Number,
  lat: Number,
  item: Object,
});
const emit = defineEmits(["close"]);
const close = () => emit("close");

const data = ref(null);
const detailData = ref(null);
const loading = ref(false);
const activeTab = ref(0);
const tabs = ref([
  { label: "Overview" },
  { label: "Reviews" },
  { label: "Weather" },
]);

const {
  weather,
  weatherLoading,
  fetchWeather,
  weatherCodeToText,
  toFahrenheit,
} = useWeather();

const { getDetailItinerary } = useGenerateItinerary();

const displayCategoryName = (category) => {
  const map = {
    Hotel: "Hotel",
  };
  return map[category] || category;
};

watch(
  () => props.name,
  async (val) => {
    if (!val) return;
    loading.value = true;
    try {
      const payload = {
        name: props.name,
        location: props.item?.address,
      };

      const detailPromise = getDetailItinerary(payload);
      const weatherPromise =
        props.lat && props.lon
          ? fetchWeather(props.lat, props.lon)
          : Promise.resolve();

      const [detailRes] = await Promise.all([detailPromise, weatherPromise]);

      detailData.value = detailRes;
      data.value = {
        images: detailRes.photo_urls || [],
      };

      if ((!props.lat || !props.lon) && detailRes.lat && detailRes.lon) {
        await fetchWeather(detailRes.lat, detailRes.lon);
      }
    } catch (e) {
      console.error("Exception:", e);
    } finally {
      loading.value = false;
    }
  },
  { immediate: true },
);

watch(
  () => [props.lat, props.lon],
  async ([lat, lon]) => {
    if (lat && lon) await fetchWeather(lat, lon);
  },
);
</script>

<style scoped>
.drawer-slide-enter-active,
.drawer-slide-leave-active {
  transition:
    transform 0.4s ease-in-out,
    opacity 0.3s ease-in-out;
}

.drawer-slide-enter-from {
  transform: translateX(100%);
  opacity: 0;
}

.drawer-slide-enter-to {
  transform: translateX(0);
  opacity: 1;
}

.drawer-slide-leave-from {
  transform: translateX(0);
  opacity: 1;
}

.drawer-slide-leave-to {
  transform: translateX(100%);
  opacity: 0;
}
</style>
