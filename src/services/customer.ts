import type {CustomerData, CustomerResponse} from "@/app/Customers/customer.interface.ts";
import {api} from "@/services/api.ts";

export const CustomerService = {
    getCustomers : async (): Promise<CustomerResponse[]> => {
        try {
            const data = await api.get("/customers");
            return data.data
        } catch (e) {
            throw e;
        }
    },
    createCustomer: async (customer: CustomerData): Promise<any> => {
        try {
            return await api.post("/customers", customer);
        } catch (e) {
            throw e;
        }
    },
    updateCustomer: async (id: string, customer: CustomerData): Promise<any> => {
        try {
            return await api.put("/customers/" + id, customer);
        } catch (e) {
            throw e;
        }
    },
    getCustomerById: async (id: string): Promise<CustomerResponse> => {
        try {
            const data = await api.get("/customers/"+id);
            return data.data
        } catch (e) {
            throw e;
        }
    },
    getCustomerByNit: async (nit: string): Promise<CustomerResponse> => {
        try {
            const data = await api.get("/customers/exist/", {
                params: {nit}
            });
            return data.data
        } catch (e) {
            throw e;
        }
    }
}