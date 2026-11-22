import { Typography } from "@mui/material";
import type { Movie } from "../models/movieModels";

interface AcceuilPageProps{
  movies : Movie[] ;
  texte : string ;
}

const AcceuilPage = ({movies , texte} : AcceuilPageProps) => {

    return (
       <>
        <Typography variant="h2" component="h2">{texte}</Typography>
        <Typography variant="h3" component="article">Notre Cinema compte : {movies.length} Film (s)</Typography>
       </>
    )
}

export default AcceuilPage