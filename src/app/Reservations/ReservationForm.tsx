import {useState} from "react";
import {showToast} from "@/services/alert.ts";
import Loader from "@/components/Loader.tsx";
import {Card} from "@/components/ui/card.tsx";
import {Label} from "@/components/ui/label.tsx";
import {Input} from "@/components/ui/input.tsx";
import {Select, SelectContent, SelectItem, SelectTrigger, SelectValue} from "@/components/ui/select.tsx";
import {Button} from "@/components/ui/button.tsx";
import type {ReservationData, ReservationResponse} from "@/app/Reservations/reservation.interface.ts";
import {ReservationService} from "@/services/reservation.ts";
import type {TableResponse} from "@/app/Tables/table.interface.ts";
import {TableService} from "@/services/table.ts";
import {CustomerService} from "@/services/customer.ts";
import type {CustomerData, CustomerResponse} from "@/app/Customers/customer.interface.ts";
import {RadioGroup, RadioGroupItem} from "@/components/ui/radio-group.tsx";

export default function ReservationForm({initialData, onClose, onRecharge, id}: {
    initialData?: ReservationData,
    onClose: () => void,
    onRecharge: () => void,
    id: string
}) {
    const [loading, setLoading] = useState(false);
    const [tables, setTables] = useState<TableResponse[]>([]);
    const [errors, setErrors] = useState<Partial<Record<keyof ReservationData, string>>>({});
    const [errorsCustomer, setErrorsCustomer] = useState<Partial<Record<keyof CustomerResponse, string>>>({});
    const [customer, setCustomer] = useState<CustomerResponse | null>(null);
    const [customerNotFound, setCustomerNotFound] = useState(false);
    const [formData, setFormData] = useState<ReservationData>(initialData ||
        {
            customerDTO: {
                id: 0,
                nit: "",
                name: "",
                phone: "",
                email: "",
                isCustormerVip: false,
                rangeLevel: "BRONCE",
                points: 0
            },
            tableId: 0,
            reservationDate: "",
            numberOfPeople: 0,
            durationHours: 0
        });

    const [formDataCustomer, setFormDataCustomer] = useState<CustomerData>(
        {
            nit: "",
            name: "",
            phone: "",
            email: "",
            isCustormerVip: false,
            rangeLevel: "BRONCE",
            points: 0
        });
    console.log(initialData);
    const fetchCustomer = async () => {
        console.log(formDataCustomer.nit)
        if (!formDataCustomer.nit) return;
        try {
            const res = await CustomerService.getCustomerByNit(formDataCustomer.nit);
            setCustomer(res)
            setCustomerNotFound(false);

            // si quieres, rellenar formData.customerDTO con los datos encontrados
            setFormDataCustomer(prev => ({
                ...prev,
                customerDTO: res,
            }));
        } catch (e: any) {
            setCustomer(null);
            setCustomerNotFound(true);
        }
    };

    const validate = (data: ReservationData, dataCustomer: CustomerData): boolean => {
        const newErrors: Partial<Record<keyof ReservationResponse, string>> = {};
        const newErrorsCustomer: Partial<Record<keyof CustomerResponse, string>> = {};
        if (!dataCustomer.nit) {
            newErrorsCustomer.nit = "El numero de identificacion es requerido"
        }
        if (!dataCustomer.name) {
            newErrorsCustomer.name = "El nombre del cliente es requerido"
        }
        if (!dataCustomer.email){
            newErrorsCustomer.email = "El email del cliente es requerido"
        }
        if (!dataCustomer.phone) {
            newErrorsCustomer.phone = "El numero del cliente es requerido"
        }
        if (!dataCustomer.isCustormerVip) {
            newErrorsCustomer.isCustormerVip = "Se requeire saber si el usuario es vip"
        }
        if (!data.reservationDate) {
            newErrors.reservationDate = "La fecha de la reserva es obligatorio";
        }
        if (!data.numberOfPeople) {
            newErrors.numberOfPeople = "El numero de personas es requerido";
        }
        if (!data.durationHours) {
            newErrors.durationHours = "La duracion de la reserva es requerida"
        }
            setErrorsCustomer(newErrorsCustomer)
            setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const getAllTablesAvalible = async (cantity: number) => {
        try {
            setLoading(true)
            const data = await TableService.getTablesAvalibles(cantity);
            setTables(data)
            console.log(data)
            setLoading(false)
        } catch (e) {
            showToast("Hubo un problema al completar la solicitud", "Reintenta más tarde", 4000, "warning")
            console.error("Error cargando mesas", e);
            setLoading(false)
        }
    }

    const handleSubmit = async () => {
        if (!validate(formData, formDataCustomer)) {
            return;
        }
        setLoading(true);

        try {

            let reservationToSave: any
            if (id) {
               await ReservationService.updateReservation(id, formData);
            } else {
                console.log(formDataCustomer)
                if (customerNotFound) {
                    const savedCustomer = await CustomerService.createCustomer(formDataCustomer);
                    const customerRes = await CustomerService.getCustomerById(savedCustomer.id);
                    setCustomer(customerRes);
                    setCustomerNotFound(false);
                    reservationToSave = {
                        ...formData,
                        customerDTO: customerRes,
                    };
                } else {
                    reservationToSave = {
                        ...formData,
                        customerDTO: customer,
                    };
                }
                await ReservationService.createReservation(reservationToSave);


            }

            // Mostrar mensaje de éxito
            showToast(
                id ? "Reserva Editada" : "Reserva registrada",
                id ? "La reserva se ha editado correctamente" : "La reserva se ha registrado éxitosamente.",
                4000,
                "success"
            );

            // Limpiar formulario solo si es creación
            if (!id && !initialData) {
                setFormData({
                    customerDTO: {
                        id: 0,
                        nit: "",
                        name: "",
                        phone: "",
                        email: "",
                        isCustormerVip: false,
                        rangeLevel: "BRONCE",
                        points: 0
                    },
                    tableId: 0,
                    reservationDate: "",
                    numberOfPeople: 0,
                    durationHours: 0
                });
            }

            onClose();
            onRecharge();

        } catch (e: any) {
            console.error('Error completo:', e);

            // Extraer el mensaje de error del backend
            let errorMessage = "Ocurrió un error al procesar la reserva";

            if (e.response?.data?.message) {
                // Si es un error de axios con respuesta del backend
                errorMessage = e.response.data.message;
            } else if (e.message) {
                // Si es un error con mensaje directo
                errorMessage = e.message;
            }

            showToast(
                "Error",
                errorMessage,
                5000,
                "error"
            );
        } finally {
            setLoading(false);
        }
    };


    const handleInputChange = (field: keyof ReservationData, value: string | boolean) => {
        setFormData(prev => ({...prev, [field]: value}));
        if (errors[field]) {
            setErrors(prev => ({...prev, [field]: undefined}));
        }
    };

    const handleInputChangeCustomer = (field: keyof CustomerData, value: string | boolean) => {
        setFormDataCustomer(prev => ({...prev, [field]: value}));
        if (errorsCustomer[field]) {
            setErrors(prev => ({...prev, [field]: undefined}));
        }
    };

    if (loading) return <Loader height="h-48"/>

    return (
        <Card className="w-full max-w-md mx-auto border-0 shadow-none p-0">
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                    {initialData ? "Editar Reserva" : "Nueva Reserva"}
                </h2>
            </div>

            <div className="space-y-6">
                {initialData == null && (
                    <div className="space-y-3">
                        <div className="space-y-2">
                            <Label htmlFor="nit">Documento cliente</Label>
                            <Input
                                id="nit"
                                type="text"
                                value={formDataCustomer.nit}
                                onChange={(e) => handleInputChangeCustomer("nit", e.target.value)}
                                onBlur={fetchCustomer}
                            />
                            {customer && (
                                <p className="text-xs text-slate-600">
                                    {customer.name} · {customer.email} · VIP: {customer.isCustormerVip ? "Sí" : "No"}
                                </p>
                            )}
                        </div>

                        {customerNotFound && (
                            <div className="space-y-3 border p-3 rounded-md">
                                <p className="text-sm font-semibold">Nuevo cliente</p>

                                <Input
                                placeholder="Nombre"
                                value={formDataCustomer.name}
                                onChange={(e) =>
                                    handleInputChangeCustomer("name", e.target.value)}/>
                                <Input
                                    placeholder="Correo"
                                    type="email"
                                    value={formDataCustomer.email}
                                    onChange={(e) =>
                                        handleInputChangeCustomer("email", e.target.value)}/>
                                <Input
                                    placeholder="telefono"
                                    type="number"
                                    value={formDataCustomer.phone}
                                    onChange={(e) =>
                                        handleInputChangeCustomer("phone", e.target.value)}/>

                                <div className="space-y-3">
                                    <Label>Cliente VIP?</Label>
                                    <RadioGroup
                                        value={formDataCustomer.isCustormerVip ? "true" : "false"}
                                        onValueChange={(value) =>
                                            handleInputChangeCustomer("isCustormerVip", value === "true")}>
                                        {/* Es VIP */}
                                        <div className="flex items-center space-x-2 p-3 rounded-lg border
                                        hover:bg-slate-50 cursor-pointer">
                                            <RadioGroupItem value="true" id="vip-si"/>
                                            <Label htmlFor="vip-si" className="flex-1 cursor-pointer">
                                                <span className="inline-flex items-center gap-2">
                                                    <span className="w-2 h-2 rounded-full bg-green-500"></span>
                                                    Sí, es VIP
                                                </span>
                                            </Label>
                                        </div>

                                        {/* No es VIP */}
                                        <div className="flex items-center space-x-2 p-3 rounded-lg border hover:bg-slate-50 cursor-pointer">
                                            <RadioGroupItem value="false" id="vip-no"/>
                                            <Label htmlFor="vip-no" className="flex-1 cursor-pointer">
                                                <span className="flex items-center gap-2">
                                                    <span className="w-2 h-2 rounded-full bg-blue-500"></span>
                                                    No es VIP
                                                </span>
                                            </Label>
                                        </div>
                                    </RadioGroup>
                                </div>
                            </div>
                        )}
                    </div>
                )}
                {initialData != null && (
                    <div className="space-y-2">
                        <div className="space-y-2">
                            <Label htmlFor="nit">Documento cliente</Label>
                            <Input
                                id="nit"
                                type="text"
                                value={formData.customerDTO.nit}
                                onBlur={fetchCustomer}
                                disabled
                            />

                            <p className="text-xs text-slate-600">
                                {formData.customerDTO.name} · {formData.customerDTO.email} ·
                                VIP: {formData.customerDTO.isCustormerVip ? "Sí" : "No"}
                            </p>

                        </div>
                    </div>
                )}

                <div className="space-y-2">
                    <Label htmlFor="numero">Número de personas</Label>
                    <Input
                        id="numero"
                        type="number"
                        placeholder="Ej: 1, 2, 3..."
                        value={formData.numberOfPeople}
                        onChange={(e) => handleInputChange("numberOfPeople", e.target.value)}
                        onBlur={() => getAllTablesAvalible(formData.numberOfPeople)}
                        className="border border-slate-200 dark:border-slate-700 focus:border-[#008893]"
                    />
                    {errors.numberOfPeople && (
                        <small className="text-red-500">{errors.numberOfPeople}</small>
                    )}
                </div>

                <div className="space-y-2">
                    <Label htmlFor="Fecha para la reserva">Número de personas</Label>
                    <Input
                        id="reservationDate"
                        type="datetime-local"
                        value={formData.reservationDate}
                        onChange={(e) => handleInputChange("reservationDate", e.target.value)}
                        className="border border-slate-200 dark:border-slate-700 focus:border-[#008893]"
                    />
                    {errors.reservationDate && (
                        <small className="text-red-500">{errors.reservationDate}</small>
                    )}
                </div>

                <div className="space-y-2">
                    <Label htmlFor="durationHours">Duracion de Reserva</Label>
                    <Input
                        id="durationHours"
                        type="number"
                        placeholder="Ej: 1, 2, 3..."
                        value={formData.durationHours}
                        onChange={(e) => handleInputChange("durationHours", e.target.value)}
                        onBlur={() => getAllTablesAvalible(formData.durationHours)}
                        className="border border-slate-200 dark:border-slate-700 focus:border-[#008893]"
                    />
                    {errors.durationHours && (
                        <small className="text-red-500">{errors.durationHours}</small>
                    )}
                </div>

                {/* Mesas (Select) */}
                <div className="space-y-3.5">
                    <Label>Mesas</Label>

                    <Select
                        value={formData.tableId?.toString()}
                        onValueChange={(value) => handleInputChange("tableId", value)}>
                        <SelectTrigger className="w-full border border-slate-200 dark:border-slate-700">
                            <SelectValue placeholder="Selecciona la mesa" />
                        </SelectTrigger>

                        <SelectContent>
                            {tables.map((table) => (
                                <SelectItem key={table.id} value={table.id.toString()}>
                                    Mesa {table.tableNumber} · {table.capacity} personas
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>

                    {errors.tableId && (
                        <small className="text-red-500">{errors.tableId}</small>
                    )}
                </div>

                <div className="flex gap-3 pt-4">
                    <Button
                        onClick={handleSubmit}
                        className="flex-1 bg-[#008893] hover:bg-[#006b76] text-white font-semibold"
                        disabled={loading}
                    >
                        {initialData ? "Actualizar" : "Crear"}
                    </Button>
                </div>
            </div>
        </Card>
    );
}