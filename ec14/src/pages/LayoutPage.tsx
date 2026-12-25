//import { Outlet } from "@mui/icons-material"
import { AppBar, Button, Container, Toolbar, Typography } from "@mui/material"
import { Link, Outlet } from "react-router"


const PageLayout = () => {



   return (
       <>
    
            <AppBar>
                <Toolbar>
                     <Typography variant="h6" sx={{ flexGrow: 1 }}>Reserver vos Salles</Typography>
                     <Button component={Link} to="/" color="inherit">toutes-les-salles</Button>
                      <Button component={Link} to="/reservations" color="inherit">toutes-les-reservations</Button>
                </Toolbar>
            
            </AppBar>
             <Container sx={{ py: 4}}>
              <Outlet />
             </Container>

            <footer>
                  &copy; 2026 Reservations
            </footer>
       </>
       
   )

}

export default PageLayout ;