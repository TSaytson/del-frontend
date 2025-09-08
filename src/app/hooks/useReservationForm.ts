import { ReservationForm } from "@/types/ReservationForm";
import { useState } from "react";

export default function useReservationForm(){
  const [reservationForm, setReservationForm] = useState<ReservationForm>({
    referenceName: '',
    reserveName: '',
    paxFirstName: '',
    paxLastName: '',
    fileInfinitas: '',
    pickupPlace: 'Aeropuerto',
    guests: [],
  })
  return {reservationForm, setReservationForm}
}