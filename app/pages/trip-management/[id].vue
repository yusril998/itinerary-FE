<template>
  <section v-if="trip" class="grid grid-cols-2 gap-7">
    <div>
      <div class="mb-5 flex items-center justify-between mt-1">
        <span
          class="py-2 px-4 rounded-full border text-sm cursor-pointer transition bg-primary text-white border-primary"
          @click="handleBack"
        >
          Back to Itinerary
        </span>

        <span
          class="py-2 px-4 rounded-full border text-sm cursor-pointer transition bg-green-600 text-white border-green-600"
          @click="handleUpdate"
        >
          {{ loading ? "Updating..." : "Update Itinerary" }}
        </span>
      </div>

      <div class="flex items-center justify-between mb-5">
        <div class="space-y-2">
          <div @dblclick="startEdit('trip_name')">
            <template v-if="editingField === 'trip_name'">
              <input
                v-model="trip.trip_name"
                @blur="saveField('trip_name')"
                @keyup.enter="saveField('trip_name')"
                class="border border-gray-300 rounded px-2 py-1 text-black w-full"
                autofocus
              />
            </template>
            <template v-else>
              <h1 class="heading-s font-bold text-xl cursor-pointer">
                {{ trip.trip_name }}
              </h1>
            </template>
          </div>

          <span class="text-sm text-on-surface-variant">
            {{ formatDateRange(trip.start_date, trip.end_date) }}
          </span>
        </div>

        <div class="space-y-2 text-right">
          <div @dblclick="startEdit('budget')">
            <template v-if="editingField === 'budget'">
              <input
                v-model.number="trip.budget"
                @blur="saveField('budget')"
                @keyup.enter="saveField('budget')"
                type="number"
                class="border border-gray-300 rounded px-2 py-1 text-right text-black w-full"
                autofocus
              />
            </template>
            <template v-else>
              <h1 class="heading-s font-bold text-xl cursor-pointer">
                Rp{{ formatNumber(trip.budget) }}
              </h1>
            </template>
          </div>

          <span class="text-sm text-on-surface-variant">
            Cost in IDR (Rp)
          </span>
        </div>
      </div>

      <div class="space-y-5 mb-7">
        <UiTabs :tabs="tabs" v-model="active" />
        <Category
          :categories="getCategories()"
          v-model:activeCategory="activeCategory"
        />
      </div>

      <TimelineDestinatonSection
        v-if="filteredItems.length"
        :items="filteredItems"
      />
      <p v-else class="text-on-surface-variant text-center mt-5">
        No items found for this category.
      </p>
    </div>

    <div class="sticky top-0 h-fit">
      <Map :locations="mapLocations" />
    </div>
  </section>

  <div v-else class="text-center py-20">
    <p class="text-on-surface-variant">No trip data found.</p>
  </div>
</template>

<script setup>
import { onMounted, ref, computed, watch } from "vue";
import Category from "./category.vue";
import TimelineDestinatonSection from "../../components/page/trip/TimelineDestinatonSection.vue";
import Map from "~/components/page/trip/Map.vue";
import { formatNumber } from "@/utils/format";
import { useItinerary } from "@/composables/useItinerary";
import { useRouter, useRoute } from "vue-router";
import { useToastStore } from "~/stores/toast";

definePageMeta({
  layout: "dashboard",
  headerTitle: "Itinerary",
});

const active = ref(0);
const trip = ref(null);
const tabs = ref([]);
const activeCategory = ref("All categories");
const editingField = ref(null);
const loading = ref(false);

const { getItineraryById, updateItinerary, itinerary } = useItinerary();
const toastStore = useToastStore();
const router = useRouter();
const route = useRoute();

const handleBack = async () => {
  router.push("/trip-management");
};

watch(
  trip,
  (val) => {
    if (val) {
      localStorage.setItem("tripResponse", JSON.stringify(val));
    }
  },
  { deep: true }
);

const startEdit = (field) => {
  editingField.value = field;
};

const saveField = (field) => {
  editingField.value = null;
};

const formatDateRange = (start, end) => {
  const startDate = new Date(start);
  const endDate = new Date(end);
  const options = { day: "2-digit", month: "long" };
  return `${startDate.toLocaleDateString(
    "en-GB",
    options
  )} - ${endDate.toLocaleDateString("en-GB", options)}`;
};

function replaceIdWithUuid(itinerary) {
  const newItinerary = {
    ...itinerary,
    uuid: itinerary.id,
  };
  delete newItinerary.id;

  if (Array.isArray(itinerary.days)) {
    newItinerary.days = itinerary.days.map((day) => {
      const newDay = {
        ...day,
        uuid: day.id,
      };
      delete newDay.id;

      if (Array.isArray(day.items)) {
        newDay.items = day.items.map((item) => {
          const newItem = {
            ...item,
            uuid: item.id,
          };
          delete newItem.id;
          return newItem;
        });
      }

      return newDay;
    });
  }

  return newItinerary;
}

onMounted(async () => {
  const id = route.params.id;

  try {
    await getItineraryById(id);

    if (itinerary.value) {
      const formatted = replaceIdWithUuid(itinerary.value);

      formatted.start_date = formatted.start_date?.split("T")[0];
      formatted.end_date = formatted.end_date?.split("T")[0];

      trip.value = formatted;
      localStorage.setItem("tripResponse", JSON.stringify(formatted));
    }
  } catch (err) {
    console.error("Gagal mengambil itinerary dari API:", err);

    const storedTrip = localStorage.getItem("tripResponse");
    if (storedTrip) {
      trip.value = JSON.parse(storedTrip);
    }
  }

  if (trip.value?.days?.length) {
    tabs.value = trip.value.days.map((d) => ({ label: d.day }));
  }
});

const handleUpdate = async () => {
  const id = route.params.id;
  if (!trip.value) return;
  loading.value = true;
  try {
    await updateItinerary(id, trip.value);
    toastStore.handleShowToast({
      isShow: true,
      message: "Itinerary berhasil diperbarui!",
      timer: 3000,
      type: "success",
    });

    localStorage.removeItem("tripResponse");
    router.push("/trip-management");
  } catch (e) {
    toastStore.handleShowToast({
      isShow: true,
      message: "Gagal memperbarui itinerary.",
      timer: 3000,
      type: "error",
    });
  } finally {
    loading.value = false;
  }
};

const getCategories = () => {
  if (!trip.value?.days?.length) return [];
  const items = trip.value.days[active.value]?.items || [];
  const unique = [...new Set(items.map((item) => item.category))];
  return ["All categories", ...unique];
};

const filteredItems = computed(() => {
  if (!trip.value?.days?.length) return [];
  const items = trip.value.days[active.value]?.items || [];
  if (activeCategory.value === "All categories") return items;
  return items.filter((item) => item.category === activeCategory.value);
});

const mapLocations = computed(() => {
  if (!trip.value?.days?.length) return [];
  return trip.value.days.flatMap((day) =>
    (day.items || []).map((item) => ({
      title: item.title,
      lat: item.lat,
      lon: item.lon,
      address: item.address,
    }))
  );
});
</script>
