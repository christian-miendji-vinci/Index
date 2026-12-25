import { Button, Typography } from "@mui/material";
import { useEffect, useState } from "react"


const Chronometre = () => {
  const [minutes , setMinutes] = useState<number>(0) ;
  const [secondes , setSeconde] = useState<number>(0) ;
  const [dixiemes , setDixieme] = useState<number>(0) ;
  const [isRuning , setRuning] = useState(false) ;

  useEffect(() => {
    if(!isRuning) return ;
    const idMinutes = setInterval(() => setMinutes((prev) => prev + 1) , 60000 ) ;
    console.log(idMinutes);
    return () => clearInterval(idMinutes) ;
   } , [isRuning]) ;


  useEffect(() => {
        if(!isRuning) return ;
        const idSecondes = setInterval(() => setSeconde((prev) => prev + 1) , 1000) ;
        return () =>   clearInterval(idSecondes) ;
  } , [isRuning]) ;


  useEffect(() => {
       if(!isRuning) return ;
       const idDixieme = setInterval(() => setDixieme((prev) => prev + 1) , 10) ;
       return () => clearInterval(idDixieme) ;
  } , [isRuning]) ;


  const handleSubmitRemiseAZero = () => {
    setMinutes(0) ;
    setSeconde(0);
    setDixieme(0) ;
  }

  return(
    <>
      <Typography variant="h3" component="h2">Notre Chronometre affiche</Typography>
      <Typography>{minutes} minutes -- {secondes} secondes -- {dixiemes} ms</Typography>
      <Button onClick={() => setRuning((prev) => !prev)} color="error">
         {isRuning ? "Pause" : "Demarrer"}
      </Button>
      <Button onClick={handleSubmitRemiseAZero}>Remise à zero</Button>
    </>
  )



}

export default Chronometre ;