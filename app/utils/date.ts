// All dates in the app travel as "YYYY-MM-DD" strings (the format the API wants).

const pad = (value: number) => String(value).padStart(2, '0')

const persianLongDate = new Intl.DateTimeFormat('fa-IR-u-ca-persian', {
  weekday: 'long',
  day: 'numeric',
  month: 'long',
  year: 'numeric',
})

// The day in the user's local time. toISOString() would use UTC and can give the previous day.
export function formatDateParam(date: Date): string {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`
}

function parseDateParam(value: string): Date {
  const [year = 0, month = 1, day = 1] = value.split('-').map(Number)
  return new Date(year, month - 1, day, 12)
}

export function addDays(value: string, days: number): string {
  const date = parseDateParam(value)
  date.setDate(date.getDate() + days)
  return formatDateParam(date)
}

export interface DateRange {
  min: string
  max: string
}

export function getDateRange(daysAhead: number, today: Date = new Date()): DateRange {
  const min = formatDateParam(today)
  return { min, max: addDays(min, daysAhead) }
}

export function isInRange(value: string, range: DateRange): boolean {
  return /^\d{4}-\d{2}-\d{2}$/.test(value) && value >= range.min && value <= range.max
}

// "2026-11-28" -> "شنبه ۷ آذر ۱۴۰۵"
export function formatPersianDate(value: string): string {
  const parts = persianLongDate.formatToParts(parseDateParam(value))
  const part = (type: string) => parts.find((item) => item.type === type)?.value ?? ''
  return `${part('weekday')} ${part('day')} ${part('month')} ${part('year')}`
}
