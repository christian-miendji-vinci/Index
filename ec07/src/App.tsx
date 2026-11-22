//import { useState } from 'react'
import { Typography } from "@mui/material";
import ListProducts from "./componnets/listProducts"

const App = () => {

  return (
      <div>
           <Typography>Voici nos 5 produits par default</Typography>
           <br />
          <ListProducts />
    
      </div>
  )
 
     
      
  
} ;

export default App ;
