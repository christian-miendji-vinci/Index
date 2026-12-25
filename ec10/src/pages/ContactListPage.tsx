import { Typography } from "@mui/material";
import ContactsList from "../componnents/contactsList";
import type { Contact } from "../models/conctatsModel";


interface ContactListPageProps {
    contacts : Contact[] ;
}

const ConctactListPage = ({contacts}: ContactListPageProps) => {

    return(
        <>
             <Typography variant="h2" component="article">Voici mon carnet de contacts</Typography>
             <ContactsList contacts={contacts}/>
        </>
        
    )
} ;

export default ConctactListPage ;