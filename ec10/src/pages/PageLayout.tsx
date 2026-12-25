import { AppBar, Button, Container, Toolbar, Typography } from "@mui/material"
import { Link, Outlet } from "react-router"


const PageLayout = () => {

    return (
        <>
           <AppBar>
               <Toolbar>
                    <Typography variant="h2" component="h2">Carnet De Contacts</Typography>
                    <Button component={Link} to="/" color="error">List-Contact</Button>
                    <Button component={Link} to="/contacts/new" color="error">Ajoutez-Contact</Button>
               </Toolbar>
           </AppBar>
           <Container sx={{py : 4}}>
                <Outlet />
           </Container>
           <footer>
              Aide-Logistique : Miendji Tchuini 
              &copy; 2026 Carnets De Conctat
           </footer>
        </>
    )
} ;

export default PageLayout ;