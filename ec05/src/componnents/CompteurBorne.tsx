import { Button, Card,  Typography } from "@mui/material";
import { useState } from "react"

const CompteurBorne = () => {

    const [isCompteur , setIsCompteur] = useState(0) ;
    
    const incr = () => setIsCompteur((cpt) => cpt + 1) ; ;
    const decr = () => setIsCompteur((cpt) => cpt -1) ;
    const remiseAZero = () => setIsCompteur(0) ;
    

    return (
        <Card >
            <Button onClick={decr} disabled={isCompteur <= 0} size="small"> bouton -1</Button>
            <Button onClick={incr} disabled={isCompteur >= 10} size="small"> bouton +1</Button>
            <Button onClick={remiseAZero} size="small"> remiseAZero</Button>
             <Typography>Apres avoir appuye notre compteur affiche {isCompteur}</Typography>
       
        </Card>
          
    )
} ;

export default CompteurBorne ;