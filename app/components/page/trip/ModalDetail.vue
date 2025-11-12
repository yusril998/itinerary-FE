<template>
  <transition name="drawer-slide">
    <div
      v-if="show"
      class="fixed inset-0 z-50 flex justify-end"
      @click.self="close"
    >
      <button
        class="text-black hover:text-gray-600 w-10 h-10 bg-white mt-5 mr-5 font-bold rounded-full cursor-pointer"
        @click="close"
      >
        ✕
      </button>
      <div
        class="bg-white w-[43vw] h-full sm:h-auto p-6 sm:p-8 shadow-lg relative overflow-y-auto rounded-l-[20px]"
      >
        <div v-if="loading" class="text-center py-20 text-gray-500">
          Loading...
        </div>

        <div v-else-if="data">
          <div class="flex mb-8">
            <div class="flex-grow flex gap-3 items-center">
              <div class="flex-none">
                <UiIcon :icon="ArrowLeft03Icon" size="28" />
              </div>
              <div class="flex-grow text-2xl font-semibold">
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

          <GalleryLayout :images="data.images" />

          <h2 class="text-2xl font-semibold mb-4 mt-8">{{ item.name }}</h2>

          <div class="flex gap-4 items-center mb-6">
            <span class="flex gap-2">
              <UiIcon :icon="StarIcon" size="20" />
              <span class="font-medium">{{ detailData.rating }}</span>
            </span>
            <!-- <span class="text-inverse-surface">45k reviews</span> -->
            <span class="text-inverse-surface flex gap-2">
              <UiIcon
                :icon="BedDoubleIcon"
                size="20"
                v-if="item.category === 'Accommodation'"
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
            <p class="text-gray-700 leading-relaxed mt-5 mb-8">
              {{ detailData.description }}
            </p>

            <div class="grid grid-cols-2 font-semibold gap-5 mb-8">
              <div class="flex gap-2" v-if="detailData.website">
                <UiIcon :icon="Globe02Icon" size="20" class="mt-[1px]" />
                <div>
                  <div class="mb-1">Website</div>
                  <div class="font-light">{{ detailData.website }}</div>
                </div>
              </div>
              <div class="flex gap-2" v-if="item.category === 'Accommodation'">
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
              <div class="flex gap-2" v-if="item.category === 'Accommodation'">
                <UiIcon :icon="Clock01Icon" size="20" class="mt-[1px]" />
                <div>
                  <div class="mb-1">Check out</div>
                  <div class="font-light">12:00 PM</div>
                </div>
              </div>
            </div>
          </div>

          <div v-if="activeTab === 1" class="py-5">
            <PageTripWeatherSection
              :weather="weather"
              :weather-loading="weatherLoading"
              :to-fahrenheit="toFahrenheit"
              :weather-code-to-text="weatherCodeToText"
            />
          </div>

          <hr class="border-gray-200" />

          <div class="font-semibold text-xl mt-8">Location</div>
          <div class="flex gap-2 mt-5 mb-5">
            <UiIcon :icon="Location01Icon" size="20" class="mt-[1px]" />
            <span>Jalan Pantai Kuta 10 X Br Pande Mas, Kuta, Indonesia</span>
          </div>

          <iframe
            v-if="lat && lon"
            class="w-full h-64 rounded-lg border-0 mt-4"
            :src="`https://www.google.com/maps?q=${lat},${lon}&hl=en&z=14&output=embed`"
            allowfullscreen
            loading="lazy"
          ></iframe>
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
import { ref, watch } from "vue";
import { useFetch } from "#app";
import {
  ArrowLeft03Icon,
  Share01Icon,
  CheckmarkCircle01Icon,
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
const tabs = ref([{ label: "Overview" }, { label: "Weather" }]);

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
    Accommodation: "Hotel",
  };
  return map[category] || category;
};

watch(
  () => props.name,
  async (val) => {
    if (!val) return;
    loading.value = true;
    try {
      const { data: result, error } = await useFetch(`/api/location`, {
        query: { name: val },
      });
      if (!error.value) {
        data.value = result.value;

        const payload = {
          name: props.name,
          location: props.item?.address,
        };
        detailData.value = await getDetailItinerary(payload);

        if (props.lat && props.lon) await fetchWeather(props.lat, props.lon);
      } else {
        console.error("Fetch error:", error.value);
      }
    } catch (e) {
      console.error("Exception:", e);
    } finally {
      loading.value = false;
    }
  },
  { immediate: true }
);

watch(
  () => [props.lat, props.lon],
  async ([lat, lon]) => {
    if (lat && lon) await fetchWeather(lat, lon);
  }
);
</script>

<style scoped>
.drawer-slide-enter-active,
.drawer-slide-leave-active {
  transition: transform 0.4s ease-in-out, opacity 0.3s ease-in-out;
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
