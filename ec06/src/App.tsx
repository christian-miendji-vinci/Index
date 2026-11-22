import './App.css' ;
import {Typography } from "@mui/material";
import Inscription from "./componnets/Inscription";
import Formulaire3Etapes from "./componnets/Formulaire3Etapes";


const App = () => {

   return(
     <>
      <Typography variant="h2" component="h2"> Session Inscription : </Typography>
      <Inscription />
      <br />
      <Typography variant="h2" component="h2">Formulaire en 3 Etapes : </Typography>
      <Formulaire3Etapes />
     </>
   ) ;
  
} ;

export default App ;