import type { TrainOption, ViewOptions } from '~/types/train'
import { normalizeText } from '~/utils/format'

const NOON_HOUR = 12

export function departsFromNoon(option: TrainOption): boolean {
  return option.departure.hour !== null && option.departure.hour >= NOON_HOUR
}

function matchesKeyword(option: TrainOption, keyword: string): boolean {
  const text = normalizeText(
    `${option.trainName} ${option.companyName} ${option.className} ${option.compartmentType}`,
  )
  return text.includes(keyword)
}

export function applyViewOptions(options: TrainOption[], view: ViewOptions): TrainOption[] {
  const keyword = normalizeText(view.keyword)

  let result = options
  if (keyword) result = result.filter((option) => matchesKeyword(option, keyword))
  if (view.onlyAfterNoon) result = result.filter(departsFromNoon)

  switch (view.sort) {
    case 'price-asc':
      return [...result].sort((a, b) => a.price.amount - b.price.amount)
    case 'price-desc':
      return [...result].sort((a, b) => b.price.amount - a.price.amount)
    case 'departure-asc':
      return [...result].sort((a, b) => a.departure.dateTime.localeCompare(b.departure.dateTime))
    default:
      return result
  }
}
