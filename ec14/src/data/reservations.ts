import type { Reservation } from "../models/reservationModels";


export const reservations : Reservation[] = [
  { id: 1, roomId: 3, name: "Christian", date: new Date("2026-12-08"), slot: "08:00-10:00" },
  { id: 2, roomId: 1, name: "Alice", date: new Date("2026-12-08"), slot: "08:00-10:00" },
  { id: 3, roomId: 5, name: "Thomas", date: new Date("2026-12-08"), slot: "15:00-17:00" },
  { id: 4, roomId: 2, name: "Sarah", date: new Date("2026-12-09"), slot: "10:00-12:00" },
  { id: 5, roomId: 6, name: "Lucas", date: new Date("2026-12-09"), slot: "08:00-10:00" },
  { id: 6, roomId: 4, name: "Emma", date: new Date("2026-12-09"), slot: "13:00-15:00" },
  { id: 7, roomId: 2, name: "Nathan", date: new Date("2026-12-10"), slot: "08:00-10:00" },
  { id: 8, roomId: 3, name: "Julie", date: new Date("2026-12-10"), slot: "13:00-15:00" },
  { id: 9, roomId: 1, name: "Maxime", date: new Date("2026-12-10"), slot: "15:00-17:00" },
  { id: 10, roomId: 5, name: "Léa", date: new Date("2026-12-11"), slot: "08:00-10:00" },
  { id: 11, roomId: 4, name: "Antoine", date: new Date("2026-12-11"), slot: "10:00-12:00" },
  { id: 12, roomId: 6, name: "Camille", date: new Date("2026-12-11"), slot: "15:00-17:00" },
  { id: 13, roomId: 3, name: "Hugo", date: new Date("2026-12-12"), slot: "08:00-10:00" }
];