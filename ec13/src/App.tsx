import { CssBaseline } from "@mui/material";
import { useQuiz } from "./hooks/useQuiz";
import QuestionPage from "./pages/QuestionPages";

const App = () => {
  const { questionCourante , score , next , choixSelectionnee , previous , numero , derniereQuestion , restart} = useQuiz() ;
  
  return(
    <>
      <CssBaseline />
      <QuestionPage question1={questionCourante}
        score={score}
        next={next}
        choixSelectionnee={choixSelectionnee}
        previous={previous}
        numero={numero}
        question2={derniereQuestion}
        restart={restart}
      />    
        
    </>
  )

}
export default App ;