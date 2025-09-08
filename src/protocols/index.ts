import { HotelType } from "./hotel"
import { ServiceType } from "./service"
import { TourType } from "./tour"
import { TransferType } from "./transfer"

export type PacketType = {
  id: number,
  nome: string,
  valor: number,
  vigenciaFim: string,
  vigenciaInicio: string,
  titulo: string,
  descricao: string,
  imageUrl: string
}

export type PacketDetailsType = {
  services: ServiceType[],
  hotels: HotelType[],
  transfers: TransferType[],
  tours: TourType[]
}
