//import { Stack } from "@mui/material";
import { Button, Card, CardActions, CardContent,  Typography } from "@mui/material";
import type { Movie } from "../models/movieModels"


interface MovieCardProps {
  movie : Movie ;
  onDelete : (id : number) => void ;
  onAdd : (id : number) => void
}

const MovieCard = ({movie , onDelete , onAdd}:MovieCardProps) => {
   return(
    <Card sx={{ maxWidth: 500}}>
      <CardContent>
        <Typography variant="h6" component="h6">Titre : {movie.title}</Typography>
         <Typography variant="h6" component="h6">Année: {movie.year}</Typography>
          <Typography variant="h6" component="h6">Genre: {movie.genre}</Typography>
      </CardContent>
      <CardActions>
           <Button onClick={() => onAdd(movie.id)} color="error" size="small">Ajouter à ma liste</Button>
            <Button onClick={() => onDelete(movie.id)} color="error" size="small">Retirer de ma liste</Button>
      </CardActions>
    </Card>

   )

} ;

export default MovieCard ;