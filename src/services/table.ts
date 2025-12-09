import {api} from "@/services/api.ts";
import type {TableData, TableResponse} from "@/app/Tables/table.interface.ts";


export const TableService = {
    getTables: async (): Promise<TableResponse[]> => {
        try {
            const data = await api.get("/tables");
            return data.data
        } catch (e) {
            throw e;
        }
    },
    createTable: async (table: TableData): Promise<any> => {
        try {
            return await api.post("/tables", table);
        } catch (e) {
            throw e;
        }
    },
    updateTable: async (id: string, table: TableData): Promise<any> => {
        try {
            return await api.put("/tables/"+ id, table);
        } catch (e) {
            throw e;
        }
    },
    getTablesAvalibles: async (capacity: number): Promise<TableResponse[]> => {
        try {
            const data = await api.get("/tables/available", {
                params:{ capacity }});
            return data.data
        } catch (e) {
            throw e;
        }
    },
    deleteTableById: async (id: string): Promise<any> => {
        try {
            return await api.get("/tables/" + id);
        } catch (e) {
            throw e;
        }
    }
}