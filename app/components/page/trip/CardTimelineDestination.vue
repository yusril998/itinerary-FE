<template>
  <div
    v-if="type === 'hotel'"
    class="p-5 w-full border rounded-3xl border-outline flex items-center justify-between"
  >
    <div class="flex items-center gap-2">
      <UiIcon :icon="BedDoubleIcon" size="20" />
      <div class="heading-xs font-bold">{{ text }}</div>
    </div>
    <DropdownFlowbite />
  </div>

  <div
    v-else
    class="p-3 md:p-5 border border-outline rounded-3xl hover:bg-gray-50 transition cursor-pointer w-full"
    @click="$emit('click')"
  >
    <div class="flex items-start md:items-center gap-5">
      <div
        v-if="isLoadingImage"
        class="animate-pulse w-full h-full bg-gray-300"
      ></div>

      <NuxtImg
        v-else
        :src="photo ? photo : resolvedThumbnail"
        alt="Thumbnail"
        class="size-[81px] md:size-[103px] rounded-[20px] object-cover"
        width="103"
        height="103"
      />

      <div>
        <div class="flex items-start gap-2 mb-2">
          <div class="mt-1">
            <UiIcon :icon="Hotel02Icon" size="20" v-if="type === 'Hotel'" />
            <UiIcon
              :icon="Airplane01Icon"
              size="20"
              v-if="type === 'Transport'"
            />
            <UiIcon
              :icon="ServingFoodIcon"
              size="20"
              v-if="type === 'Food & Drink'"
            />
            <UiIcon
              :icon="BeachIcon"
              size="20"
              v-if="type === 'Attraction' || type === 'Cultural'"
            />
          </div>

          <h1 class="headline-s font-bold text-base md:text-xl">{{ name }}</h1>
        </div>

        <div class="md:flex items-center gap-3 mb-0 md:mb-5">
          <div
            class="flex items-center gap-1 text-inverse-surface md:text-on-surface-variant"
          >
            <UiIcon :icon="Clock01Icon" size="20" class="" />
            <span class="text-sm md:text-base">
              {{ timeText }}
            </span>
          </div>
          <div
            class="h-4 w-1 bg-outline text-sm md:text-base hidden md:inline"
            v-if="priceText > 0"
          ></div>

          <div class="flex gap-3">
            <div
              class="flex items-center gap-1 text-inverse-surface md:text-on-surface-variant mt-1 md:mt-0"
              v-if="priceText > 0"
            >
              <UiIcon :icon="Money02Icon" size="20" />
              <span class="text-sm md:text-base">
                {{ formatNumber(priceText) }}
              </span>
            </div>
            <div
              class="flex items-center gap-1 text-inverse-surface md:text-on-surface-variant mt-1 md:mt-0"
              v-if="transportationCost && transportationCost > 0"
            >
              <UiIcon :icon="Car01Icon" size="20" />
              <span class="text-sm md:text-base">
                {{ formatNumber(transportationCost) }}
              </span>
            </div>
          </div>
        </div>
        <div class="items-center gap-5 hidden md:flex" v-if="!isViewOnly">
          <div class="text-sm font-semibold">
            <a
              :href="googleMapsUrl"
              target="_blank"
              class="flex gap-2"
              @click.stop.prevent="$emit('direction')"
            >
              <UiIcon :icon="MapsIcon" size="20" />
              <span>Direction</span>
            </a>
          </div>
          <div
            class="flex items-center gap-1 text-primary cursor-pointer"
            @click.stop="$emit('edit')"
          >
            <UiIcon :icon="Edit02Icon" size="20" />
            <h1 class="text-sm font-bold">Edit</h1>
          </div>
          <div
            class="flex items-center gap-1 text-danger cursor-pointer"
            @click.stop="$emit('delete')"
          >
            <UiIcon :icon="Delete01Icon" size="20" />
            <h1 class="text-sm font-bold">Delete</h1>
          </div>
        </div>
      </div>
    </div>

    <div class="flex items-center gap-5 md:hidden mt-3" v-if="!isViewOnly">
      <div
        class="flex items-center gap-1 text-primary cursor-pointer"
        @click.stop="$emit('edit')"
      >
        <UiIcon :icon="Edit02Icon" size="20" />
        <h1 class="text-sm font-bold">Edit</h1>
      </div>
      <div
        class="flex items-center gap-1 text-danger cursor-pointer"
        @click.stop="$emit('delete')"
      >
        <UiIcon :icon="Delete01Icon" size="20" />
        <h1 class="text-sm font-bold">Delete</h1>
      </div>
      <div class="text-sm font-semibold">
        <a :href="googleMapsUrl" target="_blank" class="flex gap-2" @click.stop>
          <span>Direction</span>
          <UiIcon :icon="MapsIcon" size="20" />
        </a>
      </div>
    </div>
  </div>
  <div class="flex items-center gap-4" v-if="!isLastItem">
    <div
      class="py-4 border-l ml-8 pl-4 border-dashed border-gray-300 text-inverse-surface text-sm"
    >
      {{ distanceKm }} KM
    </div>
    <div class="flex items-center gap-2" v-if="vehicle !== '-'">
      <UiIcon
        :icon="Car01Icon"
        size="20"
        v-if="vehicle === 'mobil' || vehicle === 'car'"
      />
      <UiIcon
        :icon="Motorbike01Icon"
        size="20"
        v-if="vehicle === 'motor' || vehicle === 'motorbike'"
      />
      <div class="text-base font-medium capitalize">{{ vehicle }}</div>
    </div>
    <span v-if="transportation_cost_estimate !== '0'">-</span>
    <div
      class="flex items-center gap-2"
      v-if="transportation_cost_estimate !== '0'"
    >
      <UiIcon :icon="Money02Icon" size="20" />
      <div class="text-base font-medium capitalize">
        {{ formatNumber(transportation_cost_estimate) }}
      </div>
    </div>
  </div>
