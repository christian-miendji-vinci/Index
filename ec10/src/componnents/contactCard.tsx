import { Button, Card, CardActions, CardContent, Typography } from "@mui/material";
import type { Contact } from "../models/conctatsModel";
import { Link } from "react-router";


interface ContactCardProps {

    oneContact : Contact ;
}

const ContactCard = ({oneContact} : ContactCardProps) => {
    return (
       <Card sx={{maxWidth : 500}}>
          <CardContent>
               <Typography variant="h6" component="h6">Titre : {oneContact.firstName}</Typography>
               <Typography variant="h6" component="h6">Année: {oneContact.lastName}</Typography>
               <Typography variant="h6" component="h6">Genre: {oneContact.email}</Typography>
         </CardContent>
          <CardActions>
               <Button component={Link} to={`/contacts/${oneContact.id}`}>Voir-Detail</Button>
          </CardActions>
       </Card>
    )
      

    
};

export default ContactCard ;