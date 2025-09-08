export type ServiceType = {
  service: Service,
  serviceRates: ServiceRate[]
}

export type SelectedService = {
  service: Service,
  serviceRate: ServiceRate
}
export type Service = {
  code: string,
  description: string,
  comments: string,
  name: string,
  photos: string[],
  maxRate: number,
  minRate: number,
  maxRateCurrency: {
    code: string,
    name: string
  },
  nameAlt: string
}

export type ServiceRate = {
  chargeUnit: string,
  cancelCost: number,
  day: string,
  dayOut: string,
  deadLineCancel: number,
  id: string,
  regimeId: number,
  tarifaId: number,
  total: number,
  currency: {
    code: string,
    name: string
  }
}