import { Button, Typography } from "@mui/material"
import { Link } from "react-router"
import type { Movie } from "../models/movieModels";
import MovieList from "../componnents.tsx/MovieList";

interface MalistProps {
    moviesList : Movie[] ;
     onDelete : (id : number) => void ;
    onAdd : (id : number) => void
}

const MaList = ({moviesList , onAdd , onDelete } : MalistProps) => {

    if(moviesList.length === 0) {
        return (
             <>
              <Typography variant="h2" component="article">Ma Liste est actuellement vide</Typography>
              <Button component={Link} to="/movies">Voir tous nos films</Button>
             </>
        )
    }

    return(
        <>
          <Typography variant="h2" component="article">Voici mes films favoris</Typography>
          <br />
          <MovieList movies={moviesList} onAdd={onAdd} onDelete={onDelete} />
        </>
    )
} ;

export default MaList ;