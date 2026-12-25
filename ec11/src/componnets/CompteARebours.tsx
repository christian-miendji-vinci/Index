import { Button, TextField, Typography } from "@mui/material";
import { useEffect, useState, type ChangeEvent } from "react";

/*interface CompteurAReboursImput {
    unNombre : string ;
}*/
const VALEUR_DEFAUT_COMPTEUR = 10 ;

const CompteARebours = () => {
    const [nomb , setNombre] = useState<string>("") ;
    const [entier , setEntier] = useState<number>(VALEUR_DEFAUT_COMPTEUR)  ;
    const [submit , setSubmit] = useState(false) ;

   useEffect(() => {
      if(!submit) return ;

      if(entier <= 0 && submit === true) {
        document.title = `Terminè ! ` ;
        return ;
      }

      

      const id = setInterval(() => setEntier((prev) => prev -1) , 1000) ;
      
      
      return () => clearInterval(id) ;
   } , [entier , submit]) ;


   const handleChange = (event : ChangeEvent<HTMLInputElement> ) => {
      const value = event.target.value ;
      setNombre(value) ;
   }
   
   const handleClick = () => {
     //console.log(entier);
      const valid = parseInt(nomb , 10) ;

      if (!Number.isFinite(valid) || valid <= 0) { //Fait par l'IA la condition de test !!!
       alert("Veuillez saisir un nombre entier strictement positif.");
       return;
      } 

      setEntier(valid) ;
      setSubmit(true) ;
   }

   return (
       <>
          <Typography variant="h3" component="h3">Entrez un nombre : le compteur par defaut est de 10 sécondes</Typography>
          <TextField
            label="Un Nombre :"
            name= "nomb"
            type="number"
            value={nomb}
            onChange={handleChange}
          />

          <Button onClick={handleClick} color="success">Click pour  activer le compte à Rebours</Button>
          <Typography variant="h3" component="h3">Le titre de l'onglet va changer dans {entier} secondes</Typography>
       </>
   )
   
}

export default CompteARebours ;