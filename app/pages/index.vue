<script setup>
import { onMounted, ref, watch, onBeforeUnmount } from "vue";
import { PlusSignIcon } from "@hugeicons/core-free-icons";
import EmptyState from "~/components/global/EmptyState.vue";
import CardItinerary from "~/components/page/trip/CardItinerary.vue";
import { useItinerary } from "~/composables/useItinerary";
import { useRoute, useRouter } from "vue-router";

definePageMeta({
  layout: "dashboard",
  requiresAuth: false, // Changed to false as per requirement to be home
});

useHead({
  title: "YourPacker | Trip Management",
});

const { itineraries, loading, pagination, getItineraries } = useItinerary();
const route = useRoute();
const openModalCreate = ref(false);
const openModalGenerate = ref(false);
const isGenerateDone = ref(false);
const active = ref(0);
const openBudgetTightModal = ref(false);
const page = ref(1);
const limit = 8;
const observerTarget = ref(null);
const stepTab = ref(1);
const budgetReason = ref("");
const budgetSuggestion = ref("");

const handleOpenGenerate = () => {
  isGenerateDone.value = false;
  openModalGenerate.value = true;
};

const refreshItineraries = async () => {
  page.value = 1;
  await getItineraries(page.value, limit);
};

const tabList = [
  { label: "All Trips" },
  // { label: "Upcoming" },
  // { label: "History" },
];

let observer;

onMounted(async () => {
  await getItineraries(page.value, limit);

  observer = new IntersectionObserver(
    async (entries) => {
      const entry = entries[0];
      if (entry.isIntersecting && !loading.value) {
        if (pagination.value.page < pagination.value.total_pages) {
          page.value++;
          await getItineraries(page.value, limit, true);
        }
      }
    },
    {
      root: null,
      threshold: 0.1,
    },
  );

  if (observerTarget.value) {
    observer.observe(observerTarget.value);
  }
});

onBeforeUnmount(() => {
  if (observer && observerTarget.value) {
    observer.unobserve(observerTarget.value);
  }
});

const confirmClose = () => {
  openBudgetTightModal.value = false;
  stepTab.value = 2;
  openModalCreate.value = true;
};

const cancelClose = () => {
  openBudgetTightModal.value = false;
};

const handleBudgetTight = (apiData) => {
  openModalCreate.value = false;
  openModalGenerate.value = false;
  openBudgetTightModal.value = true;
  budgetReason.value = apiData?.reason || "";
  budgetSuggestion.value = apiData?.suggestion || "";
};

watch(
  () => route.query.action,
  (action) => {
    if (action === "create") {
      openModalCreate.value = true;
    }
  },
  { immediate: true },
);
</script>

<template>
  <section class="flex flex-col flex-1">
    <div class="flex">
      <div class="flex-grow">
        <UiTabs :tabs="tabList" v-model="active" />
      </div>
      <div class="flex-none" v-if="itineraries.length > 0">
        <UiButton
          @click="openModalCreate = true"
          button-type="primary"
          :icon="PlusSignIcon"
          :icon-position="'left'"
          text="New Trip"
          class="hidden md:flex"
        />
      </div>
    </div>

    <div
      v-if="loading && !itineraries.length"
      class="flex justify-center items-center py-20"
    >
      <p>Loading trips...</p>
    </div>

    <div
      v-else-if="itineraries.length"
      class="grid 2xl:grid-cols-4 lg:grid-cols-3 md:grid-cols-2 grid-cols-1 mt-5 gap-4"
    >
      <CardItinerary
        v-for="trip in itineraries"
        :key="trip.uuid"
        :id="trip.uuid"
        :title="trip.trip_name"
        :days="trip.total_days"
        :travelers="trip.who"
        :price="trip.budget"
        @deleted="refreshItineraries"
      />
      <div
        ref="observerTarget"
        class="h-10 col-span-full flex justify-center items-center"
      >
        <p v-if="loading">Loading more...</p>
        <!-- <p v-else-if="pagination.page >= pagination.total_pages">
          No more data
        </p> -->
      </div>
    </div>

    <div v-else class="flex-1 flex flex-col items-center justify-center">
      <EmptyState>
        <UiButton
          @click="openModalCreate = true"
          button-type="primary"
          :icon="PlusSignIcon"
          :icon-position="'left'"
          text="New Trip"
          custom-class="hidden md:flex"
        />
      </EmptyState>
    </div>

    <UiButton
      @click="openModalCreate = true"
      button-type="primary"
      :icon="PlusSignIcon"
      :icon-position="'left'"
      text=""
      class="flex md:hidden fixed w-12 h-12 rounded-full !px-0 bottom-32 right-5"
    />

    <PageTripModalCreateItinerary
      v-show="openModalCreate"
      v-model="openModalCreate"
      v-model:stepTab="stepTab"
      @openGenerate="handleOpenGenerate"
      @doneGenerate="isGenerateDone = true"
      @budget-tight="handleBudgetTight"
    />

    <PageTripModalGenerateItinerary
      v-show="openModalGenerate"
      v-model="openModalGenerate"
      :isLoadingDone="isGenerateDone"
    />

    <PageTripCreateModalBudgetTight
      :reason="budgetReason"
      :suggestion="budgetSuggestion"
      v-model="openBudgetTightModal"
      @confirm-close="confirmClose"
      @cancel-close="cancelClose"
    />
  </section>
</template>
