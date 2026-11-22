import { useState, type ChangeEvent, type SyntheticEvent } from "react";
import type { NewDepense } from "../models/depense"
import { Button, Stack, TextField} from "@mui/material";

interface ExpensiveFormProps {
 onAdd : (depense : NewDepense) => void ;
}

interface DepenseInputs {
  label : string ;
  amount : string ;
  category : string ;
}

const ExpenseForm = ({ onAdd } : ExpensiveFormProps) => {
  
  const [submitted , setSubmitted] = useState(false) ;
  const [expensiveForm , setExpensiveForm] = useState<DepenseInputs>({
     label:"",
     amount:"" ,
     category: ""
  }) ;

  const handleChange = (event : ChangeEvent<HTMLInputElement>) => {
     const {name , value} = event.target ;
     setExpensiveForm({...expensiveForm , [name] : value}) ;
  } ;
  
  const correctLibelle = expensiveForm.label.length > 0 ;
  const correctAmount = Number(expensiveForm.amount) > 0 ;
  const isValid = correctLibelle && correctAmount ;


  const handleSubmit = (event : SyntheticEvent) => {
     event.preventDefault() ;
     if(!isValid) return ;
     onAdd({ ...expensiveForm ,  amount: Number(expensiveForm.amount) , category:"Loisirs" }) ;
     setSubmitted(true) ;

     console.log({...expensiveForm});
     

  }

  return(
    <>
       <Stack component="form" spacing={2} onSubmit={handleSubmit}>
       <TextField
         label="Libellé"
         name="label"
         value={expensiveForm.label}
         onChange={handleChange}
         error={submitted && !correctLibelle}
         helperText={!correctLibelle ? "Libelle vide" : ""}
       />
       <TextField 
        label="Amount"
        name="amount"
        value={expensiveForm.amount}
        onChange={handleChange}
        type="number"
        error={submitted && !correctAmount}
        helperText={!correctAmount ? "Amount is not a positive number" : ""}
       />
       <TextField
         label="Category: Transport | Alimentation | Loisirs"
         name="category"
         value={expensiveForm.category}
         onChange={handleChange}
       />
        
        <Button type="submit" variant="text">Soumettre</Button>
    </Stack>
    </>
    
  )



} ;

export default ExpenseForm ;