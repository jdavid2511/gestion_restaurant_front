import {api} from "@/services/api.ts";
import type {ReservationData, ReservationResponse} from "@/app/Reservations/reservation.interface.ts";



export const ReservationService = {
    getReservations: async (): Promise<ReservationResponse[]> => {
        try {
            const data = await api.get("/reservations");
            return data.data
        } catch (e) {
            throw e;
        }
    },
    createReservation: async (reservation: ReservationData): Promise<any> => {
        try {
            return await api.post("/reservations", reservation);
        } catch (e) {
            throw e;
        }
    },
    updateReservation: async (id: string, reservation: ReservationData): Promise<any> => {
        try {
            return await api.put("/reservations/"+ id, reservation);
        } catch (e) {
            throw e;
        }
    },
    confirmarReservation: async (id: string): Promise<any> => {
        try {
            return await api.put("/reservations/"+ id + "/confirm");
        } catch (e) {
            throw e;
        }
    },
    deleteReservationById: async (id: string): Promise<any> => {
        try {
            return await api.delete("/reservations/" + id);
        } catch (e) {
            throw e;
        }
    }
}