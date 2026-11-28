// "2026-11-28T16:00:00" -> { clock: "16:00", hour: 16 }
export function parseClock(dateTime: string): { clock: string; hour: number } | null {
  const match = /T(\d{2}):(\d{2})/.exec(dateTime)
  if (!match) return null
  return { clock: `${match[1]}:${match[2]}`, hour: Number(match[1]) }
}

function toMinutes(dateTime: string): number | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})/.exec(dateTime)
  if (!match) return null
  const [, year, month, day, hour, minute] = match.map(Number)
  return Date.UTC(year!, month! - 1, day!, hour!, minute!) / 60_000
}

export function getDurationMinutes(departure: string, arrival: string): number | null {
  const start = toMinutes(departure)
  const end = toMinutes(arrival)
  if (start === null || end === null || end < start) return null
  return end - start
}