</template>

<script setup>
import {
  BedDoubleIcon,
  Motorbike01Icon,
  Clock01Icon,
  Delete01Icon,
  Edit02Icon,
  Money02Icon,
  MapsIcon,
  Airplane01Icon,
  ServingFoodIcon,
  BeachIcon,
  Hotel02Icon,
  Car01Icon,
} from "@hugeicons/core-free-icons";
import DropdownFlowbite from "../../ui/DropdownFlowbite.vue";
import { ref, watchEffect } from "vue";
import { formatNumber } from "@/utils/format";

const props = defineProps({
  order: { type: Number, default: 0 },
  type: { type: String, default: "destination" },
  title: { type: String, default: "" },
  name: { type: String, default: "" },
  text: { type: String, default: "" },
  timeText: { type: String, default: "" },
  priceText: { type: Number, default: "" },
  thumbnail: { type: String, default: "" },
  distanceKm: { type: Number, default: "" },
  googleMapsUrl: { type: String, default: "" },
  photo: { type: String, default: "" },
  vehicle: { type: String, default: "" },
  transportation_cost_estimate: { type: Number, default: "" },
  isViewOnly: { type: Boolean, default: false },
  isLastItem: { type: Boolean, default: false },
});

const resolvedThumbnail = ref("");
const isLoadingImage = ref(true);
const emit = defineEmits(["click", "edit", "delete", "direction"]);

watchEffect(async () => {
  if (props.photo && props.photo !== "") {
    isLoadingImage.value = false;
    resolvedThumbnail.value = props.photo;
    return;
  }

  try {
    isLoadingImage.value = true;

    let query = props.name || "wisata";
    let res = await $fetch(`/api/unsplash?query=${encodeURIComponent(query)}`);

    if (!res?.image) {
      res = await $fetch(`/api/unsplash?query=wisata`);
    }

    resolvedThumbnail.value = res?.image || "";
  } catch (e) {
    console.error("Gagal memuat gambar Unsplash:", e);
    resolvedThumbnail.value = "";
  } finally {
    isLoadingImage.value = false;
  }
});
</script>
