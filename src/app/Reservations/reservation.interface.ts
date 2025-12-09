import type {CustomerResponse} from "@/app/Customers/customer.interface.ts";

type ReservationStatus = 'PENDIENTE' | 'CONFIRMADA'| 'CANCELADA' | 'COMPLETADA';

export interface ReservationResponse {
    id: string
    customerDTO: CustomerResponse
    tableId: number
    reservationDate: string
    numberOfPeople: number
    durationHours: number
    status: ReservationStatus
    createdAt?: string
    confirmedAt?: string
}

export interface ReservationData {
    customerDTO: CustomerResponse
    tableId: number
    reservationDate: string
    numberOfPeople: number
    durationHours: number
}