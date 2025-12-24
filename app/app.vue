<template>
  <NuxtLayout>
    <Suspense>
      <NuxtPage />
      <template #fallback>
        <AppSkeleton />
      </template>
    </Suspense>
  </NuxtLayout>
</template>
