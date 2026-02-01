<template>
  <section class="grid grid-cols-1">
    <div
      class="bg-black opacity-30 inset-0 -left-[30px] top-0 fixed pointer-events-none z-10"
      v-if="selectedPlace"
    ></div>
    <CardTimelineDestination
      v-for="(item, index) in items"
      :key="item.uuid"
      :title="item.title"
      :name="item.name"
      :type="item.category"
      :thumbnail="item.photo"
      :description="item.description"
      :time-text="item.time"
      :price-text="item.cost_estimate"
      :order="index"
      :distance-km="item.distance_km"
      :google-maps-url="item.google_maps_url"
      :photo="item.photo_url"
      :vehicle="item.vehicle"
      :transportation_cost_estimate="item.transportation_cost_estimate"
      :accumulatedCost="calculateAccumulatedCost(index)"
      :isViewOnly="isViewOnly"
      :isLastItem="items.length === index + 1"
      @click="openDetail(item)"
      @edit="openEdit(item)"
      @delete="requestDelete(item.uuid)"
      @direction="openDirection(item)"
      class="cursor-pointer"
    />

    <ModalDetail
      :show="Boolean(selectedPlace)"
      :name="selectedPlace"
      :description="selectedDescription"
      :lon="selectedLon"
      :lat="selectedLat"
      :item="viewedItem"
      @close="selectedPlace = null"
    />

    <ModalEditItem
      :show="showEditModal"
      :item="selectedItem"
      :selected-id="itinerarySelectedId"
      @close="showEditModal = false"
      @save="handleSaveEdit"
      @open-add-itinerary="openAddItineraryFromEdit"
    />

    <PageTripConfirmDeleteItem
      v-model="showConfirmDelete"
      @confirm-delete="handleDelete(uuidToDelete)"
    />

    <PageTripModalAddItinerary
      v-model="openModalAddItinerary"
      :trip="trip"
      :activeDayIndex="0"
      :selected-id="itinerarySelectedId"
      @add-itinerary="handleAddItinerary"
      @update-itinerary="handleUpdateItinerary"
    />
  </section>
</template>

<script setup>
import { ref } from "vue";
import CardTimelineDestination from "./CardTimelineDestination.vue";
import ModalDetail from "@/components/page/trip/ModalDetail.vue";
import ModalEditItem from "@/components/page/trip/ModalEditItem.vue";
import { useToastStore } from "~/stores/toast";

const itinerarySelectedId = useState("itinerarySelectedId");

const emit = defineEmits(["open-direction"]);

const openDirection = (item) => {
  emit("open-direction", item);
};

const props = defineProps({
  items: {
    type: Array,
    required: true,
  },
  trip: {
    type: Object,
    required: true,
  },
  isViewOnly: {
    type: Boolean,
    required: false,
  },
  activeDayIndex: {
    type: Number,
    default: 0,
  },
});

const calculateAccumulatedCost = (currentIndex) => {
  let total = 0;

  // 1. Sum costs from previous days
  if (props.activeDayIndex > 0 && props.trip?.days) {
    for (let d = 0; d < props.activeDayIndex; d++) {
      const dayItems = props.trip.days[d].items || [];
      dayItems.forEach((item) => {
        total += Number(item.cost_estimate || 0);
        total += Number(item.transportation_cost_estimate || 0);
      });
    }
  }

  // 2. Sum costs from current day up to the current item
  const currentItem = props.items[currentIndex];
  if (!currentItem) return total;

  // Get the full list of items for the active day (to handle filtered views)
  const currentDayItems = props.trip.days?.[props.activeDayIndex]?.items || [];

  for (const item of currentDayItems) {
    total += Number(item.cost_estimate || 0);
    total += Number(item.transportation_cost_estimate || 0);

    // Stop once we reach the current item
    if (item.uuid === currentItem.uuid) {
      break;
    }
  }

  return total;
};

const toastStore = useToastStore();
const selectedPlace = ref(null);
const selectedDescription = ref(null);
const selectedLon = ref(null);
const selectedLat = ref(null);
const showEditModal = ref(false);
const selectedItem = ref(null);
const viewedItem = ref(null);
const showConfirmDelete = ref(false);
const uuidToDelete = ref(null);
const openModalAddItinerary = ref(false);

const openDetail = (item) => {
  selectedPlace.value = item.name;
  selectedDescription.value = item.description;
  selectedLon.value = item.lon;
  selectedLat.value = item.lat;
  viewedItem.value = item;
};

