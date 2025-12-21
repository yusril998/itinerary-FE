<template>
  <div class="h-screen bg-surface-tint flex flex-col md:flex-row">
    <div class="flex-1 flex flex-col">
      <LayoutHeader isShowLogo />

      <div class="h-[calc(100%-86px)] flex items-center justify-center">
        <div class="text-center">
          <NuxtImg
            src="/images/auth/404.webp"
            class="w-[293px] md:block hidden object-contain max-h-[195px] mb-8 mx-auto"
            alt="404 Not Found"
            width="293"
            height="195"
            loading="lazy"
            format="webp"
          />
          <div class="text-[28px] font-semibold mb-4">404 Not Found</div>
          <div class="text-lg text-on-surface-variant">
            Halaman yang Anda cari tidak ditemukan
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const props = defineProps({
  error: Object,
});

// Fungsi ini membersihkan state error saat user navigasi
const clearError = useError();
</script>
