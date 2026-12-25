import { Grid, Stack} from "@mui/material";
import type { Contact } from "../models/conctatsModel"
import ContactCard from "./contactCard";
import { useSearchParams } from "react-router";

interface ContactListProps {
  contacts : Contact[] ;
}

const ContactsList = ( {contacts} : ContactListProps) => {
   const [ searchParams , setSearchParams ] = useSearchParams() ;
   const query = searchParams.get("q") ?? "" ;

   const handleSearch = (value : string) => {
     setSearchParams({search : value}) ;
   }

   const filteredContacts = contacts.filter((contact) => contact.firstName.toLowerCase().includes(query.toLowerCase()) )
   
   return(
       <>
    
           <br />
           <Stack direction="row" spacing={3}>
                {
                    filteredContacts.map((contact) => (
                       <Grid key={contact.id}>
                          <ContactCard  oneContact={contact} />
                       </Grid>
                    ))
                }
           </Stack>
       </>
    )
 
} ;

export default ContactsList ;