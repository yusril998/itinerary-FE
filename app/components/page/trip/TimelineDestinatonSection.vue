<template>
  <section class="grid grid-cols-1">
    <div
      class="bg-black opacity-30 inset-0 -left-[30px] top-0 fixed pointer-events-none"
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
      :photo="item.photo"
      @click="openDetail(item)"
      @edit="openEdit(item)"
      @delete="requestDelete(item.uuid)"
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
      @close="showEditModal = false"
      @save="handleSaveEdit"
    />

    <PageTripConfirmDeleteItem
      v-model="showConfirmDelete"
      @confirm-delete="handleDelete(uuidToDelete)"
    />
  </section>
</template>

<script setup>
import { ref } from "vue";
import CardTimelineDestination from "./CardTimelineDestination.vue";
import ModalDetail from "@/components/page/trip/ModalDetail.vue";
import ModalEditItem from "@/components/page/trip/ModalEditItem.vue";
import { useToastStore } from "~/stores/toast";

const props = defineProps({
  items: {
    type: Array,
    required: true,
  },
});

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
    (i) => i.uuid === selectedItem.value.uuid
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
</script>
