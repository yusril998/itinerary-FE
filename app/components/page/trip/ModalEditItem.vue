<template>
  <div
    v-if="show"
    class="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
  >
    <div class="bg-white w-[600px] rounded-[24px] shadow-xl p-8 relative">
      <button
        class="text-[16px] p-2 rounded-full leading-none bg-surface-tint text-on-surface hover:text-primary cursor-pointer absolute right-8 top-8"
        @click="$emit('close')"
        aria-label="Close dialog"
      >
        ✕
      </button>
      <h2 class="text-lg font-bold mb-4">Edit Itinerary</h2>

      <form @submit.prevent="handleSubmit">
        <div
          class="p-5 border border-outline rounded-3xl flex justify-between items-start hover:bg-gray-50 transition cursor-pointer mb-4"
          @click="$emit('click')"
        >
          <div class="flex items-center gap-5">
            <img
              :src="resolvedThumbnail"
              alt="thumbnail"
              class="size-[62px] rounded-[12px] object-cover"
            />

            <div>
              <div class="flex items-center gap-2 mb-2">
                <UiIcon :icon="Beach02Icon" size="20" v-if="type === 'hotel'" />
                <UiIcon
                  :icon="BedDoubleIcon"
                  size="20"
                  v-if="type === 'akomodasi'"
                />
                <UiIcon
                  :icon="Airplane01Icon"
                  size="20"
                  v-if="type === 'transportasi'"
                />
                <UiIcon
                  :icon="ServingFoodIcon"
                  size="20"
                  v-if="type === 'makanan'"
                />
                <UiIcon
                  :icon="BeachIcon"
                  size="20"
                  v-if="type === 'tempat wisata'"
                />

                <h1 class="headline-s font-bold text-xl">{{ form.name }}</h1>
              </div>
            </div>
          </div>
        </div>

        <div class="space-y-4">
          <div>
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

          <div>
            <label class="text-sm font-semibold mb-1 block">Time</label>
            <input
              v-model="form.timeText"
              type="text"
              placeholder="e.g. 09:00-11:00"
              class="w-full border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
            />
            <p v-if="errors.timeText" class="text-red-500 text-xs mt-1">
              {{ errors.timeText }}
            </p>
          </div>

          <div>
            <label class="text-sm font-semibold mb-1 block">Budget</label>
            <input
              v-model.number="form.priceText"
              type="number"
              class="w-full border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
            />
            <p v-if="errors.priceText" class="text-red-500 text-xs mt-1">
              {{ errors.priceText }}
            </p>
          </div>
        </div>

        <div class="flex justify-center gap-3 mt-6">
          <button
            type="submit"
            class="px-8 py-4 text-white rounded-full text-sm cursor-pointer bg-on-surface"
          >
            Save changes
          </button>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup>
import { reactive, watch } from "vue";

const props = defineProps({
  show: Boolean,
  item: Object,
});

const emit = defineEmits(["close", "save"]);
const resolvedThumbnail = ref("");

const form = reactive({
  name: "",
  timeText: "",
  priceText: 0,
  type: "",
});

const errors = reactive({
  name: "",
  timeText: "",
  priceText: "",
  type: "",
});

watch(
  () => props.item,
  (val) => {
    if (val) {
      form.name = val.name || "";
      form.timeText = val.time || "";
      form.priceText = val.cost_estimate || 0;
      form.type = val.type || "";
    }
  },
  { immediate: true }
);

watchEffect(async () => {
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
  errors.name = form.name ? "" : "Name tidak boleh kosong";
  errors.timeText = form.timeText ? "" : "Time tidak boleh kosong";
  errors.priceText = form.priceText > 0 ? "" : "Price harus lebih dari 0";

  if (errors.name || errors.timeText || errors.priceText) {
    isValid = false;
  }

  return isValid;
};

const handleSubmit = () => {
  if (!validate()) return;
  emit("save", { ...form, uuid: props.item?.uuid });
};
</script>
