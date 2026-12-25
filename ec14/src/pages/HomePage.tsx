import { Typography } from "@mui/material";
import Filter  from "../componnents/Filter" ;
import RoomList from "../componnents/RoomList";
import type { Room } from "../models/roomModels";

interface HomePageProps {
   rooms : Room[] ;
   otherRooms : Room[] ;
   onDelete : (id : number) => void ;
   query : string ;
    onChange : (value : string) => void ;
    capaciteMinimale : number ;
    onSelect : (rooms : Room[]  | null) => void ;

}

const HomePage = ({otherRooms ,rooms , onChange , onDelete , onSelect , query , capaciteMinimale} : HomePageProps) => {


    return (

        <>
           <Typography variant="h2" component="h3">Voulez-vous filtrer vos salles par capacité-minimale ou par projecteur ???</Typography>
           <Filter 
              otherRooms={otherRooms}
              query={query}
              onSelect={onSelect}
              capaciteMinimale={capaciteMinimale}
              onChange={onChange}
           
           />
           <br />
           <RoomList  onDelete={onDelete} rooms={rooms}/>
        </>
    )
}

export default HomePage ;