import { Grid, Typography } from "@mui/material";
import type { Depense } from "../models/depense";
import ExpenseItem from "./ExpenseItem";


interface ExpensiveListProps {
    depenses : Depense[] ;
    onDelete : (id : number) => void ;
}

const ExpenseList = ({depenses , onDelete} : ExpensiveListProps) => {
    
    if(depenses.length < 1) {
        return <Typography>Aucunes Dépenses pour le moment !!!</Typography>
    }

    return(
               <Grid container spacing={4}>
                  {
                    depenses.map((uneDepense) => (
                       <Grid key={uneDepense.id} size={{ xs: 12,  sm: 6 , md: 4}} >
                          <ExpenseItem  depense={uneDepense} onDelete={onDelete}/>
                       </Grid>
                    ))
                  }
               </Grid>
    )
   
} ;

export default ExpenseList ;