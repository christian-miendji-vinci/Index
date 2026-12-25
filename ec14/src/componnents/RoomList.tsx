import { Grid, Typography } from "@mui/material";
import type { Room } from "../models/roomModels";
import RoomCard from "./RoomCard";


interface RoomListProps {
    rooms : Room[] ;
    onDelete : (id : number) => void ;
}

const RoomList = ({rooms , onDelete} : RoomListProps) => {
    
    if(rooms.length === 0) {
        return <Typography>Aucune salle dans nos données...</Typography>
    }

    return (
       <Grid container spacing={3}>
           {
            rooms.map((room) => (
                <Grid key={room.id}>
                   <RoomCard room={room} onDelete={onDelete} />
                </Grid>
            ))
           }
       </Grid>
    )
}

export default RoomList ;