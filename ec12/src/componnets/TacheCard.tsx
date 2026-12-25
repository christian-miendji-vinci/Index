import { Button, Card, CardActions, CardContent, Typography } from "@mui/material";
import type {Tache } from "../models/taches";


interface TacheCardProps {
    onDelete: (id : number) => void ;
    tache : Tache ;
}

const TacheCard = ({onDelete , tache} : TacheCardProps) => {

    return (
      <>
        <Card sx={{maxWidth : 500}}>
            <CardContent>
                <Typography variant="h3" component="h3">{tache.text}</Typography>
                <Typography variant="h3" component="h3">{tache.done}</Typography>
                <Typography variant="h3" component="h3">{tache.isTerminee ? "Tache Faite" : "Tache non effectuée"}</Typography>
            </CardContent>
            <CardActions>
                <Button color="error" onClick={() => onDelete(tache.id)}>Supprimer</Button>
            </CardActions>
            
        </Card> 
      </>

    )
}

export default TacheCard ;