<script lang="ts" setup>
import type { TrainStop } from '~/types/train'
import { toPersianDigits } from '~/utils/format'
import { formatDuration } from '~/utils/train/duration'

defineProps<{
  departure: TrainStop
  arrival: TrainStop
  durationMinutes: number | null
}>()
</script>

<template>
  <div class="flex items-center gap-3 sm:gap-5">
    <div class="shrink-0">
      <p class="text-2xl font-extrabold tabular-nums sm:text-3xl">
        {{ toPersianDigits(departure.clock) }}
      </p>
      <p class="text-sm font-medium">
        {{ departure.cityName }}
      </p>
      <p class="text-xs text-gray-500">
        {{ toPersianDigits(departure.dateLabel) }}
      </p>
    </div>

    <!-- dot, dashed line with the train on it, dot -->
    <div class="min-w-0 flex-1">
      <p
        v-if="durationMinutes !== null"
        class="mb-1 flex items-center justify-center gap-1 text-xs text-gray-500"
      >
        <Icon class="text-sm" name="lucide:clock-3" />
        {{ formatDuration(durationMinutes) }}
      </p>
      <div aria-hidden="true" class="relative h-6">
        <div class="absolute inset-x-1 top-1/2 border-t-2 border-dashed border-gray-300" />
        <span
          class="absolute start-0 top-1/2 size-3 -translate-y-1/2 rounded-full border-2 border-primary bg-surface"
        />
        <span class="absolute end-0 top-1/2 size-3 -translate-y-1/2 rounded-full bg-primary" />
        <span
          class="absolute inset-x-0 top-1/2 mx-auto grid w-fit -translate-y-1/2 place-items-center bg-surface px-1.5 text-primary"
        >
          <Icon class="text-2xl" name="lucide:train-front" />
        </span>
      </div>
    </div>

    <div class="shrink-0 text-end">
      <p class="text-2xl font-extrabold tabular-nums sm:text-3xl">
        {{ toPersianDigits(arrival.clock) }}
      </p>
      <p class="text-sm font-medium">
        {{ arrival.cityName }}
      </p>
      <p class="text-xs text-gray-500">
        {{ toPersianDigits(arrival.dateLabel) }}
      </p>
    </div>
  </div>
</template>
