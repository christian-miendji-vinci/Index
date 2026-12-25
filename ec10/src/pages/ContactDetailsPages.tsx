import { Link, useNavigate, useParams } from "react-router";
import type { Contact } from "../models/conctatsModel";
import { Button, Typography } from "@mui/material";
import ContactCard from "../componnents/contactCard";

interface ContactDetailsPageProps {
   contacts : Contact[] ;
   onDelete : (id : number) => void ;
}

const ContactDetailPage = ({contacts , onDelete}:ContactDetailsPageProps) => {
   const {id} = useParams() ;
   const  navigate = useNavigate() ;

   const leContact = contacts.find((contact) => contact.id === Number(id)) ;
   if(leContact === undefined) {
      return(
        <>
           <Typography>Contact Introuvable</Typography>
           <Button component={Link} to="/" color="error">Notre-Liste</Button>
        </>
       
       )
   }

   const handleDelete = (id : number) => {
     onDelete(id) ;
     navigate("/" , {replace : true}) ;
   }
   
   return(
     <>
       <Typography variant="h3" component="h3">Voici votre conctat numéro : {leContact.id} </Typography>
       <br />
       <ContactCard oneContact={leContact}/>
       <Button color="error" onClick={() => handleDelete(leContact.id)}>Supprimer</Button>
     </>
   )

} ;

export default ContactDetailPage ;