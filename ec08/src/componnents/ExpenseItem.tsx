import { Button, Card, CardActions, CardContent, Typography } from "@mui/material";
import type { Depense } from "../models/depense"


interface ExpensiveItemProps {
   depense : Depense ;
   onDelete : (id : number) => void ;
}

const ExpenseItem = ({depense , onDelete}: ExpensiveItemProps) => {
    
    return (
        <Card sx={{maxWidth: 500}}>
            <CardContent>
                <Typography variant="h6" component="h2">Label : {depense.label} </Typography>
                 <Typography variant="h6" component="h2">Amount : {depense.amount}$</Typography>
                 <Typography variant="h6" component="h2">Label : {depense.category} </Typography>
            </CardContent>
            <CardActions>
                <Button color="error" onClick={() => onDelete(depense.id)}>Supprimer</Button>
            </CardActions>
        </Card>
    ) ;

} ;

export default ExpenseItem ;