const requestDelete = (uuid) => {
  uuidToDelete.value = uuid;
  showConfirmDelete.value = true;
};

const openAddItineraryFromEdit = (id) => {
  itinerarySelectedId.value = id;
  showEditModal.value = false;
  openModalAddItinerary.value = true;
};

const handleDelete = (uuid) => {
  const storedTrip = localStorage.getItem("tripResponse");
  if (!storedTrip) return;

  const trip = JSON.parse(storedTrip);

  for (const day of trip.days) {
    const idx = day.items.findIndex((i) => i.uuid === uuid);
    if (idx !== -1) {
      day.items.splice(idx, 1);
      break;
    }
  }

  localStorage.setItem("tripResponse", JSON.stringify(trip));

  const index = props.items.findIndex((i) => i.uuid === uuid);
  if (index !== -1) {
    props.items.splice(index, 1);
  }

  toastStore.handleShowToast({
    isShow: true,
    message: "Itinerary has succesfully deleted",
    timer: 3000,
    type: "success",
  });
};

const openEdit = (item) => {
  selectedItem.value = { ...item };
  itinerarySelectedId.value = item.uuid;
  showEditModal.value = true;
};

defineExpose({
  openEdit,
});

const handleSaveEdit = (updated) => {
  const storedTrip = localStorage.getItem("tripResponse");
  if (!storedTrip) return;

  const trip = JSON.parse(storedTrip);

  for (const day of trip.days) {
    const target = day.items.find((i) => i.uuid === selectedItem.value.uuid);
    if (target) {
      target.name = updated.name;
      target.time = updated.timeText;
      target.cost_estimate = updated.priceText;
      target.notes = updated.notes;
      break;
    }
  }

  localStorage.setItem("tripResponse", JSON.stringify(trip));

  const index = props.items.findIndex(
    (i) => i.uuid === selectedItem.value.uuid,
  );
  if (index !== -1) {
    props.items[index] = {
      ...props.items[index],
      name: updated.name,
      time: updated.timeText,
      cost_estimate: updated.priceText,
      notes: updated.notes,
    };
  }

  showEditModal.value = false;
};

const handleAddItinerary = ({ recommendation, category }) => {
  if (!recommendation || !trip.value) return;

  const targetDay = trip.value.days?.[active.value || 0];
  if (!targetDay) return;

  const newItem = {
    address: recommendation.address,
    address_detail: recommendation.address,
    category,
    cost_estimate: recommendation.cost_estimate || 0,
    distance_km: "0",
    google_maps_url: `https://www.google.com/maps?q=${encodeURIComponent(
      recommendation.name + " " + recommendation.address,
    )}`,
    lat: "0",
    lon: "0",
    name: recommendation.name,
    notes: "-",
    photo: "",
    time: "",
    title: recommendation.name,
    description: recommendation.description || "",
    uuid: crypto.randomUUID(),
  };

  targetDay.items = [...(targetDay.items || []), newItem];

  localStorage.setItem("tripResponse", JSON.stringify(trip.value));

  toastStore.handleShowToast({
    isShow: true,
    message: `${recommendation.name} added to itinerary.`,
    type: "success",
    timer: 2500,
  });
};

const handleUpdateItinerary = ({ uuid, recommendation, category }) => {
  const storedTrip = localStorage.getItem("tripResponse");
  if (!storedTrip) return;
  const tripData = JSON.parse(storedTrip);

  for (const day of tripData.days) {
    const item = day.items.find((i) => i.uuid === uuid);
    if (item) {
      item.name = recommendation.name;
      item.description = recommendation.description || "";
      item.address = recommendation.address;
      item.category = category;
      item.cost_estimate = recommendation.cost_estimate || 0;
      item.title = recommendation.name;
      item.photo =
        recommendation.thumbnail || recommendation.image_url || item.photo;
      break;
    }
  }

  localStorage.setItem("tripResponse", JSON.stringify(tripData));

  const idx = props.items.findIndex((i) => i.uuid === uuid);
  if (idx !== -1) {
    props.items[idx] = {
      ...props.items[idx],
      name: recommendation.name,
      description: recommendation.description || "",
      address: recommendation.address,
      category: category,
      cost_estimate: recommendation.cost_estimate || 0,
      title: recommendation.name,
      photo:
        recommendation.thumbnail ||
        recommendation.image_url ||
        props.items[idx].photo,
    };
  }

  toastStore.handleShowToast({
    isShow: true,
    message: `${recommendation.name} updated successfully.`,
    type: "success",
    timer: 2500,
  });
};
</script>
