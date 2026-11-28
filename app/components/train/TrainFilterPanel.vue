<script lang="ts" setup>
import { SORT_OPTIONS } from '~/constants/train'
import type { SortOrder } from '~/types/train'

const keyword = defineModel<string>('keyword', { required: true })
const sort = defineModel<SortOrder>('sort', { required: true })
const onlyAfterNoon = defineModel<boolean>('onlyAfterNoon', { required: true })
</script>

<template>
  <aside aria-label="فیلتر و مرتب‌سازی" class="card space-y-5 p-4 md:p-5 lg:sticky lg:top-20">
    <div class="flex items-center justify-between gap-2">
      <h2 class="flex items-center gap-2 text-lg font-bold">
        <Icon class="text-xl text-primary" name="lucide:sliders-horizontal" />
        فیلتر و مرتب‌سازی
      </h2>
    </div>

    <BaseInput
      v-model="keyword"
      aria-label="جست‌وجو در نتایج"
      clearable
      placeholder="نام قطار یا نوع کوپه"
      prepend-icon="lucide:search"
      type="search"
    />

    <BaseRadioGroup v-model="sort" :options="SORT_OPTIONS" legend="مرتب‌سازی" />

    <div>
      <p class="mb-2 text-sm font-semibold text-gray-700">زمان حرکت</p>
      <BaseSwitch v-model="onlyAfterNoon" icon="lucide:sunset" label="حرکت از ساعت ۱۲ به بعد" />
    </div>
  </aside>
</template>
