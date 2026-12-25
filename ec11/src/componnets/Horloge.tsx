import { Button, Typography } from "@mui/material";
import { useEffect, useState } from "react";


const Clock = () => {
    const [now , setNow] = useState(new Date()) ;
    const [masque , setMasque] = useState(false) ;

    useEffect(() => {
        if(masque) return ;
        const id = setInterval(() => setNow(new Date()) , 1000) ;
       return () => clearInterval(id) ;
    }, [masque]) ;

    return (
      <>
          <Button onClick={() => setMasque((prev) => !prev)}>
             {masque ? "reafficher l'horloge" : "masquer l'horloge"}
          </Button> 

          {masque ? <p>...</p> : <Typography>{now.toLocaleTimeString()}</Typography>}
      </>
    )
}

export default Clock ;