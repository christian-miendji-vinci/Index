import { Button, Stack, TextField } from "@mui/material";
import { useState, type ChangeEvent, type SyntheticEvent } from "react";

interface formFinalData {
  generalInformations : string ;
  preferences : string ;
  summary : string ;
}

const Formulaire3Etapes = () => {
    const [fomFinal , setFormFinal] = useState<formFinalData>({
          generalInformations: " " ,
          preferences: " ",
          summary: " ",
    }) ;
    
    const [submitted, setSubmitted] = useState(false) ;
    const [countSui , setCountSui] = useState<number>(1) ;
    const [genInf , setgenInf] = useState(false) ;
    const [pref , setPref] = useState(false) ;
    const [sum , setSum] = useState(false) ;

    const handleChange = (event : ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const {name , value} = event.target ;
        setFormFinal({...fomFinal , [name] : value}) ;
    } ;
     
    
    const handleClickSuivant = (event : SyntheticEvent) => {
      event.preventDefault() ;
      setCountSui(() => countSui + 1) ;
      setgenInf(() => !genInf) ;
      setPref(() => !pref) ;
      setSum(() => sum) ;
    } ;

    const handleClickPrecedent = (event : SyntheticEvent) => {
       event.preventDefault() ;
      setCountSui(() => countSui - 1) ;
       setgenInf(() => !genInf) ;
      setPref(() => !pref) ;
      setSum(() => sum) ;

    } ;

    const handleSubmit = (event : SyntheticEvent) => {
        event.preventDefault() ;
        setSubmitted(true) ;
        setgenInf(true) ;
        setPref(true) ;
        setSum(true) ;
        console.log({...fomFinal});
        
    } ;

    return(
        <>
        <Stack component="form" spacing={2} onSubmit={handleSubmit}>
            <>
              { (countSui === 1) ?
                <TextField
                    label="Informations Générales "
                    name="generalInformations"
                    value={fomFinal.generalInformations}
                    onChange={handleChange}
                    maxRows={350}
                />
                : <></>
              }
            </>
            <>
            {
                (countSui === 2) ?
                   <Stack>
                    <TextField
                    label="Préferences"
                    name="preferences"
                    value={fomFinal.preferences}
                    onChange={handleChange}
                    />  
                </Stack>
                : <></>
            }
            </>
            <>
             {
                (countSui === 3) ?
                   <Stack>
                     <TextField 
                         label="Récapitulatif"
                         name="summary"
                         value={fomFinal.summary}
                         onChange={handleChange}
                     /> 
                    <Button type="submit" variant="contained" >Soumettre</Button> 
                   </Stack>
                   
                : <></>
             }
            </>
             

            <Button disabled={countSui < 1 || countSui > 3 || submitted} onClick={handleClickSuivant} variant="contained">Suivant</Button>
            <Button  disabled={countSui <= 1 || submitted} variant="contained" onClick={handleClickPrecedent}>Precedent</Button>

        </Stack>
        </>
    ) ;
} ;

export default Formulaire3Etapes ;