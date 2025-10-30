<template>
  <section v-if="trip" class="grid grid-cols-2 gap-7">
    <div>
      <div class="mb-5 text-right mt-1">
        <span
          :class="[
            'py-2 px-4 rounded-full border text-sm cursor-pointer transition bg-primary text-white border-primary',
          ]"
          @click="handleBack"
        >
          Back to Itinerary
        </span>
      </div>

      <div class="flex items-center justify-between mb-5">
        <div class="space-y-2">
          <!-- Inline edit untuk trip_name -->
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
          <!-- Inline edit untuk budget -->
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
import { onMounted, ref, computed } from "vue";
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
const { getItineraryById, updateItinerary, itinerary } = useItinerary();
const toastStore = useToastStore();
const router = useRouter();
const route = useRoute();

const handleBack = async () => {
  router.push("/trip-management");
};

const startEdit = (field) => {
  editingField.value = field;
};

const saveField = async (field) => {
  editingField.value = null;
  try {
    const payload = {
      trip_name: trip.value.trip_name,
      budget: String(trip.value.budget),
    };

    await updateItinerary(trip.value.id, payload);

    toastStore.handleShowToast({
      isShow: true,
      message: `${
        field === "trip_name" ? "Nama trip" : "Budget"
      } berhasil diperbarui`,
      timer: 3000,
      type: "success",
    });
  } catch (e) {
    toastStore.handleShowToast({
      isShow: true,
      message: "Gagal memperbarui data.",
      timer: 3000,
      type: "error",
    });
  }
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

onMounted(async () => {
  const id = route.params.id;
  await getItineraryById(id);
  if (itinerary.value) {
    trip.value = itinerary.value;
    tabs.value = trip.value.days?.map((d) => ({ label: d.day })) || [];
  }
});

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
