import { toPersianDigits } from '~/utils/format'

// 750 -> "۱۲ ساعت و ۳۰ دقیقه"
export function formatDuration(minutes: number | null): string {
  if (minutes === null) return ''
  const hours = Math.floor(minutes / 60)
  const rest = minutes % 60

  const parts: string[] = []
  if (hours > 0) parts.push(`${toPersianDigits(hours)} ساعت`)
  if (rest > 0 || hours === 0) parts.push(`${toPersianDigits(rest)} دقیقه`)
  return parts.join(' و ')
}
