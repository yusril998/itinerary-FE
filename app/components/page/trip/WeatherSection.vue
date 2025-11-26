<template>
  <div class="text-on-surface">
    <div class="text-base md:text-xl font-semibold mb-4 md:mb-5">Weather</div>

    <div v-if="weatherLoading" class="text-gray-500">
      Loading weather data...
    </div>

    <div v-else-if="weather">
      <div
        class="border rounded-xl md:rounded-[24px] p-4 md:p-6 md:flex border-gray-200"
      >
        <div class="md:w-5/12 text-center">
          <div class="text-[80px] md:text-[100px] -mt-5">
            {{ weatherCodeToText(weather.current.weathercode) }}
          </div>
          <div class="mb-1 text-xs md:text-base">
            Today,
            {{
              new Date(weather.current.time).toLocaleDateString(undefined, {
                day: "numeric",
                month: "short",
              })
            }}
          </div>

          <div class="text-[30px] md:text-[52px] font-semibold">
            {{ weather.current.temperature_2m }}°
          </div>
          <div class="mt-1 text-xs md:text-base mb-4 md:mb-0">
            Feels like {{ weather.current.apparent_temperature }}°
          </div>
        </div>
        <div class="md:w-7/12 space-y-3 text-sm md:text-base">
          <div class="border rounded-xl p-3 md:p-4 flex border-gray-200">
            <div class="flex-grow flex gap-2 items-center">
              <UiIcon :icon="ThermometerWarmIcon" size="20" />
              <span>Fahrenheit</span>
            </div>
            <div class="flex-none font-semibold">
              {{ toFahrenheit(weather.current.temperature_2m).toFixed(1) }}°
            </div>
          </div>
          <div class="border rounded-xl p-3 md:p-4 flex border-gray-200">
            <div class="flex-grow flex gap-2 items-center">
              <UiIcon :icon="FastWindIcon" size="20" />
              <span>Wind</span>
            </div>
            <div class="flex-none font-semibold">
              {{ weather.current.wind_speed_10m }} km/h
            </div>
          </div>
          <div class="border rounded-xl p-3 md:p-4 flex border-gray-200">
            <div class="flex-grow flex gap-2 items-center">
              <UiIcon :icon="EyeIcon" size="20" />
              <span>Visibility</span>
            </div>
            <div class="flex-none font-semibold">
              {{ (weather.current.visibility / 1000).toFixed(1) }} km
            </div>
          </div>
          <div class="border rounded-xl p-3 md:p-4 flex border-gray-200">
            <div class="flex-grow flex gap-2 items-center">
              <UiIcon :icon="Sun03Icon" size="20" />
              <span>UV Index</span>
            </div>
            <div class="flex-none font-semibold">
              {{ weather.current.uv_index }}
            </div>
          </div>
        </div>
      </div>

      <div
        class="mt-5 grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5 text-sm md:text-base"
      >
        <div
          v-for="(date, index) in weather.daily.time.slice(1, 7)"
          :key="index"
          class="border rounded-[10px] md:rounded-[16px] p-2 md:p-4 flex items-center border-gray-200"
        >
          <div class="flex-1 flex gap-4 items-center">
            <div
              class="w-8 md:w-10 h-8 md:h-10 rounded-full border border-gray-200 flex items-center justify-center"
            >
              {{ weatherCodeToText(weather.daily.weathercode[index + 1]) }}
            </div>
            <div class="font-semibold text-sm md:text-lg">
              {{
                (
                  (weather.daily.temperature_2m_max[index + 1] +
                    weather.daily.temperature_2m_min[index + 1]) /
                  2
                ).toFixed(1)
              }}°
            </div>
          </div>
          <div class="flex-1 text-right">
            {{
              new Date(date).toLocaleDateString(undefined, {
                weekday: "short",
                day: "numeric",
                month: "short",
              })
            }}
          </div>
        </div>
      </div>
    </div>

    <div v-else class="text-gray-500">Weather data not available.</div>
  </div>
</template>

<script setup>
import {
  ThermometerWarmIcon,
  FastWindIcon,
  EyeIcon,
  Sun03Icon,
} from "@hugeicons/core-free-icons";

defineProps({
  weather: Object,
  weatherLoading: Boolean,
  toFahrenheit: Function,
  weatherCodeToText: Function,
});
</script>
