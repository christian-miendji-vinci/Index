
import {  Typography } from "@mui/material"
import CompteurClic from "./componnets/CompteurClics";
import Switch from "./componnets/Switch" ;
import {taches as initialTaches} from "./data/tachesData" ;
import { useState } from "react";
import type { NewTache, Tache } from "./models/taches";
import TacheList from "./componnets/TacheList";
import TacheForm from "./componnets/TacheForm";


const App = () => {
  const [taches , setTaches] = useState<Tache[]>(initialTaches) ;

   const addTache = (tache : NewTache) => {
      const laTacheAjoutee : Tache = {id : Date.now() , ...tache} ;
      setTaches([...taches , laTacheAjoutee]) ;
   }

   const deleteTache = (id : number) => {
     setTaches(taches.filter((tache) => tache.id !== id)) ;
   }

  return (
    <>
        <p>Partie 1</p>
        <Typography variant="h2" component="h2">Clique ici pour changer le titre de ton Onglet</Typography>
        <CompteurClic />

        <p>Partie 2</p>
        <Switch />

        <p>Partie 3</p>
        <TacheList taches={taches} onDelete={deleteTache}/>
        <TacheForm onAdd={addTache}/>

        
    </>
  )
}

export default App ;