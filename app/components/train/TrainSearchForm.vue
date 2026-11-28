<script lang="ts" setup>
import { CITIES } from '~/constants/train'
import type { SelectOption } from '~/types/common'
import type { DateRange } from '~/utils/date'

defineProps<{
  dateRange: DateRange | null
  isLoading: boolean
  errorMessage: string
}>()

const emit = defineEmits<{
  search: []
}>()

const from = defineModel<number>('from', { required: true })
const to = defineModel<number>('to', { required: true })
const date = defineModel<string>('date', { required: true })

const cityOptions: SelectOption<number>[] = CITIES.map((city) => ({
  value: city.id,
  label: city.name,
}))

function swapCities() {
  const oldFrom = from.value
  from.value = to.value
  to.value = oldFrom
}
</script>

<template>
  <form class="card p-4 shadow-popover md:p-6" novalidate @submit.prevent="emit('search')">
    <div
      class="grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(0,0.9fr)_auto] lg:items-end"
    >
      <div
        class="grid gap-3 sm:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] sm:items-end lg:col-span-2"
      >
        <BaseSelect
          v-model="from"
          :options="cityOptions"
          label="مبدأ"
          prepend-icon="lucide:circle-dot"
        />

        <BaseButton
          aria-label="جابه‌جایی مبدأ و مقصد"
          class="mx-auto sm:mb-0.5"
          icon-only
          variant="secondary"
          @click="swapCities"
        >
          <Icon class="text-xl sm:!hidden" name="lucide:arrow-up-down" />
          <Icon class="!hidden text-xl sm:!inline" name="lucide:arrow-left-right" />
        </BaseButton>

        <BaseSelect
          v-model="to"
          :options="cityOptions"
          label="مقصد"
          prepend-icon="lucide:map-pin"
        />
      </div>

      <BaseDatePicker
        v-if="dateRange && date"
        v-model="date"
        :max="dateRange.max"
        :min="dateRange.min"
        label="تاریخ سفر"
      />
      <div v-else aria-hidden="true" class="h-[4.625rem] animate-pulse rounded-xl bg-gray-100" />

      <BaseButton
        :loading="isLoading"
        class="w-full lg:w-auto"
        prepend-icon="lucide:search"
        size="lg"
        type="submit"
      >
        جست‌وجوی قطار
      </BaseButton>
    </div>

    <p
      v-if="errorMessage"
      class="mt-3 flex items-center gap-2 text-sm font-medium text-danger"
      role="alert"
    >
      <Icon class="text-lg" name="lucide:circle-alert" />
      {{ errorMessage }}
    </p>
  </form>
</template>
