<script lang="ts" setup>
const colorMode = useColorMode()
const isDark = computed(() => colorMode.value === 'dark')

function toggleTheme() {
  colorMode.preference = isDark.value ? 'light' : 'dark'
}
</script>

<template>
  <ClientOnly>
    <BaseButton
      :aria-label="isDark ? 'تغییر به حالت روشن' : 'تغییر به حالت تیره'"
      :prepend-icon="isDark ? 'lucide:sun' : 'lucide:moon'"
      icon-only
      variant="outline"
      @click="toggleTheme"
    />
    <template #fallback>
      <span class="block size-11" />
    </template>
  </ClientOnly>
</template>
