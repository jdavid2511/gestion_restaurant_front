import type {CustomerResponse} from "@/app/Customers/customer.interface.ts";
import {useEffect, useState} from "react";
import {CustomerService} from "@/services/customer.ts";
import {showToast} from "@/services/alert.ts";
import Loader from "@/components/Loader.tsx";
import {Button} from "@/components/ui/button.tsx";
import {Card} from "@/components/ui/card.tsx";
import {Crown, Edit2, Plus, Trash2} from "lucide-react";
import Modal from "@/components/Modal.tsx";
import CustomerForm from "@/app/Customers/CustomerForm.tsx";
import {Badge} from "@/components/ui/badge.tsx";


export function CustomerList() {
    const [cusotmers, setCusotmers] = useState<CustomerResponse[]>([]);
    const [open, setOpen] = useState<boolean>(false)
    const [loading, setLoading] = useState(false);
    const [recharge, setRecharge] = useState(false);
    const [dataEdit, setDataEdit] = useState<CustomerResponse | any>({})


    useEffect(() => {
        getAllCustomers();
    }, []);

    useEffect(() => {
        if (recharge) {
            getAllCustomers();
            setRecharge(false)
        }

    }, [recharge]);

    const getAllCustomers = async () => {
        try {
            setLoading(true)
            const data = await CustomerService.getCustomers();
            setCusotmers(data)
            setLoading(false)
        } catch (e) {
            showToast("Hubo un problema al completar la solicitud", "Reintenta más tarde", 4000, "warning")
            console.error("Error cargando mesas", e);
            setLoading(false)
        }
    }

    const getRange = (status: string) => {
        const variants: Record<string, "gold" | "silver" | "bronze"> = {
            BRONCE: "bronze",
            PLATA: "silver",
            ORO: "gold"
        }

        const labels: Record<string, string> = {
            BRONCE:  "Bronce",
            PLATA: "Plata",
            ORO:"Oro"
        }

        return <Badge variant={variants[status] || "default"}>{labels[status]}</Badge>
    }

    const handleOpenCreate = () => {
        setDataEdit(null);   // clave
        setOpen(true);
    };

    const handleEdit = (table: CustomerResponse) => {
        setOpen(true)
        setDataEdit(table)
    }

    if (loading) {
        return <Loader/>;
    }


    return (
        <div
            className="w-full p-8 bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900 min-h-screen">
            <div className="max-w-6xl mx-auto">
                <div className="flex justify-between">
                    <div className="mb-8">
                        <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-2">Clientes</h1>
                        <p className="text-slate-600 dark:text-slate-400">Administra los clientes</p>
                    </div>
                    <Button className="bg-[#005f6b]" onClick={() => handleOpenCreate()}><Plus className="w-3 h-3"/> Registrar
                        Cliente
                    </Button>
                </div>
                <Card className="shadow-lg border-0">
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead
                                className="bg-gradient-to-r from-[#008893] to-[#006b76] dark:from-[#007a85] dark:to-[#005f6b]">
                            <tr>
                                <th className="px-6 py-4 text-left text-sm font-semibold text-white">Nombre</th>
                                <th className="px-6 py-4 text-left text-sm font-semibold text-white">Cédula</th>
                                <th className="px-6 py-4 text-left text-sm font-semibold text-white">Teléfono</th>
                                <th className="px-6 py-4 text-left text-sm font-semibold text-white">Correo</th>
                                <th className="px-6 py-4 text-left text-sm font-semibold text-white">Es VIP</th>
                                <th className="px-6 py-4 text-left text-sm font-semibold text-white">Rango</th>
                                <th className="px-6 py-4 text-left text-sm font-semibold text-white">Puntos</th>
                                <th className="px-6 py-4 text-left text-sm font-semibold text-white">Acciones</th>
                            </tr>
                            </thead>

                            <tbody className="divide-y divide-slate-200 dark:divide-slate-700">
                            {cusotmers.map((customer) => (
                                <tr
                                    key={customer.id}
                                    className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors duration-150">
                                    <td className="px-6 py-4">
                                        <span
                                            className="text-sm font-semibold text-slate-900 dark:text-white">{customer.name}</span>
                                    </td>
                                    <td className="px-6 py-4">
                                      <span
                                          className="inline-flex items-center justify-center w-8 h-8 text-[#008893] dark:text-[#00b8cc] text-sm font-medium">
                                        {customer.nit}
                                      </span>
                                    </td>
                                    <td className="px-6 py-4">
                                      <span
                                          className="inline-flex items-center justify-center w-8 h-8 text-[#008893] dark:text-[#00b8cc] text-sm font-medium">
                                        {customer.phone}
                                      </span>
                                    </td>
                                    <td className="px-6 py-4">
                                      <span
                                          className="inline-flex items-center justify-center w-8 h-8 text-[#008893] dark:text-[#00b8cc] text-sm font-medium">
                                        {customer.email}
                                      </span>
                                    </td>
                                    <td className="px-6 py-4">
                                        {customer.isCustormerVip ? (
                                            <div className="flex items-center gap-2">
                                                <Crown className="w-4 h-4 text-amber-500"/>
                                                <span
                                                    className="text-sm font-medium text-amber-600 dark:text-amber-400">VIP</span>
                                            </div>
                                        ) : (
                                            <span className="text-sm text-slate-400 dark:text-slate-500">—</span>
                                        )}
                                    </td>
                                    <td className="px-6 py-4">
                                          <span
                                              className="inline-flex items-center w-8 h-8
                                              dark:bg-[#008893]/20 text-[#008893] dark:text-[#00b8cc] text-sm font-medium">
                                            {getRange(customer.rangeLevel)}
                                          </span>
                                    </td>
                                    <td className="px-6 py-4">
                                      <span
                                          className="inline-flex items-center justify-center w-8 h-8 text-[#008893] dark:text-[#00b8cc] text-sm font-medium">
                                        {customer.points}
                                      </span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-2">
                                            <Button
                                                onClick={() => handleEdit(customer)}
                                                size="sm"
                                                variant="outline"
                                                className="h-8 w-8 p-0 bg-transparent hover:bg-[#008893]/10 hover:text-[#008893] dark:hover:bg-[#008893]/20 dark:hover:text-[#00b8cc]"
                                                title="Editar mesa"
                                            >
                                                <Edit2 className="w-4 h-4"/>
                                            </Button>
                                            <Button
                                                size="sm"
                                                variant="outline"
                                                className="h-8 w-8 p-0 hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-900/20 dark:hover:text-red-400 bg-transparent"
                                                title="Eliminar mesa"
                                            >
                                                <Trash2 className="w-4 h-4"/>
                                            </Button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                            </tbody>
                        </table>
                    </div>
                    <div
                        className="px-6 py-4 bg-slate-50 dark:bg-slate-900/50 border-t border-slate-200 dark:border-slate-700 flex justify-between text-sm text-slate-600 dark:text-slate-400">
                        <span>
                          Total de mesas: <strong className="text-slate-900 dark:text-white">{cusotmers.length}</strong>
                        </span>
                    </div>
                </Card>
            </div>
            <Modal open={open} onOpenChange={setOpen}>
                <CustomerForm id={dataEdit?.id} initialData={dataEdit ?? undefined} onClose={() => setOpen(false)}
                           onRecharge={() => setRecharge(true)}/>
            </Modal>
        </div>
    )
}