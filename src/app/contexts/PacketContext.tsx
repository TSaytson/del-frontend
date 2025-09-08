"use client"
import { HotelType } from "@/protocols/hotel"
import { ServiceType } from "@/protocols/service"
import { TourType } from "@/protocols/tour"
import { TransferType } from "@/protocols/transfer"
import { Dispatch, PropsWithChildren, SetStateAction, useState } from "react"
import { createContext } from "react"

interface Packet {
  name: string,
  id: number,
  transfers: TransferType[],
  hotels: HotelType[],
  services: ServiceType[],
  tours: TourType[]
}

export type PacketContext = {
  packet: Packet,
  setPacket: Dispatch<SetStateAction<Packet>>
}

export const PacketContext = createContext<PacketContext | null>(null)

export default function PacketProvider({ children }: PropsWithChildren) {
  
  const [packet, setPacket] = useState<Packet>({
    name: '',
    hotels: [],
    services: [],
    tours: [],
    transfers: [],
    id: 0
  })

  return (
    <PacketContext.Provider value={{ packet, setPacket }}>
      {children}
    </PacketContext.Provider>
  )
}