import { useState, type ChangeEvent, type SyntheticEvent } from "react";
import type { NewContact } from "../models/conctatsModel";
import { useNavigate } from "react-router";
import {  Button, TextField } from "@mui/material";




interface ContactFormProps {
  onAdd : (contact : NewContact) => number ;
} 

interface ContactInputs {
    firstName : string ;
    lastName : string ;
    email : string ;
} 

const ContactForm  = ({ onAdd } : ContactFormProps) => {

   const [submitted , setSubmitted] = useState(false) ;
   const navigate = useNavigate() ;
   const [contactForm , setContactForm] = useState<ContactInputs>({
        firstName: "",
        lastName: "",
        email : ""
   }) ;

   const handleChange = (event : ChangeEvent<HTMLInputElement>) => {
       const {name , value} = event.target ;
       setContactForm({...contactForm , [name] : value}) ;
   }

   //const correctEmail = contactForm.email.match("%@%") ;
   const correctFirstName  = contactForm.firstName.trim().length > 0 ;
   const correctLastName = contactForm.lastName.trim().length > 0 ;

   const isValid = correctFirstName && correctLastName ;

   const handleSubmit = (event : SyntheticEvent) => {
      event.preventDefault() ;
      if(!isValid) return ;
      const id = onAdd({...contactForm}) ;
     
      console.log("Ajut !")
      navigate(`/contacts/${id}`) ;
      setSubmitted(true) ;
   }

   // `/contacts/${id}`

   return(
     <>
       <form   onSubmit={handleSubmit}>
        <TextField 
          label="FirstName"
          name="firstName"
          value={contactForm.firstName}
          onChange={handleChange}
          error={submitted && !correctFirstName}
          helperText={!correctFirstName ? "Nom ou prenom non vide" : " "}
        />

        <br />
        <TextField 
          label="LastName"
          name="lastName"
          value={contactForm.lastName}
          onChange={handleChange}
          error={submitted && !correctLastName}
          helperText={!correctLastName ? "Nom ou prenom non vide" : " "}
        />

        <br />
        <TextField 
          label="Email-Contact"
          name="email"
          value={contactForm.email}
          type="email"
          onChange={handleChange}
        />
        <Button type="submit" variant="text">Ajoutez-Contact</Button>
       </form>
     </>
   )
} ;

export default ContactForm ;

