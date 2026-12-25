import { Chip, TextField } from "@mui/material";
import type { Room } from "../models/roomModels";
//import { useState } from "react";

interface FilterProps {
    query : string ;
    onChange : (value : string) => void ;
    capaciteMinimale : number  ;
    onSelect : (rooms : Room[]  | null) => void ;
   otherRooms : Room[];

}


const Filter = ({query , onChange , capaciteMinimale , onSelect , otherRooms} : FilterProps) => {
   //const[query , setQuery] = useState<string>("") ;

   /*if(rooms.length === 0  || rooms === null) {
     return <p>Impossible de filtrer sur un tableau vide !!!</p>
   }*/
  
   //const capacite =  capaciteMinimale === null ? 10 : capaciteMinimale ;
   const selcted = otherRooms.filter((room) => room.capacity <= capaciteMinimale) ;

   return(
      <>
        <Chip
          label="Toutes"
          color={capaciteMinimale === null ? "error" : "primary"}
          onClick={() => onSelect(null)}
        />

        <Chip
          label={capaciteMinimale === null ? "Rien" :  capaciteMinimale}
          color={capaciteMinimale === null ? "primary" :  "info"}
          onClick={() => onSelect(selcted)}
        />

        <TextField
          fullWidth
          label="Recherche sur les projecteur ..."
          name="query"
          value={query}
          onChange={e => onChange(e.target.value)}
          error={query !== "false" && query !== "true" }
          helperText={query !== "false" && query !== "true" ? "Tape True or False" : ""}
         
        />
      </>
   )



}

export default Filter ;