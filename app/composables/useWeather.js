import { ref } from "vue";

export function useWeather() {
  const weather = ref(null);
  const weatherLoading = ref(false);
  const weatherError = ref(null);

  async function fetchWeather(lat, lon) {
    if (!lat || !lon) return;
    weatherLoading.value = true;
    weatherError.value = null;

    try {
      const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,apparent_temperature,weathercode,wind_speed_10m,visibility,uv_index&daily=weathercode,temperature_2m_max,temperature_2m_min,apparent_temperature_max,apparent_temperature_min&timezone=auto`;

      const res = await fetch(url);
      if (!res.ok) throw new Error("Failed to fetch weather data");
      const json = await res.json();
      weather.value = json;
    } catch (err) {
      console.error("Error fetching weather:", err);
      weatherError.value = err.message;
    } finally {
      weatherLoading.value = false;
    }
  }

  function weatherCodeToText(code) {
    const map = {
      0: "☀️", // Clear sky
      1: "🌤️", // Mainly clear
      2: "⛅", // Partly cloudy
      3: "☁️", // Overcast
      45: "🌫️", // Fog
      48: "🌁", // Depositing rime fog
      51: "🌦️", // Light drizzle
      53: "🌦️", // Moderate drizzle
      55: "🌧️", // Dense drizzle
      56: "🌧️", // Light freezing drizzle
      57: "🌧️", // Dense freezing drizzle
      61: "🌦️", // Slight rain
      63: "🌧️", // Moderate rain
      65: "🌧️", // Heavy rain
      66: "🌧️", // Light freezing rain
      67: "🌧️", // Heavy freezing rain
      71: "🌨️", // Slight snow fall
      73: "🌨️", // Moderate snow fall
      75: "❄️", // Heavy snow fall
      77: "❄️", // Snow grains
      80: "🌦️", // Slight rain showers
      81: "🌧️", // Moderate rain showers
      82: "⛈️", // Violent rain showers
      85: "🌨️", // Slight snow showers
      86: "❄️", // Heavy snow showers
      95: "⛈️", // Thunderstorm
      96: "⛈️", // Thunderstorm with slight hail
      99: "🌩️", // Thunderstorm with heavy hail
    };
    return map[code] || "Unknown";
  }

  function toFahrenheit(celsius) {
    return (celsius * 9) / 5 + 32;
  }

  return {
    weather,
    weatherLoading,
    weatherError,
    fetchWeather,
    weatherCodeToText,
    toFahrenheit,
  };
}
