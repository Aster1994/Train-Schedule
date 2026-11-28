<script lang="ts" setup>
import { toPersianDigits } from '~/utils/format'

defineProps<{
  count: number
  total: number
  fromName: string
  toName: string
  dateLabel: string
}>()
</script>

<template>
  <div class="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
    <h2 class="flex items-center gap-2 text-xl font-bold md:text-2xl">
      {{ fromName }}
      <Icon class="text-primary" name="lucide:arrow-left" />
      {{ toName }}
    </h2>

    <p aria-live="polite" class="flex flex-wrap items-center gap-x-3 text-sm text-gray-700">
      <span class="flex items-center gap-1">
        <Icon class="text-lg text-gray-500" name="lucide:calendar-days" />
        {{ dateLabel }}
      </span>
      <span class="flex items-center gap-1">
        <Icon class="text-lg text-gray-500" name="lucide:ticket" />
        {{ toPersianDigits(count) }} گزینه
        <template v-if="count !== total">از {{ toPersianDigits(total) }}</template>
      </span>
    </p>
  </div>
</template>
