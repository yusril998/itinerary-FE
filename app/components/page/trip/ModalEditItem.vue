<template>
  <div
    v-if="show"
    class="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
  >
    <div class="bg-white w-[420px] rounded-2xl shadow-xl p-6">
      <h2 class="text-lg font-bold mb-4">Edit Item</h2>

      <form @submit.prevent="handleSubmit">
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
            <label class="text-sm font-semibold mb-1 block">Price (Rp)</label>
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

        <div class="flex justify-end gap-3 mt-6">
          <button
            type="button"
            @click="$emit('close')"
            class="px-4 py-2 border border-gray-200 rounded-lg text-sm hover:bg-gray-100 cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="submit"
            class="px-4 py-2 bg-primary text-white rounded-lg text-sm cursor-pointer"
          >
            Save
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

const form = reactive({
  name: "",
  timeText: "",
  priceText: 0,
});

const errors = reactive({
  name: "",
  timeText: "",
  priceText: "",
});

watch(
  () => props.item,
  (val) => {
    if (val) {
      form.name = val.name || "";
      form.timeText = val.time || "";
      form.priceText = val.cost_estimate || 0;
    }
  },
  { immediate: true }
);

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
  emit("save", { ...form });
};
</script>
