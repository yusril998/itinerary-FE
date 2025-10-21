<template>
  <transition name="drawer-slide">
    <div
      v-if="show"
      class="fixed inset-0 z-50 flex justify-end"
      @click.self="close"
    >
      <div
        class="bg-white w-2xl h-full sm:h-auto p-6 sm:p-8 shadow-lg relative overflow-y-auto"
      >
        <!-- Tombol close -->
        <button
          class="absolute top-3 right-3 text-gray-400 hover:text-gray-600"
          @click="close"
        >
          ✕
        </button>

        <!-- Loading -->
        <div v-if="loading" class="text-center py-20 text-gray-500">
          Memuat data...
        </div>

        <!-- Data berhasil dimuat -->
        <div v-else-if="data">
          <!-- Galeri Gambar -->
          <div class="grid grid-cols-3 gap-3 mb-4">
            <img
              v-for="(img, i) in data.images"
              :key="i"
              :src="img"
              alt="Foto destinasi"
              class="w-full h-48 object-cover rounded-xl"
            />
          </div>

          <h2 class="text-2xl font-semibold mb-1">{{ data.name }}</h2>
          <p class="text-gray-500 mb-2">📍 {{ data.location.display_name }}</p>
          <p class="text-gray-700 leading-relaxed mb-4">
            {{ description }}
          </p>

          <iframe
            v-if="data.location.lat"
            class="w-full h-64 rounded-lg border-0 mt-4"
            :src="`https://www.openstreetmap.org/export/embed.html?bbox=${data.location.lon}%2C${data.location.lat}%2C${data.location.lon}%2C${data.location.lat}&layer=mapnik`"
          ></iframe>
        </div>

        <!-- Jika gagal -->
        <div v-else class="text-center text-gray-500 py-10">
          Gagal memuat data.
        </div>
      </div>
    </div>
  </transition>
</template>

<script setup>
import { ref, watch } from "vue";
import { useFetch } from "#app";

const props = defineProps({
  show: Boolean,
  name: String,
  description: String,
});
const emit = defineEmits(["close"]);
const close = () => emit("close");

const data = ref(null);
const loading = ref(false);

watch(
  () => props.name,
  async (val) => {
    if (!val) return;
    loading.value = true;
    try {
      const { data: result, error } = await useFetch(`/api/location`, {
        query: { name: val },
      });
      if (!error.value) {
        data.value = result.value;
      } else {
        console.error("Fetch error:", error.value);
      }
    } catch (e) {
      console.error("Exception:", e);
    } finally {
      loading.value = false;
    }
  },
  { immediate: true }
);
</script>

<style scoped>
.drawer-slide-enter-active,
.drawer-slide-leave-active {
  transition: transform 0.4s ease-in-out, opacity 0.3s ease-in-out;
}

.drawer-slide-enter-from {
  transform: translateX(100%);
  opacity: 0;
}

.drawer-slide-enter-to {
  transform: translateX(0);
  opacity: 1;
}

.drawer-slide-leave-from {
  transform: translateX(0);
  opacity: 1;
}

.drawer-slide-leave-to {
  transform: translateX(100%);
  opacity: 0;
}
</style>
