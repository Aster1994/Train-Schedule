import type { City, SortOrder } from '~/types/train'
import type { SelectOption } from '~/types/common'

export const CITIES: City[] = [
  { id: 1, name: 'تهران' },
  { id: 191, name: 'مشهد' },
  { id: 21, name: 'اصفهان' },
  { id: 255, name: 'شیراز' },
  { id: 165, name: 'کرج' },
  { id: 167, name: 'کرمان' },
  { id: 161, name: 'قم' },
  { id: 117, name: 'همدان' },
  { id: 219, name: 'یزد' },
]

export const DEFAULT_FROM_ID = 1
export const DEFAULT_TO_ID = 191

export const SEARCH_DAYS_AHEAD = 30

export const SORT_OPTIONS: SelectOption<SortOrder>[] = [
  { value: 'default', label: 'پیش‌فرض', icon: 'lucide:list' },
  { value: 'price-asc', label: 'ارزان‌ترین', icon: 'lucide:arrow-down-wide-narrow' },
  { value: 'price-desc', label: 'گران‌ترین', icon: 'lucide:arrow-up-wide-narrow' },
  { value: 'departure-asc', label: 'زودترین حرکت', icon: 'lucide:alarm-clock' },
]
