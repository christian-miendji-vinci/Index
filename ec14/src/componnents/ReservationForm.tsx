import { useEffect, useState, type SyntheticEvent} from "react";
import type { NewReservation, Reservation } from "../models/reservationModels";
import { useNavigate } from "react-router";
import { Button, Stack, TextField } from "@mui/material";
import type { Room } from "../models/roomModels";
import { loadReservation, saveReservation } from "../utils/storage";



interface ReservationFormProps {
    reservations : Reservation[] ;
    onAdd : (reservatipn : NewReservation) => void ;
    room : Room ;
}

export interface ReservationFormInput {
    name : string ;
    slot: string ;
    date: string ;
}

const ReservationForm = ({ onAdd , reservations , room} : ReservationFormProps) => {

    const [initialForm] = useState<ReservationFormInput>({
         name: "",
         slot: "",
         date: ""
    }) ;

    const [form , setForm] = useState<ReservationFormInput>(() => loadReservation() ?? initialForm) ;
    const [submitted , setSubmitted] = useState(false) ;
    const navigate = useNavigate() ;
     
    useEffect(() => {
        saveReservation({
            name : form.name ,
            roomId : room.id,
            slot : form.slot ,
            date :new Date(form.date),  
        });
    },[form.name , form.date , form.slot]) ;
    
     
    // const isValidCreneaux = () : boolean => {
    //   const tab = reservations.filter((r) => r.date === new Date(form.date)  && r.roomId === room.id ) ;
    //   const slot = tab.map((r) => r.slot) ;

    //   for (let index = 0; index < slot.length ;  index++) {
    //      if(slot[index] !== form.slot) {
    //         console.log(`creneaux ${form.slot} a reuissi`);
            
    //         return true ;
    //      }
    //   }
    //    console.log(`creneaux ${form.slot} a echoue`);
    //    return false ;
    // }

    
   const isValidCreneaux = (): boolean => {

        const tab = reservations.filter(
          (r) =>
            new Date(r.date).toDateString() === new Date(form.date).toDateString()
            && r.roomId === room.id
       );

        const slot = tab.map((r) => r.slot);

        for (let index = 0; index < slot.length; index++) {

            if (slot[index] === form.slot) {
              console.log(`Créneau ${form.slot} déjà réservé`);
              return false;
            }
        }

          console.log(`Créneau ${form.slot} disponible`);
           return true;
    };

    
    
    const validName = form.name.trim().length >= 3 ;
    const validForm = isValidCreneaux()=== true && validName ;
    
    const handleSubmit = (e : SyntheticEvent) => {
       e.preventDefault() ;
       if( !validForm ) return ;

       onAdd({roomId: room.id , name: form.name , slot: form.slot , date:new Date(form.date) }) ;
       setSubmitted(true) ;
       navigate("/reservations");
    }

    const SLOTS = ["08:00-10:00", "10:00-12:00", "13:00-15:00", "15:00-17:00"];


    return( 
        <Stack component="form" onSubmit={handleSubmit} spacing={2}>
            <TextField
              required
              label="Entrez votre Nom ..."
              type="text"
              name="name"
              value={form.name}
              onChange={(e) => setForm({...form , name: e.target.value})}
              error={submitted && !validName}
              helperText={submitted && !validName ? "Trois lettres minimum pour ce champs obligatoire à remplir" : ""}
            />
             <TextField
              required
              type="date"
              name="date"
              value={form.date}
              onChange={(e) => setForm({...form , date: e.target.value })}
            />
            
            <fieldset>
                <legend>Horaires-Disponibles</legend>
                {
                    SLOTS.map((s , index) =>
                        <label key={index}>
                             <input
                                type="radio"
                                checked={form.slot === s}
                                value={s}
                                name="slot"
                                onChange={(e) => setForm({...form , slot: e.target.value})}
                            />
                             {s}
                        </label>
                    )
                }
                {
                    isValidCreneaux()===false ? <p>Cette salle est déjà occupée pour ce jour à cette heure!!!</p> : <p>Tout est ok</p>
                }
             
            </fieldset>
           
            <Button type="submit" variant="contained">Soumettre-Creneaux</Button>
        </Stack>
    )


}

export default ReservationForm ;

