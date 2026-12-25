import { Button } from "@mui/material";
import { useEffect, useState } from "react";


const MessageTemporaire = () => {
    //Affiche pendant 3secondes un message "Article Ajouté"
    //si l'utilisateur clique avant le decompte recommmence à 0

    const [tempsDaffiche , setTempsDaffiche] = useState<number>(0) ;
    const [clic , setClic] = useState<number>(0) ;

    useEffect(() => {
        if(clic === 0) return ;
        
        setTempsDaffiche(0) ;
        const leTempsId = setInterval(() => setTempsDaffiche((temps) => temps + 1) , 1000) ;
        return () => clearInterval(leTempsId) ;

    } , [clic]) ;
    
    //let count = 1 ;
    const controleur = tempsDaffiche < 10 && clic > 0 ;

    const handleClick = () => {
      setClic((prev) => prev + 1) ;
      //count ++ ;
    }

    return (
        <>
           <Button color="error" onClick={handleClick}>
            {controleur ? `Article Ajouté pendant : ${tempsDaffiche} secondes `: "Ajouter au panier" }
           </Button>
        </>
    )
}

export default MessageTemporaire ;