const QUESTIONS_KEY = "questionnaire" ;

const isNumber = (value : unknown) : value is number =>
     typeof value === "number" ;

export const loadQuestion = (): number => {
    try {

        const stored = localStorage.getItem(QUESTIONS_KEY) ;
        const parsed : unknown = stored ? JSON.parse(stored) : 1 ;
        return isNumber(parsed) ? parsed : 1;
    }catch {
        return 1 ;
    }
} 

export const saveNumber = (bestScore : number) => {
    localStorage.setItem(QUESTIONS_KEY , JSON.stringify(bestScore)) ;
}