import { Button } from "@mui/material";
import { useEffect, useState } from "react";



const CompteurClic = () => {
   const [compteur , setCompteur] = useState<number>(0) ;
   
   useEffect(() => {
    document.title = `Compteur : ${compteur}` ;
   } , [compteur]) ;

   const handleClick = () => {
      setCompteur((prev) => prev + 1) ;
   }

   return(
     <>
      <Button onClick={handleClick} disabled={compteur > 2} color="error">Click</Button>
     </>
   )

}

export default CompteurClic ;