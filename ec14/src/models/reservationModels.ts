export interface Reservation {

    id : number ;
    roomId :number ;
    name : string ;
    date : Date ;
    slot : string ;
}

export type NewReservation = Omit<Reservation , "id"> ;