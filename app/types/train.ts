export interface SearchQuery {
  from: number
  to: number
  // YYYY-MM-DD
  date: string
}

export interface City {
  id: number
  name: string
}

export interface TrainPrice {
  amount: number
  currency: 'toman'
  discount: number
}

export interface TrainStop {
  cityName: string
  // "2026-11-28T16:00:00"
  dateTime: string
  // "16:00"
  clock: string
  hour: number | null
  // "۷ آذر"
  dateLabel: string
}

export interface CancellationTerm {
  title: string
  percent: number
}

export interface TrainOption {
  id: string
  trainNumber: number
  trainName: string
  companyName: string
  departure: TrainStop
  arrival: TrainStop
  durationMinutes: number | null
  className: string
  compartmentType: string
  capacity: number
  price: TrainPrice
  hasAirConditioning: boolean
  hasMedia: boolean
  isCancellable: boolean
  cancellationTerms: CancellationTerm[]
}

export type SortOrder = 'default' | 'price-asc' | 'price-desc' | 'departure-asc'

// Filter and sort choices of the user
export interface ViewOptions {
  keyword: string
  sort: SortOrder
  onlyAfterNoon: boolean
}
