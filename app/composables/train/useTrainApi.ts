import type { AvailableTrainsResponse } from '~/types/api'
import type { SearchQuery } from '~/types/train'

export function useTrainApi() {
  const { $api } = useNuxtApp()
  const { error: errorToast } = useToast()

  async function getAvailableTrains(query: SearchQuery): Promise<AvailableTrainsResponse> {
    const response = await $api<AvailableTrainsResponse>('/GetAvailable/v2', {
      query: {
        from: query.from,
        to: query.to,
        date: query.date,
        disableCache: true,
      },
    })

    if (!Array.isArray(response?.trains)) {
      errorToast('پاسخ سرویس قابل خواندن نبود. دوباره تلاش کنید.')
    }
    return response
  }

  return { getAvailableTrains }
}
