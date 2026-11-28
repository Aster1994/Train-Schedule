<script lang="ts" setup>
import { CITIES, DEFAULT_FROM_ID, DEFAULT_TO_ID, SEARCH_DAYS_AHEAD } from '~/constants/train'
import type { SearchQuery, TrainOption } from '~/types/train'
import { toPersianDigits } from '~/utils/format'
import { addDays, type DateRange, formatPersianDate, getDateRange } from '~/utils/date'
import { queryFromUrl, validateQuery } from '~/utils/train/query'

useSeoMeta({
  title: 'جست‌وجوی بلیط قطار',
  description: 'جست‌وجوی بلیط قطار',
  ogTitle: 'جست‌وجوی بلیط قطار',
  ogDescription: 'جست‌وجوی بلیط قطار',
  ogType: 'website',
})

const route = useRoute()
const router = useRouter()
const toast = useToast()

const {
  options,
  visibleOptions,
  lastQuery,
  isLoading,
  hasSearched,
  error,
  view,
  search,
  resetView,
} = useTrainSearch()

const form = reactive<SearchQuery>({ from: DEFAULT_FROM_ID, to: DEFAULT_TO_ID, date: '' })
const formError = ref('')
const dateRange = ref<DateRange | null>(null)

const cityName = (id: number) => CITIES.find((city) => city.id === id)?.name ?? ''

async function handleSearch() {
  const message = validateQuery(form)
  formError.value = message ?? ''
  if (message) {
    toast.warning(message)
    return
  }

  const query = { ...form }
  // search is kept in the url
  router.replace({ query: { from: query.from, to: query.to, date: query.date } })
  await search(query)

  if (!error.value && options.value.length > 0) {
    toast.success(`${toPersianDigits(options.value.length)} گزینه پیدا شد.`)
  }
}

function handleSelect(option: TrainOption) {
  toast.info(
    `قطار ${option.trainName} ساعت ${toPersianDigits(option.departure.clock)} انتخاب شد. مرحله‌ی رزرو در این نمونه پیاده‌سازی نشده است.`,
  )
}

onMounted(() => {
  const range = getDateRange(SEARCH_DAYS_AHEAD)
  const queryFromLink = queryFromUrl(route.query, range)

  if (queryFromLink) {
    Object.assign(form, queryFromLink)
  } else {
    // today's trains may have left
    form.date = addDays(range.min, 1)
  }
  dateRange.value = range

  if (queryFromLink) handleSearch()
})

watch(form, () => {
  formError.value = ''
})
</script>

<template>
  <div>
    <div class="container-main -mt-16 md:-mt-20">
      <TrainSearchForm
        v-model:date="form.date"
        v-model:from="form.from"
        v-model:to="form.to"
        :date-range="dateRange"
        :error-message="formError"
        :is-loading="isLoading"
        @search="handleSearch"
      />

      <section :aria-busy="isLoading" aria-label="نتایج جست‌وجو" class="mt-8">
        <TicketCardSkeleton v-if="isLoading" />

        <StateMessage
          v-else-if="error"
          :description="error.message"
          icon="lucide:wifi-off"
          title="دریافت نتایج انجام نشد"
          tone="error"
        >
          <BaseButton prepend-icon="lucide:refresh-cw" @click="handleSearch">
            تلاش دوباره
          </BaseButton>
        </StateMessage>

        <StateMessage
          v-else-if="!hasSearched"
          description="مبدأ، مقصد و تاریخ را انتخاب کنید و دکمه‌ی جست‌وجو را بزنید."
          icon="lucide:route"
          title="سفر خود را پیدا کنید"
        />

        <StateMessage
          v-else-if="options.length === 0"
          description="مسیر یا تاریخ دیگری را امتحان کنید."
          icon="lucide:search-x"
          title="قطار قابل رزروی پیدا نشد"
        />

        <div v-else class="grid items-start gap-6 lg:grid-cols-[19rem_minmax(0,1fr)]">
          <TrainFilterPanel
            v-model:keyword="view.keyword"
            v-model:only-after-noon="view.onlyAfterNoon"
            v-model:sort="view.sort"
          />

          <div class="space-y-4">
            <TrainResultSummary
              v-if="lastQuery"
              :count="visibleOptions.length"
              :date-label="formatPersianDate(lastQuery.date)"
              :from-name="cityName(lastQuery.from)"
              :to-name="cityName(lastQuery.to)"
              :total="options.length"
            />

            <StateMessage
              v-if="visibleOptions.length === 0"
              description="فیلترها را پاک کنید تا همه‌ی گزینه‌ها دوباره دیده شوند."
              icon="lucide:filter-x"
              title="با این فیلترها گزینه‌ای نیست"
            >
              <BaseButton prepend-icon="lucide:rotate-ccw" variant="outline" @click="resetView">
                پاک کردن فیلترها
              </BaseButton>
            </StateMessage>

            <TrainResultList v-else :options="visibleOptions" @select="handleSelect" />
          </div>
        </div>
      </section>
    </div>
  </div>
</template>
