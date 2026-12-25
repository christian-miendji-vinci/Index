import { useEffect, useState } from "react";
import type { Question } from "../models/Questions";
import QuestionCard from "../componnents/QuestionCard";
import  { Button, TextField, Typography } from "@mui/material";
import { loadQuestion, saveNumber } from "../utils/storage";


interface QuestionPagProps {
    question1 : Question ;
    score : (choix: number) => 0 | 1 ;
    next : () => void ;
    choixSelectionnee : (text : string) => number | undefined ;
    previous : () => void ;
    numero : number ;
    question2 : Question ;
    restart : () => void ;

    //questions : Question[] ;

}

const QuestionPage = ({question1 , score , next , choixSelectionnee , previous , numero , question2 , restart} : QuestionPagProps) => {
    const [query , setQuery] = useState<string>(""); 
    const [scoreFinal , setScoreFinal] = useState<number>(() => loadQuestion()) ;

    useEffect(() => {
       saveNumber(scoreFinal) ;
    } , [scoreFinal]) ;
   
   const choix = choixSelectionnee(query);
   const reponseValide = choix !== undefined ;
   const bonneReponse = reponseValide && score(choix) === 1 ;
   

   

   /*if(choix == null){
      return <p>Ceci ne fait partir</p>
   }*/

    return(
        <>

            {
               question1 !== question2
               ? 
               <>
                   <QuestionCard questionCourante={question1}/>
                  <TextField
                        fullWidth
                        label="Entrez votre reponse"
                        name="query"
                        value={query}
                        error={!reponseValide}
                        color="info"
                        helperText={
                             !reponseValide
                             ? "Cette réponse ne fait pas partie des choix proposés."
                             : ""
                        }
                        onChange={(e) => setQuery(e.target.value)}
                    />
                   <Typography>
                           Score : {bonneReponse ? scoreFinal :  0} / 5
                    </Typography>
                   <Button
                       variant="contained"
                       color="primary"
                       onClick={() => {
                           setScoreFinal((prev) => prev + 1 );
                           next() ;
                           setQuery("") ;
                        }}
                           disabled={!bonneReponse}
                     >
                           Suivant
                    </Button>
            
                    <Button color="error" onClick={() => { setScoreFinal((prev) => prev - 1 ); 
                                                             previous();
                                                         } } disabled={numero === 1}>Precedent</Button>
                </>

                :

                <>
                   <Typography variant="h3" component="h2">Score Final : {scoreFinal} / 5 </Typography>
                   <Button onClick={() => {
                         setScoreFinal(0) ;
                         restart() ;
                     }} color="error">Recommencer</Button>
                </>
            }


           
        </>
       
    )

}

export default QuestionPage ;