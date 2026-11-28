<script lang="ts" setup>
defineProps<{
  label: string
  icon?: string
}>()

const model = defineModel<boolean>({ required: true })
</script>

<template>
  <button
    :aria-checked="model"
    :class="model ? 'border-primary bg-primary/5' : 'border-main-border bg-surface'"
    class="flex min-h-12 w-full items-center justify-between gap-3 rounded-xl border px-3 py-2 text-start transition-colors hover:bg-gray-100"
    role="switch"
    type="button"
    @click="model = !model"
  >
    <span class="flex items-center gap-2 text-sm font-medium">
      <Icon
        v-if="icon"
        :class="model ? 'text-primary' : 'text-gray-500'"
        :name="icon"
        class="text-xl"
      />
      {{ label }}
    </span>

    <span
      :class="model ? 'bg-primary' : 'bg-gray-300'"
      aria-hidden="true"
      class="relative h-6 w-11 shrink-0 rounded-full transition-colors"
    >
      <span
        :class="model && '-translate-x-5'"
        class="absolute start-0.5 top-0.5 size-5 rounded-full bg-white shadow transition-transform"
      />
    </span>
  </button>
</template>
