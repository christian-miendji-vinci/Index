import { Typography } from "@mui/material";
import ReservationList from "../componnents/ReservationsList";
import type { Reservation } from "../models/reservationModels";


interface PageReservationProps {
    reservations : Reservation[] ;
    onDeleteReservation : (id : number) => void ;
}

const PageReservation = ({reservations , onDeleteReservation}:PageReservationProps) => {
   
    const reservationTrieeParDate = reservations.sort( (a , b) => new Date(a.date).getTime() -  new Date(b.date).getTime()) ;
    

    return(
        <>
          <Typography variant="h3" component="h3">Voici toutes les reservations</Typography>
          <br/>
          <ReservationList reservations={reservationTrieeParDate} onDeleteReservation={onDeleteReservation} />
        </>
      
    )
}

export default PageReservation ;