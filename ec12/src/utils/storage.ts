import type { TacheFormData } from "../componnets/TacheForm";


const THEME_KEY = "theme" ;
const TACHE_KEY = "tache" ;

const isString = (value : unknown) : value is string => typeof value === "string" ;

export const loadTheme = () : string => {
    try {
        const stored = localStorage.getItem(THEME_KEY) ;
        const parsed : unknown = stored ? JSON.parse(stored) : " " ;
        return isString(parsed) ? parsed : " " ;
    }catch {
        return " " ;
    }
}

export const saveTheme = (theme : string) => {
    localStorage.setItem(THEME_KEY , JSON.stringify(theme)) ;
}


const isValidTache  = (value :unknown) : value is TacheFormData =>
        typeof value === "object" &&
        value != null &&
        "text" in value &&
        "done" in value &&
        "isTerminee" in value &&
        typeof value.isTerminee === "boolean" &&
        typeof value.done === "string" &&
        typeof value.text === "string" ;

export const loadTache = () : TacheFormData  | null => {
   try {
       const stored = localStorage.getItem(TACHE_KEY) ;
       const parsed : unknown = stored ? JSON.parse(stored) : null ;
       return isValidTache(parsed) ? parsed : null ;
   }catch {
     return null ;
   }
}
export const saveTache = (tache : TacheFormData) => {
    localStorage.setItem(TACHE_KEY , JSON.stringify(tache)) ;
}       

