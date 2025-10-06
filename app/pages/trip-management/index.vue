<template>
  <section class="flex flex-col flex-1">
    <UiTabs :tabs="tabs" v-model="active" />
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
      v-if="openModalCreate"
      @closeModal="openModalCreate = false"
    />
  </section>
</template>

<script setup>
import { PlusSignIcon } from "@hugeicons/core-free-icons";
import EmptyState from "~/components/global/EmptyState.vue";

definePageMeta({
  layout: "dashboard",

  requiresAuth: true,
});

useHead({
  title: "YourPacker | Trip Management",
});

const openModalCreate = ref(false);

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
