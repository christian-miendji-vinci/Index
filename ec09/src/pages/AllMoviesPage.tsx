//import { CssBaseline } from "@mui/material";
import type { Movie } from "../models/movieModels";
import MovieList from "../componnents.tsx/MovieList";


interface allMoviesPageProps {
    movies : Movie[] ;
    onDelete : (id : number) => void ;
    onAdd : (id : number) => void
}

const AllMoviesPage = ({movies , onAdd , onDelete} : allMoviesPageProps) => {

    return (
        <>
         <MovieList movies={movies} onAdd={onAdd} onDelete={onDelete}/>
        </>
    )
}

export default AllMoviesPage ;