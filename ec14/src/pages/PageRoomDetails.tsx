import { Link, useParams } from "react-router";
//import { rooms as initialRooms } from "../data/rooms";
import type { Room } from "../models/roomModels";
import { Button, Typography } from "@mui/material";
import RoomCard from "../componnents/RoomCard";
import type { NewReservation, Reservation } from "../models/reservationModels";
import ReservationList from "../componnents/ReservationsList";
import ReservationForm from "../componnents/ReservationForm";

interface PageRoomDetailsProps {
    rooms :Room [] ;
    onDelete : (id : number) => void ;
    onDeleteReservation : (id : number) => void ;
    reservations : Reservation[] ;
    onAdd : (newReservation : NewReservation) => void ;
}


const PageRoomDetails = ({rooms , onDelete , reservations , onDeleteReservation , onAdd}:PageRoomDetailsProps ) => {
    const {id} = useParams() ;
    const room = rooms.find((r) => r.id === Number(id)) ;


    if(room === undefined) {
        return <>
                <Typography variant="h2" component="h2">Cette salle n'existe pas </Typography>
                <Button color="error" component={Link} to="/">Voir-List-Salle</Button>
              </>
    }
    
    const reservationsFilter = reservations.filter((r) => r.roomId === room.id) ;

    

    return (
        <>
          <Typography variant="h2" component="h2">Détails-Salle</Typography>
          <RoomCard  room={room} onDelete={() => onDelete(room.id)}/>
          <Typography variant="h3" component="h3">Toutes les réservations associées à cette salle</Typography>
          <ReservationList reservations={reservationsFilter} onDeleteReservation={onDeleteReservation}/>
          <Typography variant="h3" component="h3">Reservez-Votre-Créneaux</Typography>
          <ReservationForm onAdd={onAdd} reservations={reservationsFilter} room={room}/>

        </>
    )
}

export default PageRoomDetails ;