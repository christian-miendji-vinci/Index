import { Stack } from "@mui/material";
import { useState } from "react"


const Voter = () => {
   const [pour , setPour] = useState(0) ;
   const [contre , setContre] = useState(0) ;

   const voterPour = () => setPour((p) => p + 1) ;
   const voteContre = () => setContre((c) => c+1) ;

   const pourcentagePour = pour/(contre + pour) ;
   const pourcentageContre = contre /(pour + contre) ;

   return(
      <Stack>
        <button onClick={voterPour}>Pour</button>
        <br />
        <p>{pour} personnes ont cliqué sur Pour</p>
        <p>Le pourcentage des pour est de : {pourcentagePour} %</p>

        <button onClick={voteContre}>Contre</button>
        <p>{contre} personnes ont cliqué sur Contre</p>
        <p>Le pourcentage des contres est de :  {pourcentageContre} %</p>

      </Stack>
   ) ;


} ;

export default Voter ;