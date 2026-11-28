<script lang="ts" setup>
defineProps<{
  icon: string
  title: string
  description?: string
  // errors are announced right away, other messages politely
  tone?: 'neutral' | 'error'
}>()
</script>

<template>
  <div
    :role="tone === 'error' ? 'alert' : 'status'"
    class="card flex flex-col items-center gap-2 px-6 py-12 text-center"
  >
    <span
      :class="tone === 'error' ? 'bg-danger/10 text-danger' : 'bg-primary/10 text-primary'"
      class="mb-2 grid size-16 place-items-center rounded-full"
    >
      <Icon :name="icon" class="text-4xl" />
    </span>
    <p :class="tone === 'error' && 'text-danger'" class="text-lg font-bold">
      {{ title }}
    </p>
    <p v-if="description" class="max-w-md text-sm text-gray-700">
      {{ description }}
    </p>
    <div v-if="$slots.default" class="mt-4 text-sm">
      <slot />
    </div>
  </div>
</template>
