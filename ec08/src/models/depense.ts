export type Category = "Alimentation" | "Transport" |"Loisirs"| string ;

export interface Depense {
   id : number ;
   label : string ;
   amount : number ;
   category : Category ;
}

export type NewDepense = Omit<Depense , "id"> ;