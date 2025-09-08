export type ReservationForm = {
  referenceName: string,
  reserveName: string,
  paxFirstName: string,
  paxLastName: string,
  fileInfinitas: string,
  guests: Guest[],
  pickupPlace: "Hotel" | "Aeropuerto"
}

export type Guest = {
  firstName: string,
  lastName: string
}