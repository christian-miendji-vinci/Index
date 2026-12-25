import { useState } from "react";
import type { Contact, NewContact } from "./models/conctatsModel";
import { mesContacts as initialContacts } from "./data/contactsData";
import { BrowserRouter, Route, Routes} from "react-router";
import PageLayout from "./pages/PageLayout";
import ConctactListPage from "./pages/ContactListPage";
import PageNotFound from "./pages/PageNotFound";
import ContactDetailPage from "./pages/ContactDetailsPages";
import AddContactPage from "./pages/AddContactPage";


const App = () => {
  const [contacts , setContacts] = useState<Contact[]>(initialContacts) ;
  


 
  const removeContact = (id : number) => {
    setContacts(contacts.filter((contact) => contact.id !== id )) ;
  }

  const addContact = (newContact : NewContact) => {
    const leContact : Contact = {...newContact , id : Date.now() } ;
    setContacts([...contacts , leContact]) ;
    
    return leContact.id ;
  }

  return (
    <BrowserRouter>
        <Routes>
             <Route path="/" element={<PageLayout />}>
                <Route index element={< ConctactListPage contacts={contacts}/>} />
                <Route path="contacts/:id" element={<ContactDetailPage contacts={contacts} onDelete={removeContact}/>}/>
                <Route path="contacts/new" element={<AddContactPage onAdd={addContact}/>}/>
                <Route path="*" element={<PageNotFound />}/>
             </Route>
        </Routes>
    
    </BrowserRouter> 
  )

} ;

export default App ;