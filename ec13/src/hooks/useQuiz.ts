import { useState } from "react"
import { questions as initialQuestions } from "../data/questions"
import type { Question } from "../models/Questions";
//import { useNavigate } from "react-router";


export const useQuiz = () => {
   const [questions] = useState<Question[]>(initialQuestions) ;
   const [courant , setCourant] = useState<number>(0) ;
   //const navigate = useNavigate() ;
   

   const questionCourante = questions[courant] ;
   const numero = courant + 1 ; 

   const score = (aChoisie : number)  => {
     return aChoisie === questionCourante.answerIndex ? 1 : 0 ;
   }

   const choixSelectionnee = (choix : string) : number | undefined => {
         
     if(questionCourante.choices.includes(choix)) {
        return questionCourante.choices.indexOf(choix) ;
     } 
     
   }

   const derniereQuestion = questions[questions.length -1] ;
   

   const next = () => {
     setCourant((prev) => Math.min(prev + 1 , questions.length - 1)) ;
     
   }

   const previous = () => {
     setCourant((prev) => Math.max(prev-1 , 0)) ;
     
   }

   const restart = () => {
      setCourant(0) ;
   }

   return {questions ,questionCourante , numero , score , choixSelectionnee , next , previous , restart , derniereQuestion} ;

}