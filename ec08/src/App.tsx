import { useState } from "react";
import { tabDepense as initialTabDepense} from "./data/depensesData";
import type { Depense, NewDepense } from "./models/depense";
import ExpenseForm from "./componnents/ExpenseForm";
import { CssBaseline, Typography } from "@mui/material";
import ExpenseList from "./componnents/ExpensiveList";

const App = () => {
  const [tabDepenses , setTabDepenses] = useState<Depense[]>(initialTabDepense) ;

  const addDepense = (depense : NewDepense) => {
     const uneNouvelleDepense : Depense = {...depense , id : Date.now() , category: "Alimentation"} ;
     setTabDepenses([...tabDepenses , uneNouvelleDepense]) ;
  }
   
  const removeDepense = (id : number) => {
    setTabDepenses(tabDepenses.filter((depense) => depense.id !== id)) ;
  }

  return(
    <>
      <CssBaseline />
      <Typography variant="h2">Suivie de nos dépenses </Typography>
      <ExpenseForm onAdd={addDepense} />

      <br />
      <ExpenseList depenses={tabDepenses} onDelete={removeDepense}/>
    </>
   
  )

} ;

export default App ;