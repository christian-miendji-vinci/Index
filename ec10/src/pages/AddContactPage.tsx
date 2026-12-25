import { Typography } from "@mui/material";
import ContactForm from "../componnents/contactForm";
import type { NewContact } from "../models/conctatsModel";


interface AddContactPageProps {
    onAdd : (contact : NewContact) => number ;
}

const AddContactPage = ({onAdd} : AddContactPageProps) => {

  return(
     <>
       <Typography variant="h2" component="h2">Ajoutez Un Nouveau Contact : </Typography>
       <br />
       <ContactForm onAdd={onAdd} />
     </>
  )
}

export default AddContactPage ;
