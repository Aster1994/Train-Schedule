import type { ApiTrain, ApiTrainClass, AvailableTrainsResponse } from '~/types/api'
import type { TrainOption, TrainStop } from '~/types/train'
import { getDurationMinutes, parseClock } from '~/utils/train/time'

const SELL_TYPE_TO_SHOW = 1

// A class can be reserved when there is capacity left
export function isReservable(trainClass: ApiTrainClass): boolean {
  return trainClass.capacity > 0 && Number.isFinite(trainClass.price)
}

function toTrainStop(cityName: string, dateTime: string, dateLabel: string): TrainStop {
  const time = parseClock(dateTime)
  return {
    cityName,
    dateTime,
    clock: time?.clock ?? '',
    hour: time?.hour ?? null,
    dateLabel,
  }
}

function toTrainOption(train: ApiTrain, trainClass: ApiTrainClass): TrainOption {
  return {
    id: `${train.id}-${trainClass.id}`,
    trainNumber: train.trainNumber,
    trainName: train.providerName,
    companyName: train.corporationName,
    departure: toTrainStop(train.fromName, train.departureTime, train.dateString),
    arrival: toTrainStop(train.toName, train.arrivalTime, train.arrivalDateString),
    durationMinutes: getDurationMinutes(train.departureTime, train.arrivalTime),
    className: trainClass.wagonName,
    compartmentType: trainClass.compartmentType,
    capacity: trainClass.capacity,
    price: { amount: trainClass.price, currency: 'toman', discount: trainClass.discount },
    hasAirConditioning: trainClass.airConditioning,
    hasMedia: trainClass.media,
    isCancellable: train.cancellable,
    cancellationTerms: trainClass.cancellationTermEntries.map((term) => ({
      title: term.title,
      percent: term.percentAmount,
    })),
  }
}

// API response -> one option for every reservable class
export function toTrainOptions(response: AvailableTrainsResponse): TrainOption[] {
  return response.trains.flatMap((train) =>
    train.prices
      .filter((group) => group.sellType === SELL_TYPE_TO_SHOW)
      .flatMap((group) => group.classes)
      .filter(isReservable)
      .map((trainClass) => toTrainOption(train, trainClass)),
  )
}
