<script generic="T extends string | number" lang="ts" setup>
import type { SelectOption } from '~/types/common'

defineProps<{
  legend: string
  options: SelectOption<T>[]
}>()

const model = defineModel<T>({ required: true })

const name = useId()
</script>

<template>
  <fieldset>
    <legend class="mb-2 text-sm font-semibold text-gray-700">
      {{ legend }}
    </legend>

    <div class="grid grid-cols-2 gap-2 lg:grid-cols-1">
      <label v-for="option in options" :key="option.value" class="block">
        <input
          v-model="model"
          :name="name"
          :value="option.value"
          class="peer sr-only"
          type="radio"
        />
        <span
          class="flex min-h-11 cursor-pointer items-center gap-2 rounded-xl border border-main-border bg-surface px-3 py-2 text-sm transition-colors hover:bg-gray-100 peer-checked:border-primary peer-checked:bg-primary/10 peer-checked:font-semibold peer-checked:text-primary peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-primary"
        >
          <Icon v-if="option.icon" :name="option.icon" class="shrink-0 text-xl" />
          {{ option.label }}
        </span>
      </label>
    </div>
  </fieldset>
</template>
