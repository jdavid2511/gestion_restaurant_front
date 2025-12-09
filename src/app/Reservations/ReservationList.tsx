import {useEffect, useState} from "react";
import {showToast} from "@/services/alert.ts";
import {Badge} from "@/components/ui/badge.tsx";
import Loader from "@/components/Loader.tsx";
import {Button} from "@/components/ui/button.tsx";
import {Card} from "@/components/ui/card.tsx";
import Modal from "@/components/Modal.tsx";
import type {ReservationResponse} from "@/app/Reservations/reservation.interface.ts";
import {ReservationService} from "@/services/reservation.ts";
import {Check, Edit2, Plus, Trash2} from "lucide-react";
import ReservationForm from "@/app/Reservations/ReservationForm.tsx";

export function ReservationList() {
    const [reservations, setResevations] = useState<ReservationResponse[]>([]);
    const [open, setOpen] = useState<boolean>(false)
    const [loading, setLoading] = useState(false);
    const [recharge, setRecharge] = useState(false)
    const [dataEdit, setDataEdit] = useState<ReservationResponse | any>({})


    useEffect(() => {
        getReservations();
    }, []);

    useEffect(() => {
        if (recharge) {
            getReservations();
            setRecharge(false)
        }

    }, [recharge]);

    const confirmReserva = async(id: string) => {
        try {
            setLoading(true)
            await ReservationService.confirmarReservation(id)
            setRecharge(true)
        } catch (e) {
            showToast("Hubo un problema al completar la solicitud", "Reintenta más tarde", 4000, "warning")
            setLoading(false)
        }
    }

    const eliminarReserva = async(id: string) => {
        try {
            setLoading(true)
            await ReservationService.deleteReservationById(id)
            setRecharge(true)
        } catch (e) {
            showToast("Hubo un problema al completar la solicitud", "Reintenta más tarde", 4000, "warning")
            setLoading(false)
        }
    }

    const getReservations = async () => {
        try {
            setLoading(true)
            const data = await ReservationService.getReservations();
            setResevations(data)
            setLoading(false)
        } catch (e) {
            showToast("Hubo un problema al completar la solicitud", "Reintenta más tarde", 4000, "warning")
            console.error("Error cargando mesas", e);
            setLoading(false)
        }
    }

    const formatDateTime = (value: string) => {
        const date = new Date(value);
        return date.toLocaleString("es-CO", {
            year: "numeric",
            month: "2-digit",
            day: "2-digit",
            hour: "2-digit",
            minute: "2-digit",
        });
    };

    const getStatusBadge = (status: string) => {
        const variants: Record<string, "default" | "secondary" | "destructive" | "confirm"> = {
            PENDIENTE: "default",
            CANCELADA: "destructive",
            COMPLETADA: "secondary",
            CONFIRMADA: "confirm"
        }

        const labels: Record<string, string> = {
           PENDIENTE:  "Pendiente",
           CANCELADA: "Cancelada",
           COMPLETADA:"Completada",
           CONFIRMADA: "Confirmada"
        }

        return <Badge variant={variants[status] || "default"}>{labels[status]}</Badge>
    }
    const handleOpenCreate = () => {
        setOpen(true);
        setDataEdit(null);   // clave
    };

    const  handleEdit = (reservation: ReservationResponse) => {
        setOpen(true)
        setDataEdit(reservation)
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
                        <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-2">Reservas</h1>
                        <p className="text-slate-600 dark:text-slate-400">Administra las reservaciones</p>
                    </div>
                    <Button className="bg-[#005f6b]" onClick={() => handleOpenCreate()}><Plus className="w-3 h-3"/> Registrar
                        Reverva
                    </Button>
                </div>
                <Card className="shadow-lg border-0">
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead
                                className="bg-gradient-to-r from-[#008893] to-[#006b76] dark:from-[#007a85] dark:to-[#005f6b]">
                            <tr>
                                <th className="px-6 py-4 text-center text-sm font-semibold text-white">Nombre cliente</th>
                                <th className="px-6 py-4 text-center text-sm font-semibold text-white">Numero de telefono</th>
                                <th className="px-6 py-4 text-center text-sm font-semibold text-white">Fecha y hora</th>
                                <th className="px-6 py-4 text-center text-sm font-semibold text-white">Numero de personas</th>
                                <th className="px-6 py-4 text-center text-sm font-semibold text-white">Estado</th>
                                <th className="px-6 py-4 text-center text-sm font-semibold text-white">Acciones</th>
                            </tr>
                            </thead>

                            <tbody className="divide-y divide-slate-200 dark:divide-slate-700">
                            {reservations.map((reservation) => (
                                <tr
                                    key={reservation.id}
                                    className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors duration-150"
                                >
                                    <td className="px-6 py-4 text-center">
                                        <span
                                            className="text-sm text-right font-semibold
                                            text-slate-900 dark:text-white">{reservation.customerDTO.name}</span>
                                    </td>
                                    <td className="px-6 py-4 text-center">
                                          <span
                                              className="inline-flex items-center w-8 h-8
                                              dark:bg-[#008893]/20 text-[#008893] dark:text-[#00b8cc] text-sm font-medium">
                                            {reservation.customerDTO.phone}
                                          </span>
                                    </td>
                                    <td className="px-4 py-2 w-56 text-center">
                                          <span
                                              className="inline-flex items-center w-8 h-8
                                              dark:bg-[#008893]/20 text-[#008893] dark:text-[#00b8cc] text-sm font-medium">
                                            {formatDateTime(reservation.reservationDate)}
                                          </span>
                                    </td>
                                    <td className="px-4 py-2 text-center">
                                        <span
                                            className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#008893]/10 dark:bg-[#008893]/20 text-[#008893] dark:text-[#00b8cc] text-sm font-medium">
                                            {reservation.numberOfPeople}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-center">
                                          <span
                                              className="inline-flex items-center w-8 h-8
                                              dark:bg-[#008893]/20 text-[#008893] dark:text-[#00b8cc] text-sm font-medium">
                                            {getStatusBadge(reservation.status)}
                                          </span>
                                    </td>
                                    <td className="px-6 py-4 flex gap-2 justify-center">
                                        <div className="flex items-center gap-2">
                                            {reservation.status != "CANCELADA" && (
                                                <Button
                                                    onClick={() => handleEdit(reservation)}
                                                    size="sm"
                                                    variant="outline"
                                                    className="h-8 w-8 p-0 bg-transparent hover:bg-[#008893]/10 hover:text-[#008893] dark:hover:bg-[#008893]/20 dark:hover:text-[#00b8cc]"
                                                    title="Editar Reserva">
                                                    <Edit2 className="w-4 h-4"/>
                                                </Button>
                                            )}
                                            {reservation.status != "CANCELADA" && (
                                                <Button
                                                    size="sm"
                                                    variant="outline"
                                                    onClick={() => eliminarReserva(reservation.id.toString())}
                                                    className="h-8 w-8 p-0 hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-900/20 dark:hover:text-red-400 bg-transparent"
                                                    title="Cancelar Reserva">
                                                    <Trash2 className="w-4 h-4"/>
                                                </Button>
                                            )}
                                            {reservation.status === "PENDIENTE" && (
                                                <div>
                                                    <Button
                                                        size="sm"
                                                        variant="outline"
                                                        onClick={() => confirmReserva(reservation.id.toString())}
                                                        className="h-8 w-8 p-0 hover:bg-green-50 hover:text-green-600 dark:hover:bg-green-900/20 dark:hover:text-green-400 bg-transparent"
                                                        title="Confirmar Reserva">
                                                        <Check className="w-4 h-4"/>
                                                    </Button>
                                                </div>
                                            )}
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
                          Total de Reservas: <strong className="text-slate-900 dark:text-white">{reservations.length}</strong>
                        </span>
                        <span>
                          Confirmadas: <strong className="text-green-600 dark:text-green-400">
                            {reservations.filter((t) => t.status === "CONFIRMADA").length}
                          </strong>
                        </span>
                        <span>
                          Pendientes: <strong className="text-blue-600 dark:text-blue-400">
                            {reservations.filter((t) => t.status === "PENDIENTE").length}
                          </strong>
                        </span>
                        <span>
                          Canceladas: <strong className="text-red-600 dark:text-red-400">
                            {reservations.filter((t) => t.status === "CANCELADA").length}
                          </strong>
                        </span>
                    </div>
                </Card>
            </div>
            <Modal open={open} onOpenChange={setOpen}>
                <ReservationForm id={dataEdit?.id} initialData={dataEdit ?? undefined} onClose={() =>setOpen(false)}
                                 onRecharge={() => setRecharge(true)}/>
            </Modal>
        </div>
    )
}