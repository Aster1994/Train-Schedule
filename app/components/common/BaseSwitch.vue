<script setup lang="ts">
defineProps<{
  label: string
  icon?: string
}>()

const model = defineModel<boolean>({ required: true })
</script>

<template>
  <button
    type="button"
    role="switch"
    :aria-checked="model"
    class="flex min-h-12 w-full items-center justify-between gap-3 rounded-xl border px-3 py-2 text-start transition-colors hover:bg-gray-100"
    :class="model ? 'border-primary bg-primary/5' : 'border-main-border bg-surface'"
    @click="model = !model"
  >
    <span class="flex items-center gap-2 text-sm font-medium">
      <Icon
        v-if="icon"
        :name="icon"
        class="text-xl"
        :class="model ? 'text-primary' : 'text-gray-500'"
      />
      {{ label }}
    </span>

    <span
      class="relative h-6 w-11 shrink-0 rounded-full transition-colors"
      :class="model ? 'bg-primary' : 'bg-gray-300'"
      aria-hidden="true"
    >
      <span
        class="absolute start-0.5 top-0.5 size-5 rounded-full bg-white shadow transition-transform"
        :class="model && 'ltr:translate-x-5 rtl:-translate-x-5'"
      />
    </span>
  </button>
</template>
