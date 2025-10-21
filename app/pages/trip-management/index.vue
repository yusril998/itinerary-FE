<template>
  <section class="flex flex-col flex-1">
    <UiTabs :tabs="tabs" v-model="active" />
    <!-- <div
      class="grid 2xl:grid-cols-4 lg:grid-cols-3 md:grid-cols-2 grid-cols-1 mt-5"
    >
      <CardItinerary />
    </div>  -->
    <div class="flex-1 flex flex-col items-center justify-center">
      <EmptyState>
        <UiButton
          @click="openModalCreate = true"
          button-type="primary"
          :icon="PlusSignIcon"
          :icon-position="'left'"
          text="New Trip"
        />
      </EmptyState>
    </div>
    <PageTripModalCreateItinerary
      v-show="openModalCreate"
      v-model="openModalCreate"
      @openGenerate="handleOpenGenerate"
      @doneGenerate="isGenerateDone = true"
    />

    <PageTripModalGenerateItinerary
      v-show="openModalGenerate"
      v-model="openModalGenerate"
      :isLoadingDone="isGenerateDone"
    />
  </section>
</template>

<script setup>
import { PlusSignIcon } from "@hugeicons/core-free-icons";
import EmptyState from "~/components/global/EmptyState.vue";
import CardItinerary from "../../components/page/trip/CardItinerary.vue";

definePageMeta({
  layout: "dashboard",

  requiresAuth: true,
});

useHead({
  title: "YourPacker | Trip Management",
});

const width = ref(0);

function updateWidth() {
  width.value = window.innerWidth;
}

onMounted(() => {
  window.addEventListener("resize", updateWidth);
});

onBeforeUnmount(() => {
  window.removeEventListener("resize", updateWidth);
});
const openModalCreate = ref(false);
const openModalGenerate = ref(false);
const isGenerateDone = ref(false);

const handleOpenGenerate = () => {
  isGenerateDone.value = false;
  openModalGenerate.value = true;
};

watch(openModalGenerate, (val) => {
  if (!val) isGenerateDone.value = false;
});

const tabs = [
  { label: "All Trips" },
  { label: "Upcoming" },
  { label: "Ongoing" },
  { label: "Completed" },
  { label: "Inactived" },
];

const list = [
  { value: 1, label: "Title", caption: "Caption" },
  { value: 2, label: "Title", caption: "Caption" },
  { value: 3, label: "Title", caption: "Caption" },
  { value: 4, label: "Title", caption: "Caption", disabled: true },
];

const single = ref(null);
const multi = ref([]);
const active = ref(0);
</script>
