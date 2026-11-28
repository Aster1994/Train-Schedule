export interface ApiError {
  statusCode: number
  statusMessage: string
  message: string
  url?: string
}

export interface ApiCancellationTermEntry {
  amount: number | null
  percentAmount: number
  title: string
}

export interface ApiWagonService {
  hasService: boolean
  title: string
}

export interface ApiTrainClass {
  id: number
  price: number
  capacity: number
  capacityString: string
  wagonName: string
  wagonID: number
  shortTitle: string
  class: string
  compartmentType: string
  isCompartment: boolean
  compartmentCapacity: number
  hasCompartmentCapacity: boolean
  minPersons: number
  features: string[]
  airConditioning: boolean
  media: boolean
  discount: number
  hasSpecialDiscount: boolean
  hasHotel: boolean
  hotelId: number | null
  hotelName: string | null
  isAvailable: boolean
  reservationAvailable: boolean
  roundTrip: boolean
  owner: number
  ownerName: string
  score: number | null
  pngLogoPath: string
  svgLogoPath: string
  cancellationTerms: string
  cancellationTermEntries: ApiCancellationTermEntry[]
  suggestedServices: string[]
  wagonServices: ApiWagonService[]
}

export interface ApiPriceGroup {
  sellType: number
  classes: ApiTrainClass[]
}

export interface ApiTrain {
  id: number
  from: number
  to: number
  fromName: string
  toName: string
  trainNumber: number
  departureTime: string
  arrivalTime: string
  provider: number
  providerName: string
  corporationID: number
  corporationIds: number[] | null
  corporationName: string
  weekday: string
  // Persian date text like "۷ آذر"
  dateString: string
  arrivalDateString: string
  fromCache: boolean
  cancellable: boolean
  isForeign: boolean
  score: number | null
  prices: ApiPriceGroup[]
}

export interface AvailableTrainsResponse {
  trains: ApiTrain[]
}
