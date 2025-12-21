<template>
  <div
    v-if="show"
    class="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
  >
    <div
      class="bg-white w-full md:w-[600px] md:rounded-[24px] shadow-xl p-5 md:p-8 relative h-screen md:h-auto"
    >
      <button
        class="text-[16px] p-2 w-8 h-8 rounded-full leading-none bg-surface-tint text-on-surface hover:text-primary cursor-pointer absolute right-8 top-8 hidden md:inline"
        @click="$emit('close')"
        aria-label="Close dialog"
      >
        ✕
      </button>
      <h2
        class="text-base md:text-xl font-semibold md:font-bold mb-4 flex gap-3"
      >
        <UiIcon
          :icon="ArrowLeft01Icon"
          size="24"
          @click="$emit('close')"
          class="inline md:hidden"
        />
        Edit Itinerary
      </h2>

      <form @submit.prevent="handleSubmit">
        <div
          class="p-3 md:p-5 border border-outline rounded-3xl flex justify-between items-start hover:bg-gray-50 transition cursor-pointer mb-4"
          @click.stop="emit('open-add-itinerary', props.selectedId)"
        >
          <div class="flex items-center gap-5">
            <NuxtImg
              :src="resolvedThumbnail"
              alt="Thumbnail"
              class="size-[62px] rounded-[12px] object-cover"
              width="62"
              height="62"
              loading="lazy"
            />

            <div>
              <div class="flex items-center gap-2 mb-1 md:mb-2">
                <UiIcon
                  :icon="BedDoubleIcon"
                  size="20"
                  v-if="form.type === 'Hotel'"
                />
                <UiIcon
                  :icon="Airplane01Icon"
                  size="20"
                  v-if="form.type === 'Transport'"
                />
                <UiIcon
                  :icon="ServingFoodIcon"
                  size="20"
                  v-if="form.type === 'Food & Drink'"
                />
                <UiIcon
                  :icon="BeachIcon"
                  size="20"
                  v-if="form.type === 'Attraction'"
                />

                <h1
                  class="headline-s font-semibold md:font-bold text-base md:text-lg"
                >
                  {{ form.name }}
                </h1>
              </div>
              <div
                class="text-inverse-surface font-medium text-xs md:text-base flex gap-2"
              >
                <UiIcon :icon="Location01Icon" size="20" />
                {{ form.address }}
              </div>
            </div>
          </div>
        </div>
        <div class="grid grid-cols-2 gap-3">
          <UiInputDate
            v-model="form.date"
            label="Date"
            class="w-full"
            :error="errors.date"
            :disabled="true"
          />
          <UiInput
            v-model="form.priceText"
            label="Budget"
            :prefix="'Rp'"
            type="number"
            inputmode="numeric"
            placeholder="0"
            :error="errors.priceText"
          />
        </div>
        <div class="space-y-4">
          <div></div>

          <div class="hidden">
            <label class="text-sm font-semibold mb-1 block">Name</label>
            <input
              v-model="form.name"
              type="text"
              class="w-full border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
            />
            <p v-if="errors.name" class="text-red-500 text-xs mt-1">
              {{ errors.name }}
            </p>
          </div>

          <div class="grid grid-cols-2 gap-3">
            <div>
              <label class="text-xs md:text-sm font-semibold mb-1 block"
                >Start Time</label
              >
              <input
                v-model="form.startTime"
                type="time"
                class="text-sm md:text-base w-full border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <p v-if="errors.startTime" class="text-red-500 text-xs mt-1">
                {{ errors.startTime }}
              </p>
            </div>
            <div>
              <label class="text-xs md:text-sm font-semibold mb-1 block"
                >End Time</label
              >
              <input
                v-model="form.endTime"
                type="time"
                class="text-sm md:text-base w-full border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <p v-if="errors.endTime" class="text-red-500 text-xs mt-1">
                {{ errors.endTime }}
              </p>
            </div>
          </div>

          <div>
            <label class="text-xs md:text-sm font-semibold mb-1 block"
              >Notes</label
            >
            <textarea
              v-model="form.notes"
              rows="3"
              placeholder="Add more details..."
              class="text-sm md:text-base w-full border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary resize-none"
            ></textarea>
          </div>
        </div>

        <div
          class="flex justify-center mt-8 absolute md:relative bottom-0 left-0 right-0 shadow-mobile p-5 pt-3 md:p-0 gap-4 bg-white"
        >
          <button
            type="submit"
            class="px-8 py-4 text-white rounded-full text-sm cursor-pointer bg-on-surface w-full md:w-auto"
          >
            Save changes
          </button>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup>
import { reactive, watch, ref, watchEffect } from "vue";
import { ArrowLeft01Icon } from "@hugeicons/core-free-icons";
import {
  Location01Icon,
  BedDoubleIcon,
  BeachIcon,
  ServingFoodIcon,
  Airplane01Icon,
} from "@hugeicons/core-free-icons";

const props = defineProps({
  show: Boolean,
  item: Object,
  selectedId: String,
});

const emit = defineEmits(["close", "save", "open-add-itinerary"]);
const resolvedThumbnail = ref("");
const itineraryActiveTab = useState("itineraryActiveTab");

const form = reactive({
  name: "",
  startTime: "",
  endTime: "",
  priceText: 0,
  type: "",
  address: "",
  notes: "",
  date: "",
});

const errors = reactive({
  name: "",
  startTime: "",
  endTime: "",
  priceText: "",
});

watch(
  () => props.item,
  (val) => {
    if (val) {
      form.name = val.name || "";
      form.priceText = val.cost_estimate || 0;
      form.type = val.category || "";
      form.address = val.address || "";
      form.notes = val.notes || "";
      form.date = itineraryActiveTab.value
        ? new Date(itineraryActiveTab.value)
        : "";

      if (val.time) {
        const [start, end] = val.time.split("-").map((t) => t.trim());
        form.startTime = start || "";
        form.endTime = end || "";
      } else {
        form.startTime = "";
        form.endTime = "";
      }
    }
  },
  { immediate: true }
);

watchEffect(async () => {
  if (!props.item?.name) return;
  try {
    const res = await $fetch(
      `/api/unsplash?query=${encodeURIComponent(props.item.name)}`
    );
    if (res?.image) {
      resolvedThumbnail.value = res.image;
    }
  } catch (e) {
    console.error("Gagal memuat gambar Unsplash:", e);
  }
});

const validate = () => {
  let isValid = true;
  errors.name = form.name ? "" : "Name is required";
  errors.startTime = form.startTime ? "" : "Start time is required";
  errors.endTime = form.endTime ? "" : "End time is required";
  errors.priceText = form.priceText > 0 ? "" : "Budget must be greater than 0";
  if (form.startTime && form.endTime) {
    const start = form.startTime;
    const end = form.endTime;

    errors.startTime = "";
    errors.endTime = "";

    if (start === end) {
      errors.startTime = "Start time cannot be the same as end time";
      errors.endTime = "End time cannot be the same as start time";
      isValid = false;
    } else if (start > end) {
      errors.startTime = "Start time cannot be later than end time";
      errors.endTime = "End time cannot be earlier than start time";
      isValid = false;
    }
  }
  if (errors.name || errors.startTime || errors.endTime || errors.priceText) {
    isValid = false;
  }
  return isValid;
};

const handleSubmit = () => {
  if (!validate()) return;

  const timeText = `${form.startTime} - ${form.endTime}`;

  emit("save", {
    ...form,
    timeText,
    uuid: props.item?.uuid,
  });
};
</script>
