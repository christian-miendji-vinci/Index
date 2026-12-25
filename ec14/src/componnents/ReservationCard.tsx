//import { useNavigate } from "react-router";
import { Button, Card, CardActions, CardContent, Typography } from "@mui/material";
//import type { Room } from "../models/roomModels";
//import { Link } from "react-router";
import type { Reservation } from "../models/reservationModels";

interface ReservationCardProps {
    reservation : Reservation;
    onDeleteReservation : (id : number) => void ;
}

const ReservationCard = ({reservation , onDeleteReservation} : ReservationCardProps) => {
  


   return (
       <Card component="article">
           <CardContent>
                 <Typography variant="h3" component="h3">Reservation numéro : {reservation.id}</Typography>
                 <Typography variant="h3" component="h3">Concerne Monsieur/Madame :{reservation.name}</Typography>
                 <Typography variant="h4" component="h4">Salle-Numéro :: {reservation.roomId}</Typography>
                  <Typography variant="h4" component="h4">A la date du :: {reservation.date.toDateString()}</Typography>
                 <Typography variant="h4" component="h4">De -- {reservation.slot} --</Typography>
           </CardContent>
           <CardActions>
                <Button onClick={() => onDeleteReservation(reservation.id) } color="error">Supprimer-Cette-Reservation</Button>
                
           </CardActions>
       </Card>

   )


}

export default ReservationCard ;