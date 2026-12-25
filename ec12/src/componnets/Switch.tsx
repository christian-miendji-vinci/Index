import { Button,  Typography } from "@mui/material";
import { useEffect, useState } from "react"
import { loadTheme, saveTheme } from "../utils/storage";


const Switch = () => {
     const [isBlack , setIsBlack] = useState(false) ;
     const [theme , setTheme] = useState<string>(() => loadTheme() ??  "#ffffff"  ) ;

     useEffect(() => {
        saveTheme(theme) ;
        document.body.style.background = isBlack ? "#ffffff" : "#121212" ;

     } , [theme , isBlack]) ;


     //const ongleTheme = () => setIsBlack((prev) => !prev) ;

      const ongleTheme = () => {
         const newTheme = !isBlack
         setIsBlack(newTheme) ;
         setTheme(newTheme ? "#ffffff" : "#121212") ;
      } ;

    


     return (
        <>
        
            <Button  onClick={ongleTheme} color="error">Changer de theme</Button>
       
          <Typography variant="h2" component="h2"> {isBlack ? "passer en Sombre de nuit" : "passer en Blanc brllant"}</Typography>
         
          
        
        </>
    )
}

export default Switch ;