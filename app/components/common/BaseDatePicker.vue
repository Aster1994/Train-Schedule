<script setup lang="ts">
import { DatePicker } from '@jalali-js/vue'
import { fromGregorian, type CalendarDate } from 'jalali-js'

const props = defineProps<{
  label: string
  min: string
  max: string
}>()

const model = defineModel<string>({ required: true })
const labelId = useId()

function toJalali(isoDate: string) {
  const [year = 0, month = 0, day = 0] = isoDate.split('-').map(Number)
  return fromGregorian({ year, month, day }, 'jalali')
}

const defaultDate: CalendarDate = { precision: 'date', system: 'jalali', ...toJalali(model.value) }
const rules = { minDate: toJalali(props.min), maxDate: toJalali(props.max) }

function onPick(value: unknown) {
  if (typeof value === 'string') model.value = value
}
</script>

<template>
  <div role="group" :aria-labelledby="labelId">
    <span :id="labelId" class="mb-1.5 block text-sm font-medium text-gray-700">{{ label }}</span>

    <div class="relative">
      <Icon
        name="lucide:calendar-days"
        class="pointer-events-none absolute inset-y-0 start-3 z-10 my-auto text-xl text-gray-500"
      />
      <DatePicker
        system="jalali"
        locale="fa"
        placeholder="انتخاب تاریخ"
        :default-date="defaultDate"
        :rules="rules"
        @update:model-value="onPick"
      />
    </div>
  </div>
</template>
