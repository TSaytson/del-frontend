import { Hotel, HotelType } from "@/protocols/hotel";

function bindHotelProperties(hotelAvailResponse: any) {
  console.log(hotelAvailResponse)
  
  let hotels: HotelType[] = []
//   if (hotelAvailResponse.RoomStays.RoomStay.length){
//     hotelAvailResponse.RoomStays.RoomStay.forEach(
//       (item: any) => {
//         console.log('Look here: ', item)
//         let hotelRoomTypes: HotelType[] = [];
//         item.RoomTypes.RoomType.length ?
//           item.RoomTypes.RoomType.forEach(
//             (roomType: any) => {
//               hotelRoomTypes.push(
//                 bindHotelRoomType(roomType)
//               )
//             })
//           :
//           hotelRoomTypes.push(
//             bindHotelRoomType(item.RoomTypes.RoomType)
//           )

//         let hotel: Hotel = bindHotel(hotelRoomTypes, item)

//         if (!hotel.hotel.mainPhoto) {
//           console.log("Hotel without photo: ", hotel.code);
//         }
//         console.log(hotel)
//         hotels.push(hotel);
//       })
//   } else{
//     const item = hotelAvailResponse.RoomStays.RoomStay
//     let hotelRoomTypes: HotelRoomType[] = [];
//         item.RoomTypes.RoomType.length ?
//           item.RoomTypes.RoomType.forEach(
//             (roomType: any) => {
//               hotelRoomTypes.push(
//                 bindHotelRoomType(roomType)
//               )
//             })
//           :
//           hotelRoomTypes.push(
//             bindHotelRoomType(item.RoomTypes.RoomType)
//           )

//         let hotel: Hotel = bindHotel(hotelRoomTypes, item)

//         if (!hotel.mainPhoto) {
//           console.log("Hotel without photo: ", hotel.code);
//         }
//         console.log(hotel)
//         hotels.push(hotel);
//   }
  return hotels
}

function bindHotel(hotelRoomTypes: Hotel[], item:any){
   {
    // roomTypes: hotelRoomTypes,
    // address: {
    //   city: {
    //     code: 'code',
    //   }: item.Hotel.Address.City['-Code'],
    //   cityName: item.Hotel.Address.City['-Name'],
    //   latitude: item.Hotel.Address['-Latitude'],
    //   longitude: item.Hotel.Address['-Longitude'],
    //   street: item.Hotel.Address.Address
    // },
    // description: item.Description,
    // code: item.Hotel['-Code'],
    // name: item.Hotel['-Name'],
    // mainPhoto: item.Hotel.MainPhoto ? item.Hotel.MainPhoto :
    //   'https://harpia-upload-prod.s3.amazonaws.com/4be30368-6345-414e-945e-54e9300d8712.jpg',
    // photos: item.Hotel.Photos ? item.Hotel.Photos.Photo : [],
    // starRating: item.Hotel['-StarRating'],
    // currency: item.RoomTypes.RoomType.length ?
    //   item.RoomTypes.RoomType[0].Rate.Currency['-Name'] :
    //   item.RoomTypes.RoomType.Rate.Currency['-Name'],
    // phoneNumber: {
    //   areaCityCode: item.Hotel.PhoneNumbers ? 
    //     item.Hotel.PhoneNumbers.PhoneNumber['-AreaCityCode']
    //     : '',
    //   countryAccessCode: item.Hotel.PhoneNumbers ?
    //     item.Hotel.PhoneNumbers.PhoneNumber['-CountryAccessCode']
    //     : '',
    //   number: item.Hotel.PhoneNumbers ?
    //     item.Hotel.PhoneNumbers.PhoneNumber['-LineNumber']
    //     : '',
    //   prefix: item.Hotel.PhoneNumbers ?
    //     item.Hotel.PhoneNumbers.PhoneNumber['-Prefix']
    //     : ''
    // }
  }
}

function bindHotelRoomType(RoomType:any){
  return {
    code: RoomType['-Code'],
    name: RoomType['-Name'],
    rateId: RoomType.Rate['-ID'],
    value: RoomType.Rate['-TotalValue'],
    hasAllIncluded: RoomType.Rate['-HasAllIncluded'],
    hasBkftIncluded: RoomType.Rate['-HasBkftIncluded'],
    hasFapIncluded: RoomType.Rate['-HasFapIncluded'],
    hasMapIncluded: RoomType.Rate['-HasMapIncluded'],
    isImmediateConfirmation: RoomType.Rate['-IsImmediateConfirmation'],
    roomRateOccupants: {
      occupantId: RoomType.Rate.RoomsRateOccupants.RoomRateOccupants['-OccupantsID'],
      value: RoomType.Rate.RoomsRateOccupants.RoomRateOccupants['-TotalValue'],
      accommodationRate: {
        occupation: RoomType.Rate.RoomsRateOccupants.RoomRateOccupants.AccommodationRate['-Occupation']
      }
    }
  }
}

export const hotelHelpers = {
  bindHotelProperties
}