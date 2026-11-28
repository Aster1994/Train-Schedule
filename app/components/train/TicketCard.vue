<script lang="ts" setup>
import type { TrainOption } from '~/types/train'

defineProps<{
  option: TrainOption
}>()

const emit = defineEmits<{
  select: [option: TrainOption]
}>()
</script>

<template>
  <li class="card overflow-hidden">
    <article class="flex flex-col md:flex-row">
      <div class="flex-1 space-y-5 p-4 md:p-5">
        <div class="flex flex-wrap items-start justify-between gap-3">
          <div class="flex items-center gap-3">
            <span
              class="grid size-12 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary"
            >
              <Icon class="text-3xl" name="lucide:train-front" />
            </span>
            <div>
              <h3 class="text-lg font-bold leading-tight">
                {{ option.trainName }}
              </h3>
              <p class="text-sm text-gray-500">
                {{ option.companyName }}
                <span aria-hidden="true">·</span>
                قطار {{ toPersianDigits(option.trainNumber) }}
              </p>
            </div>
          </div>

          <span
            class="inline-flex items-center gap-1.5 rounded-full bg-secondary/10 px-3 py-1 text-sm font-semibold text-secondary"
          >
            <Icon class="text-base" name="lucide:armchair" />
            {{ option.className }}
          </span>
        </div>

        <TrainRail
          :arrival="option.arrival"
          :departure="option.departure"
          :duration-minutes="option.durationMinutes"
        />

        <ul class="flex flex-wrap gap-2 text-sm text-gray-700">
          <li class="inline-flex items-center gap-1.5 rounded-full bg-gray-100 px-2.5 py-1">
            <Icon class="text-base" name="lucide:users" />
            {{ option.compartmentType }}
          </li>
          <li
            v-if="option.hasAirConditioning"
            class="inline-flex items-center gap-1.5 rounded-full bg-gray-100 px-2.5 py-1"
          >
            <Icon class="text-base" name="lucide:snowflake" />
            تهویه
          </li>
          <li
            v-if="option.hasMedia"
            class="inline-flex items-center gap-1.5 rounded-full bg-gray-100 px-2.5 py-1"
          >
            <Icon class="text-base" name="lucide:tv" />
            صوتی و تصویری
          </li>
          <li
            v-if="option.isCancellable"
            class="inline-flex items-center gap-1.5 rounded-full bg-success/10 px-2.5 py-1 text-success"
          >
            <Icon class="text-base" name="lucide:undo-2" />
            قابل کنسلی
          </li>
        </ul>
      </div>

      <!-- price and button -->
      <div
        class="relative flex items-center justify-between gap-4 border-t border-dashed border-main-border p-4 md:w-64 md:shrink-0 md:flex-col md:justify-center md:gap-3 md:border-s md:border-t-0 md:p-5"
      >
        <span
          aria-hidden="true"
          class="absolute -start-2.5 -top-2.5 size-5 rounded-full border border-main-border bg-main-bg"
        />
        <span
          aria-hidden="true"
          class="absolute -end-2.5 -top-2.5 size-5 rounded-full border border-main-border bg-main-bg md:end-auto md:-start-2.5 md:top-auto md:-bottom-2.5"
        />

        <div class="md:text-center">
          <p class="text-2xl font-extrabold tabular-nums text-primary md:text-3xl">
            {{ formatNumber(option.price.amount) }}
            <span class="text-sm font-medium text-gray-500">تومان</span>
          </p>
          <p class="mt-0.5 text-sm text-gray-500">
            <Icon class="align-text-bottom text-base" name="lucide:ticket" />
            {{ toPersianDigits(option.capacity) }} ظرفیت باقی‌مانده
          </p>
        </div>

        <BaseButton
          append-icon="lucide:arrow-left"
          class="md:w-full"
          @click="emit('select', option)"
        >
          انتخاب
        </BaseButton>
      </div>
    </article>
  </li>
</template>
