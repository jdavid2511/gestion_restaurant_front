type RangeLevel =  'BRONCE' | 'PLATA' | 'ORO';


export interface CustomerResponse {
    id?: number
    nit: string
    name: string
    phone: string
    email?: string
    isCustormerVip: boolean
    rangeLevel: RangeLevel
    points?: number
}

export interface CustomerData {
    nit: string
    name: string
    phone: string
    email?: string
    isCustormerVip: boolean
    rangeLevel: RangeLevel
    points?: number
}