import {useState} from 'react';
import {Card} from '@/components/ui/card';
import {Input} from '@/components/ui/input';
import {Label} from '@/components/ui/label';
import {Button} from '@/components/ui/button';
import {showToast} from "@/services/alert.ts";
import Loader from "@/components/Loader.tsx";
import type {CustomerData} from "@/app/Customers/customer.interface.ts";
import {CustomerService} from "@/services/customer.ts";
import {RadioGroup, RadioGroupItem} from "@/components/ui/radio-group.tsx";

export default function CustomerForm({initialData, onClose, onRecharge, id}: {
    initialData?: CustomerData,
    onClose: () => void,
    onRecharge: () => void,
    id: string
}) {
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState<CustomerData>(initialData ||
        {
            nit: "",
            name: "",
            phone: "",
            email: "",
            isCustormerVip: false,
            rangeLevel: "BRONCE",
            points: 0
        });
    const [errors, setErrors] = useState<Partial<Record<keyof CustomerData, string>>>({});

    const validate = (data: CustomerData): boolean => {
        const newErrors: Partial<Record<keyof CustomerData, string>> = {};

        if (!data.nit) {
            newErrors.nit = "La cedula es obligaoria";
        }
        if (!data.name) {
            newErrors.name = "El nombre es obligatorio";

        }
        if (!data.phone) {
            newErrors.phone = "El numero es obligatorio";
        }
        if (!data.email) {
            newErrors.email = "El email es obligatorio";
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = () => {


        if (!validate(formData)) {
            return;
        }

        setLoading(true);

        console.log(formData)
        const petition = id ? CustomerService.updateCustomer(id, formData): CustomerService.createCustomer(formData)
        petition.then(() => {
            showToast(id ? "Cliente Editada" : "Cliente registrada", id ? "La cliente se ha editado correctamente" : "La cliente se ha registrado éxitosamente.",
                4000, "success");
            setLoading(false);
            if (!initialData) {
                setFormData({
                    nit: "",
                    name: "",
                    phone: "",
                    email: "",
                    isCustormerVip: false,
                    rangeLevel: "BRONCE",
                    points: 0
                });
            }
            onClose();
            onRecharge();
        })
            .catch((error) => {
                showToast("No se registró la cliente", error.response.data.message,
                    4000, "warning");
                setLoading(false);
            })
    };

    const handleInputChange = (field: keyof CustomerData, value: string | boolean) => {
        setFormData(prev => ({...prev, [field]: value}));
        if (errors[field]) {
            setErrors(prev => ({...prev, [field]: undefined}));
        }
    };

    if (loading) return <Loader height="h-48"/>

    return (
        <Card className="w-full max-w-md mx-auto border-0 shadow-none p-0">
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                    {initialData ? "Editar cliente" : "Nueva cliente"}
                </h2>
            </div>

            <div className="space-y-6">
                <div className="space-y-2">
                    <Label htmlFor="nit">Cédula del cliente</Label>
                    <Input
                        id="nit"
                        type="number"
                        value={formData.nit}
                        onChange={(e) => handleInputChange("nit", e.target.value)}
                        className="border border-slate-200 dark:border-slate-700 focus:border-[#008893]"
                    />
                    {errors.nit && (
                        <small className="text-red-500">{errors.nit}</small>
                    )}
                </div>
                <div className="space-y-2">
                    <Label htmlFor="name">Nombre del cliente</Label>
                    <Input
                        id="name"
                        type="text"
                        value={formData.name}
                        onChange={(e) => handleInputChange("name", e.target.value)}
                        className="border border-slate-200 dark:border-slate-700 focus:border-[#008893]"
                    />
                    {errors.name && (
                        <small className="text-red-500">{errors.name}</small>
                    )}
                </div>
                <div className="space-y-2">
                    <Label htmlFor="phone">Número del cliente</Label>
                    <Input
                        id="phone"
                        type="number"
                        value={formData.phone}
                        onChange={(e) => handleInputChange("phone", e.target.value)}
                        className="border border-slate-200 dark:border-slate-700 focus:border-[#008893]"
                    />
                    {errors.phone && (
                        <small className="text-red-500">{errors.phone}</small>
                    )}
                </div>
                <div className="space-y-2">
                    <Label htmlFor="nit">email del cliente</Label>
                    <Input
                        id="nit"
                        type="email"
                        value={formData.email}
                        onChange={(e) => handleInputChange("email", e.target.value)}
                        className="border border-slate-200 dark:border-slate-700 focus:border-[#008893]"
                    />
                    {errors.email && (
                        <small className="text-red-500">{errors.email}</small>
                    )}
                </div>
                <div className="space-y-3">
                    <Label>Cliente VIP?</Label>
                    <RadioGroup
                        value={formData.isCustormerVip ? "true" : "false"}
                        onValueChange={(value) =>
                            handleInputChange("isCustormerVip", value === "true")}>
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