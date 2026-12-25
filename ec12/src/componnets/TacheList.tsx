import { Grid, Typography } from "@mui/material";
import type { Tache } from "../models/taches";
import TacheCard from "./TacheCard";

interface TacheListProps {
   taches : Tache[] ;
   onDelete : (id : number) => void ;
}

const TacheList = ({taches , onDelete} : TacheListProps) => {

     if(taches.length < 1) {
        return <Typography variant="h2" component="h2">Liste des taches vides</Typography>
     }

    return (

        <Grid container spacing={3}>
            {
                taches.map((tache) => (
                   <Grid key={tache.id} size={{xs: 12,  sm: 6 , md: 4}}>
                       <TacheCard tache={tache} onDelete={onDelete}/>
                    </Grid>
                ))
            }
        </Grid>
    )
}

export default TacheList ;