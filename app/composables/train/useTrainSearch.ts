import { computed, reactive, ref } from 'vue'
import type { AvailableTrainsResponse } from '~/types/api'
import type { SearchQuery, TrainOption, ViewOptions } from '~/types/train'
import { applyViewOptions } from '~/utils/train/filters'
import { toTrainOptions } from '~/utils/train/mapper'

type GetTrains = (query: SearchQuery) => Promise<AvailableTrainsResponse>

const defaultView = (): ViewOptions => ({ keyword: '', sort: 'default', onlyAfterNoon: false })

export function useTrainSearch(getTrains?: GetTrains) {
  const loadTrains = getTrains ?? useTrainApi().getAvailableTrains

  const options = ref<TrainOption[]>([])
  const lastQuery = ref<SearchQuery | null>(null)
  const isLoading = ref(false)
  // "nothing searched yet" looks different from "no results"
  const hasSearched = ref(false)
  const error = ref<ApiError | null>(null)

  const view = reactive<ViewOptions>(defaultView())

  const visibleOptions = computed(() => applyViewOptions(options.value, view))

  // A new search can start while an old one is running. Only the newest request may change the state.
  let latestRequestId = 0

  async function search(query: SearchQuery) {
    const requestId = ++latestRequestId
    isLoading.value = true
    hasSearched.value = true
    error.value = null
    lastQuery.value = query

    try {
      const response = await loadTrains(query)
      if (requestId !== latestRequestId) return
      options.value = toTrainOptions(response)
    } finally {
      if (requestId === latestRequestId) isLoading.value = false
    }
  }

  function resetView() {
    Object.assign(view, defaultView())
  }

  return {
    options,
    visibleOptions,
    lastQuery,
    isLoading,
    hasSearched,
    error,
    view,
    search,
    resetView,
  }
}
