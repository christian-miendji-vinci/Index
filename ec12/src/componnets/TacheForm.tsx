import { useEffect, useState, type ChangeEvent, type SyntheticEvent } from "react";
import type { NewTache } from "../models/taches";
import { loadTache, saveTache } from "../utils/storage";
import { Button, Stack, TextField, Typography } from "@mui/material";
import { Checkbox, FormControlLabel } from "@mui/material";

export interface TacheFormData {
    text : string ;
    done : string ;
    isTerminee? : boolean ;
}

interface TacheFormProps {
    onAdd : (tache : NewTache) => void ;
}

const TacheForm = ({onAdd}: TacheFormProps) => {

   const [initialForm] = useState<TacheFormData>({
        text: "" ,
        done:"",
        isTerminee: false,
    })
   const [form , setForm] = useState<TacheFormData>(() => loadTache() ?? initialForm) ;
   const [submitted , setSubmitted] = useState(false) ;
 

   useEffect(() => {
      saveTache(form) ;
   } , [form]) ;

   
   const handleChange = (event : ChangeEvent<HTMLInputElement | HTMLTextAreaElement> ) =>  {
       const {name , value} = event.target ;
       setForm({...form , [name] : value } ) ;
    } ;

    const handleSubmit = (event : SyntheticEvent) => {
        event.preventDefault() ;
         if(form.text.trim().length < 1) return ;
        onAdd({text : form.text , done: form.done }) ;
     

        setSubmitted(true) ;
    } ;

    return(
        <>
          <Stack component="form" spacing={3} onSubmit={handleSubmit}>
             <Typography variant="h2" component="h2">Ajouter une Tache :</Typography>
               <TextField 
                 label="Text"
                 name="text"
                 error={submitted && form.text.trim().length < 1}
                 helperText={form.text.trim().length < 1 ? "Texte vide remplir" : ""}
                 value={form.text}
                 onChange={handleChange}
                 multiline rows={12}
               />
               <TextField 
                 label="Done"
                 name="done"
                 value={form.done}
                 onChange={handleChange}
               />
                <FormControlLabel
                   control={
                        <Checkbox
                            name="isTerminee"
                            checked={form.isTerminee}
                            onChange={(e) =>
                                 setForm((prev) => ({ ...prev, isTerminee: e.target.checked }))
                            }
                        />
                    }
                 label="Terminée"
                />

               <Button type="submit" variant="contained">Créer Une Tache</Button>
          </Stack>
        </>
    )



}
export default TacheForm ;