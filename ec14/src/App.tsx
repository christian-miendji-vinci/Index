import { useState } from "react";
import { rooms as initialRooms } from "./data/rooms";
import { reservations as baseReservations } from "./data/reservations";
import type { Room } from "./models/roomModels";
import { BrowserRouter, Route, Routes } from "react-router";
import Page404 from "./pages/Page404";
import PageLayout from "./pages/LayoutPage";
import HomePage from "./pages/HomePage";
//import PageRouteDetails from "./pages/PageRoomDetails";
import { CssBaseline } from "@mui/material";
import PageRoomDetails from "./pages/PageRoomDetails";
import {type NewReservation, type Reservation } from "./models/reservationModels";
import PageReservation from "./pages/PageReservation";


const App = () => {
  const [query , setQuery] = useState<string>("") ;
  const [rooms , setRooms] = useState<Room[]>(initialRooms) ;
  const [reservations , setReservations] = useState<Reservation[]>(baseReservations) ;
  const [rommSelected , setSelected ] = useState<Room[] | null>(null) ;
  const CAPACITE_MINIMALE : number = 10;

  const deleteRoom = (id : number) => {
     setRooms(rooms.filter((room) => room.id !== id))
  }

  const deleteReservation = (id : number) => {
    setReservations(reservations.filter((r) => r.id !== id))
  }

  const addReservation = (newReservation : NewReservation) => {
     const reservation : Reservation = {...newReservation , id : Date.now()} ;
     setReservations([...reservations , reservation]) ;
  }
  
  /*const selected = rooms.filter((room) => room.capacity <= CAPACITE_MINIMALE);

  const result = (rooms : Room[] | null) => {
     if(rooms === null) return null ;
     rooms = [...selected] ;
    
  }*/

 //const roomsAffichees = rommSelected ?? rooms ;

  const filteredRoomWith = rooms.filter((room) => room.hasProjector.toLocaleLowerCase().includes(query.toLocaleLowerCase())) ;
  const roomsAffichees = rommSelected ?? filteredRoomWith ;

  
  return (

    <BrowserRouter>
    <CssBaseline/>
         <Routes>
              <Route path="/" element={<PageLayout />}>
                  <Route index element={<HomePage  rooms={roomsAffichees} onDelete={deleteRoom} query={query} capaciteMinimale={CAPACITE_MINIMALE} otherRooms={rooms} onChange={setQuery} onSelect={setSelected}/>}/>
                   <Route path="/rooms/:id" element={<PageRoomDetails rooms={rooms} onDelete={deleteRoom} reservations={reservations} onDeleteReservation={deleteReservation} onAdd={addReservation}/>}/>
                   <Route path="/reservations" element={<PageReservation reservations={reservations} onDeleteReservation={deleteReservation}/>}/>
                    <Route path="*" element={<Page404/>}/>
              </Route>
         </Routes>
    
    </BrowserRouter>
  )

}

export default App ;