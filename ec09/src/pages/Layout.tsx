import { AppBar, Button, Container, Toolbar, Typography } from "@mui/material"
import { Link, Outlet } from "react-router"


const Layout = () => {

    return (
        <>
          <AppBar>
             <Toolbar>
                 <Typography variant="h1" sx={{ flexGrow: 1}} >Cinema</Typography>
                 <Button component={Link} to="/" color="inherit">Acceuil</Button>
                 <Button component={Link} to="/movies" color="inherit">Films</Button>
                 <Button component={Link} to="/my-list" color="inherit">Ma-liste</Button>
             </Toolbar>
            
          </AppBar>
          <Container sx={{ py: 5 }}>
              <Outlet />
          </Container>
        </>
        
    )
}

export default Layout ;