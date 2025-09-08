export type HotelType = {
  hotel: Hotel,
  roomRates: RoomRate[]
}

export type Hotel = {
  address: HotelAddress,
  code: string,
  description: string,
  mainPhoto: string,
  name: string,
  maxAccommodationRate: number,
  maxAccommodationRateCurrency: {
    code: string, name: string
  }
  starRating: number
  photos: string[]
}

export type HotelAddress = {
  address: string,
  city: {
    code: string,
    name: string
  },
  latitude: string,
  longitude: string
}

export type RoomRate = {
  cancelCost: number,
  cargingUnit: string,
  currency: { code: string, name: string },
  dailyCostCancel: number,
  dailyFixedFeeSpecified: boolean,
  deadLineCancel: number,
  discount: number,
  id: string,
  isAllInclusive: boolean,
  isNonRefundable: boolean,
  hasBkftIncluded: boolean,
  roomType: RoomType
}

export type RoomType = {
  code: string,
  name: string,
  roomsOccupants: RoomOccupants[]
}

export type RoomOccupants = {
  totalValue: number
}

// export type DailyRate = {
//   code: string,
//   dailyCancelCost: number,
//   dailyValue: number,
//   deadlinePayment: number,
//   deadlinePaymentSpecified: boolean,
//   start: string,
//   end: string,
//   id: string,
//   totalValue: number,
//   occupation: number
// }