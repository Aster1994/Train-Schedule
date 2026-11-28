import { CITIES } from '~/constants/train'
import type { SearchQuery } from '~/types/train'
import { type DateRange, isInRange } from '~/utils/date'

// Returns a message for the user, or null when the search is fine
export function validateQuery(query: SearchQuery): string | null {
  if (!query.date) return 'تاریخ سفر را انتخاب کنید.'
  if (query.from === query.to) return 'مبدأ و مقصد نباید یکسان باشند.'
  return null
}

function readCityId(value: unknown): number | null {
  const id = Number(value)
  return CITIES.some((city) => city.id === id) ? id : null
}

export function queryFromUrl(
  params: Record<string, unknown>,
  dateRange: DateRange,
): SearchQuery | null {
  const from = readCityId(params.from)
  const to = readCityId(params.to)
  const date = typeof params.date === 'string' ? params.date : ''

  if (from === null || to === null || !isInRange(date, dateRange)) return null

  const query = { from, to, date }
  return validateQuery(query) === null ? query : null
}
