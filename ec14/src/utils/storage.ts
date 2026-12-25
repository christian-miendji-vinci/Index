import type { ReservationFormInput } from "../componnents/ReservationForm";
import type { NewReservation } from "../models/reservationModels";


const CRENEAUX_KEY = "reservation" ;

const isValideDate =(value : unknown) : value is Date =>
     typeof value ==="object" &&
     value !== null &&
     "date" in value &&
     typeof value.date === "string" &&
     !isNaN(new Date(value.date).getTime())

const isValidReservation = (value : unknown) : value is ReservationFormInput =>
    typeof value ==="object" &&
     value !== null &&
     "name" in value &&
     "date" in value &&
     "slot" in value &&
     typeof value.name === "string" &&
     typeof value.slot === "string" &&
     isValideDate(value.date)

export const loadReservation = () : ReservationFormInput | null => {
    try {
        const stored = localStorage.getItem(CRENEAUX_KEY) ;
        const parsed : unknown = stored ? JSON.parse(stored) : null ;
        return isValidReservation(parsed) ? parsed : null ;

    }catch {
        return null ;
    }
}  

export const saveReservation = (reservation : NewReservation) => {
    
    localStorage.setItem(CRENEAUX_KEY , JSON.stringify(reservation)) ;
}