import { Card, CardContent, Typography } from "@mui/material";
//import { useQuiz } from "../hooks/useQuiz"
import type { Question } from "../models/Questions";

interface QuestionCardProps {
    questionCourante : Question ;
}

const QuestionCard = ( {questionCourante} : QuestionCardProps) => {
    
    return(
        <Card>
           <CardContent>
             <Typography variant="h3" component="h3">Question numero : {questionCourante.id}</Typography>
             <Typography variant="h3" component="h3"> {questionCourante.text}</Typography>
           </CardContent>
           <CardContent>
              <Typography>La bonne reponse est :</Typography>
              {
                questionCourante.choices.map((quest , index) =>
                    <li key={index}>{quest}</li>
                ) 
              }
           </CardContent>

            
        </Card>
    )
}

export default QuestionCard ;