type ReservationStatus = 'PENDING' | 'CONFIRMED'| 'CANCELLED' | 'COMPLETED';

type RangeLevel =  'BRONZE' | 'SILVER' | 'GOLD';


export interface Customer {
    id?: number
    name: string
    phone: string
    email?: string
    isVip: boolean
    loyaltyLevel?: RangeLevel
    loyaltyPoints?: number
}

export interface Reservation {
    id?: number
    customer: Customer
    tableId: number
    reservationDate: string
    numberOfPeople: number
    durationHours: number
    status: ReservationStatus
    createdAt?: string
    confirmedAt?: string
}