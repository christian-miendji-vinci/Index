import { Button,  Typography } from "@mui/material" ;
import {Link} from "react-router" ;


const Page404 =  () => {
    return (
        <>
            <Typography>Page Introuvable Erreur 404</Typography>
            <Button color="error" component={Link} to="/">List-Salle</Button>
        </>
       
    )
}

export default Page404 ;