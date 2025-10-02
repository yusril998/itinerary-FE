<template>
  <UiModal
    v-model="isOpen"
    :is-header="true"
    :is-footer="false"
    title="Create New Trip"
    @confirm="handleSubmit"
    :close-on-outside-click="true"
    :width-class="`
      w-[min(100vw-32px,700px)]
      md:w-[720px]
      lg:w-[840px]
      max-h-[80vh]
      overflow-y-visible
      rounded-2xl
    `"
  >
    <div class="px-5 sm:px-8 pb-6 sm:pb-8">
      <UiInput label="Trip name" placeholder="Give your trip a name..." />

      <!-- Who + Budget -->
      <div
        class="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 my-5 sm:my-[25px]"
      >
        <UiDropdown
          v-model="single"
          :options="list"
          :searchable="false"
          label="Who"
          placeholder="Pilih"
        />
        <UiInput
          label="Budget"
          :prefix="'Rp'"
          type="number"
          inputmode="numeric"
          placeholder="0"
        />
      </div>

      <!-- Departure + Destination -->
      <div class="grid grid-cols-1 gap-4 sm:gap-[25px] mb-5 sm:mb-[25px]">
        <UiDropdown
          v-model="departure"
          :options="list"
          :searchable="false"
          label="Departure"
          placeholder="Select location"
        />
        <UiDropdown
          v-model="destination"
          :options="list"
          :searchable="false"
          label="Destination"
          placeholder="Select location"
        />
      </div>

      <!-- Start / End Date -->
      <div
        class="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] items-end gap-3 md:gap-4"
      >
        <UiInputDate label="Start date" class="w-full" />

        <!-- panah: sembunyikan di mobile, tampil di md+ -->
        <div
          class="hidden md:flex items-center justify-center self-center mt-4"
        >
          <UiIcon
            :icon="ArrowRight02Icon"
            size="24"
            class="text-on-surface-variant"
          />
        </div>

        <UiInputDate label="End date" class="w-full" />
      </div>

      <!-- panah alternatif untuk mobile (di antara date fields) -->
      <div class="mt-2 flex md:hidden items-center justify-center">
        <UiIcon
          :icon="ArrowRight02Icon"
          size="20"
          class="text-on-surface-variant"
        />
      </div>
      <div class="grid grid-cols-1 mt-8">
        <UiButton
          button-type="black"
          :icon="SparklesIcon"
          :icon-position="'left'"
          text="Generate Itinerary"
        />
      </div>
    </div>
  </UiModal>
</template>

<script setup>
import { ref } from "vue";
import { ArrowRight02Icon, SparklesIcon } from "@hugeicons/core-free-icons";

const isOpen = ref(false);
const single = ref(null);
const list = ref([
  { label: "Solo", value: "solo" },
  { label: "Family", value: "family" },
  { label: "Friends", value: "friends" },
]);
const departure = ref(null);
const destination = ref(null);
const tanggal = ref(null);

function handleSubmit() {
  // submit logic
}
</script>

<style lang="scss" scoped></style>
