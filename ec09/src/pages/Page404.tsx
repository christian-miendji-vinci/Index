import { Button, Typography } from "@mui/material"
import { Link } from "react-router"


const Page404 = () => {

    return(
        <>
          <Typography variant="h2" component="article">Page Inexistante Erreur 404 : Page Not Found</Typography>
          <Button component={Link} to="/">Revenir à Acceuil</Button>
        </>
        
    )
} ;

export default Page404 ;