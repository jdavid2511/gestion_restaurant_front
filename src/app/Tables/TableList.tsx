import {Card} from "@/components/ui/card.tsx";
import {Crown, Edit2, Plus, Trash2} from "lucide-react";
import {Button} from "@/components/ui/button.tsx";
import {useEffect, useState} from "react";
import {Badge} from "@/components/ui/badge.tsx";
import Modal from "@/components/Modal.tsx";
import {TableService} from "@/services/table.ts";
import {showToast} from "@/services/alert.ts";
import Loader from "@/components/Loader.tsx";
import TableForm from "@/app/Tables/TableForm.tsx";
import type {TableResponse} from "@/app/Tables/table.interface.ts";

export function TableList() {
    const [tables, setTables] = useState<TableResponse[]>([]);
    const [open, setOpen] = useState<boolean>(false)
    const [loading, setLoading] = useState(false);
    const [recharge, setRecharge] = useState(false);
    const [dataEdit, setDataEdit] = useState<TableResponse | any>({})


    useEffect(() => {
        getAllTables();
    }, []);

    useEffect(() => {
        if (recharge) {
            getAllTables();
            setRecharge(false)
        }

    }, [recharge]);

    const getAllTables = async () => {
        try {
            setLoading(true)
            const data = await TableService.getTables();
            setTables(data)
            setLoading(false)
        } catch (e) {
            showToast("Hubo un problema al completar la solicitud", "Reintenta más tarde", 4000, "warning")
            console.error("Error cargando mesas", e);
            setLoading(false)
        }
    }
    const getStatusBadge = (status: string) => {
        const variants: Record<string, "default" | "secondary" | "destructive"> = {
            DISPONIBLE: "default",
            FUERA_DE_SERVICIO: "destructive",
            RESERVADO: "secondary",
        }

        const labels: Record<string, string> = {
            DISPONIBLE: "Disponible",
            FUERA_DE_SERVICIO: "Fuera de servicio",
            RESERVADO: "Reservada",
        }

        return <Badge variant={variants[status] || "default"}>{labels[status]}</Badge>
    }

    const handleOpenCreate = () => {
        setDataEdit(null);   // clave
        setOpen(true);
    };

    const handleEdit = (table: TableResponse) => {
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
                        <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-2">Mesas</h1>
                        <p className="text-slate-600 dark:text-slate-400">Administra tus mesas y reservaciones</p>
                    </div>
                    <Button className="bg-[#005f6b]" onClick={() => handleOpenCreate()}><Plus className="w-3 h-3"/> Registrar
                        Mesa
                    </Button>
                </div>
                <Card className="shadow-lg border-0">
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead
                                className="bg-gradient-to-r from-[#008893] to-[#006b76] dark:from-[#007a85] dark:to-[#005f6b]">
                            <tr>
                                <th className="px-6 py-4 text-center text-sm font-semibold text-white">Número</th>
                                <th className="px-6 py-4 text-center text-sm font-semibold text-white">Capacidad</th>
                                <th className="px-6 py-4 text-center text-sm font-semibold text-white">Estado</th>
                                <th className="px-6 py-4 text-center text-sm font-semibold text-white">VIP</th>
                                <th className="px-6 py-4 text-center text-sm font-semibold text-white">Acciones</th>
                            </tr>
                            </thead>

                            <tbody className="divide-y divide-slate-200 dark:divide-slate-700">
                            {tables.map((table) => (
                                <tr
                                    key={table.id}
                                    className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors duration-150"
                                >
                                    <td className="px-6 py-4 text-center">
                                        <span
                                            className="text-sm font-semibold text-slate-900 dark:text-white">#{table.tableNumber}</span>
                                    </td>
                                    <td className="px-6 py-4 text-center">
                                      <span
                                          className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#008893]/10 dark:bg-[#008893]/20 text-[#008893] dark:text-[#00b8cc] text-sm font-medium">
                                        {table.capacity}
                                      </span>
                                    </td>
                                    <td className="px-6 py-4 text-center">{getStatusBadge(table.status)}</td>
                                    <td className="px-6 py-4 text-center">
                                        {table.isTableVip ? (
                                            <div className="flex items-center gap-2">
                                                <Crown className="w-4 h-4 text-amber-500"/>
                                                <span
                                                    className="text-sm font-medium text-amber-600 dark:text-amber-400">VIP</span>
                                            </div>
                                        ) : (
                                            <span className="text-sm text-slate-400 dark:text-slate-500">—</span>
                                        )}
                                    </td>
                                    <td className="px-6 py-4 flex gap-2 justify-center">
                                        <div className="flex items-center gap-2">
                                            <Button
                                                onClick={() => handleEdit(table)}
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
              Total de mesas: <strong className="text-slate-900 dark:text-white">{tables.length}</strong>
            </span>
                        <span>
              Disponibles:
              <strong className="text-green-600 dark:text-green-400">
                {tables.filter((t) => t.status === "DISPONIBLE").length}
              </strong>
            </span>
                        <span>
              Fuera de servicio:
              <strong className="text-red-600 dark:text-red-400">
                {tables.filter((t) => t.status === "FUERA_DE_SERVICIO").length}
              </strong>
            </span>
                    </div>
                </Card>
            </div>
            <Modal open={open} onOpenChange={setOpen}>
                <TableForm id={dataEdit?.id} initialData={dataEdit ?? undefined} onClose={() => setOpen(false)}
                           onRecharge={() => setRecharge(true)}/>
            </Modal>
        </div>
    )
}