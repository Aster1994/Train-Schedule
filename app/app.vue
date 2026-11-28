<template>
  <div class="flex min-h-dvh flex-col rtl">
    <Header />
    <main class="flex-1 mt-24 mb-6">
      <NuxtPage />
    </main>
    <ToastContainer />
  </div>
</template>

<script lang="ts" setup></script>

<style scoped>
.rtl {
  direction: rtl;
}
</style>
