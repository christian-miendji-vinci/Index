//import { useNavigate } from "react-router";
import { Button, Card, CardActions, CardContent, Typography } from "@mui/material";
import type { Room } from "../models/roomModels";
import { Link } from "react-router";

interface RoomCardProps {
    room : Room ;
    onDelete : (id : number) => void ;
}

const RoomCard = ({room , onDelete} : RoomCardProps) => {
  


   return (
       <Card component="article">
           <CardContent>
                 <Typography variant="h3" component="h3">Salle numéro : {room.id}</Typography>
                 <Typography variant="h3" component="h3">{room.name}</Typography>
                 {
                    room.hasProjector==="true" ? <p>A un Projecteur</p> : <p>N'a pas un Projecteur</p>
                 }
                 <Typography>Capacité : {room.capacity}</Typography>
           </CardContent>
           <CardActions>
                <Button onClick={() => onDelete(room.id) } color="error">Supprimer-Salle</Button>
                 <Button  size="medium" component={Link} to={`/rooms/${room.id}`}  color="info">Salle-Detail</Button>
           </CardActions>
       </Card>

   )


}

export default RoomCard ;