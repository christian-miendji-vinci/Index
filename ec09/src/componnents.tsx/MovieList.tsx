import { Grid,Typography } from "@mui/material";
import type { Movie } from "../models/movieModels";
import MovieCard from "./MovieCard";



interface  MovieListProps {
   movies : Movie[] ;
   onDelete : (id : number) => void ;
   onAdd : (id : number) => void
}


const MovieList = ({ movies , onDelete , onAdd} : MovieListProps) => {

   if(movies.length === 0) {
    return<Typography>Notre Cinéma n'a plus de Films en ce moment</Typography>
   }

   
   return(
     <Grid container spacing={3}>
        {
          movies.map((film) => (
             
                 <Grid key={film.id} size={{ xs: 12,  sm: 6 , md: 4}}>
                    <MovieCard movie={film} onAdd={onAdd} onDelete={onDelete}/>
                 </Grid>
            

            ))
        }
     </Grid>
   ) 
   
 
}

export default MovieList ;