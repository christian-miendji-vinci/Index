import { Grid, Typography } from "@mui/material";
//import type { Room } from "../models/roomModels";
//import RoomCard from "./RoomCard";
import type { Reservation } from "../models/reservationModels";
import ReservationCard from "./ReservationCard";


interface RoomListProps {
    reservations : Reservation[] ;
    onDeleteReservation : (id : number) => void ;
}

const ReservationList = ({reservations , onDeleteReservation} : RoomListProps) => {
    
    if(reservations.length === 0) {
        return <Typography>...Aucune reservations dans nos données...</Typography>
    }

    return (
       <Grid container spacing={3}>
           {
            reservations.map((r) => (
                <Grid key={r.id}>
                   <ReservationCard reservation={r} onDeleteReservation={onDeleteReservation} />
                </Grid>
            ))
           }
       </Grid>
    )
}

export default ReservationList ;