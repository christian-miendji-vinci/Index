export interface Tache {
    id : number ;
    text : string ;
    done : string ;
    isTerminee? : boolean ;
}

export type NewTache = Omit< Tache, "id"> ;