import { Button, Typography } from "@mui/material"
import { Link } from "react-router"


const PageNotFound = () => {

    return(
        <>
          <Typography variant="h2" component="h2">Page Not Found : Error 404</Typography>
          <Button component={Link} to="/" color="error">Notre-List</Button>
        </>
    )
} ;

export default PageNotFound ;