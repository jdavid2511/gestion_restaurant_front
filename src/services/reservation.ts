import {api} from "@/services/api.ts";



export const ReservationService = {
    getReservations: async (): Promise<any[]> => {
        try {
            const data = await api.get("/reservation");
            return data.data
        } catch (e) {
            throw e;
        }
    },
    createReservation: async (reservation: any): Promise<any> => {
        try {
            return await api.post("/reservation", reservation);
        } catch (e) {
            throw e;
        }
    },
    updateReservation: async (id: string, reservation: any): Promise<any> => {
        try {
            return await api.put("/reservation/"+ id, reservation);
        } catch (e) {
            throw e;
        }
    },
    deleteReservationById: async (id: string): Promise<any> => {
        try {
            return await api.get("/reservation/" + id);
        } catch (e) {
            throw e;
        }
    }
}