
import { Button, Stack, TextField } from "@mui/material";
import { useState, type ChangeEvent, type SyntheticEvent } from "react";


interface InscriptionFormData {
  email : string ;
  password : string ;
  passwordConfirmation : string ;
}

const Inscription = () => {
   const [form , setForm] = useState<InscriptionFormData>({
     email: " ",
     password: " " ,
     passwordConfirmation: " "
   }) ;
   const [submitted , setSubmitted] = useState(false) ;

   const passwordError = form.password.length < 8 || !form.password.match("[0-9]{1}") ;
   const passwordConfirmationError = form.passwordConfirmation != form.password ;
  // const emailError = form.email.match("%@%") ;

   const isValid = !passwordError && !passwordConfirmationError ;


   const handleSubmit = (event : SyntheticEvent) => {
     event.preventDefault() ;
     setSubmitted(true) ;
     if(!isValid) return ;
     console.log({...form });
   } ;

   const handleeChange = (event : ChangeEvent<HTMLInputElement >) => {
      const { name, value } = event.target ;
      setForm({...form , [name] : value}) ;
   } ;

   return (
      <Stack component="form" spacing={4} onSubmit={handleSubmit}>
        <TextField 
          label="E-mail"
          name="email"
          value={form.email}
          type="email"
          onChange={handleeChange}
        />

         <TextField 
          label="PassWord"
          name="password"
          value={form.password}
          error={submitted && passwordError}
          helperText={submitted && passwordError ? "password with 8 caracters and 1 number please" : " "}
          type="password"
          onChange={handleeChange}
        />

        <TextField 
          label="Confirm your passWord"
          name="passwordConfirmation"
          value={form.passwordConfirmation}
          error={ passwordConfirmationError}
          helperText={ passwordConfirmationError ? "password is not the same please retry " : " "}
          type="password"
          onChange={handleeChange}
        />
        
        {
           isValid ? <Button type="submit" variant="contained">LOG-IN</Button>  : <p>Reafficher le bouton</p>  
        }
        
        
      </Stack>
   )



} ;


export default Inscription ;