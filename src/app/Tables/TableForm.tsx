import {useState} from 'react';
import {Card} from '@/components/ui/card';
import {Input} from '@/components/ui/input';
import {Label} from '@/components/ui/label';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import {Button} from '@/components/ui/button';
import {RadioGroup, RadioGroupItem} from '@/components/ui/radio-group';
import {TableService} from "@/services/table.ts";
import {showToast} from "@/services/alert.ts";
import Loader from "@/components/Loader.tsx";
import type {TableData} from "@/app/Tables/table.interface.ts";

export default function TableForm({initialData, onClose, onRecharge, id}: {
    initialData?: TableData,
    onClose: () => void,
    onRecharge: () => void,
    id: string
}) {
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState<TableData>(initialData ||
        {
            capacity: "",
            isTableVip: false,
            status: "DISPONIBLE",
            tableNumber: ""
        });
    const [errors, setErrors] = useState<Partial<Record<keyof TableData, string>>>({});

    const validate = (data: TableData): boolean => {
        const newErrors: Partial<Record<keyof TableData, string>> = {};

        if (!data.tableNumber) {
            newErrors.tableNumber = "El número de mesa es obligatorio";
        }

        if (!data.capacity) {
            newErrors.capacity = "La capacidad máxima es requerida";
        } else if (!/^[0-9]+$/.test(data.capacity)) {
            newErrors.capacity = "Debe ser un número";
        }

        if (!data.status) {
            newErrors.status = "El estado es obligatorio";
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
        const petition = id ? TableService.updateTable(id, formData): TableService.createTable(formData)
        petition.then(() => {
            showToast(id ? "Mesa Editada" : "Mesa registrada", id ? "La mesa se ha editado correctamente" : "La mesa se ha registrado éxitosamente.",
                4000, "success");
            setLoading(false);
            if (!initialData) {
                setFormData({
                    tableNumber: "",
                    capacity: "",
                    status: "DISPONIBLE",
                    isTableVip: false
                });
            }
            onClose();
            onRecharge();
        })
            .catch((error) => {
                showToast("No se registró la mesa", error.response.data.message,
                    4000, "warning");
                setLoading(false);
            })
    };

    const handleInputChange = (field: keyof TableData, value: string | boolean) => {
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
                    {initialData ? "Editar Mesa" : "Nueva Mesa"}
                </h2>
            </div>

            <div className="space-y-6">
                <div className="space-y-2">
                    <Label htmlFor="numero">Número único</Label>
                    <Input
                        id="numero"
                        type="number"
                        placeholder="Ej: 1, 2, 3..."
                        value={formData.tableNumber}
                        onChange={(e) => handleInputChange("tableNumber", e.target.value)}
                        className="border border-slate-200 dark:border-slate-700 focus:border-[#008893]"
                    />
                    {errors.tableNumber && (
                        <small className="text-red-500">{errors.tableNumber}</small>
                    )}
                </div>

                {/* Capacidad (Select) */}
                <div className="space-y-2">
                    <Label>Capacidad (personas)</Label>
                    <Select
                        value={formData.capacity?.toString()}
                        onValueChange={(value) => handleInputChange("capacity", value)}
                    >
                        <SelectTrigger className="border border-slate-200 dark:border-slate-700">
                            <SelectValue placeholder="Selecciona capacidad"/>
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="2">2 personas</SelectItem>
                            <SelectItem value="4">4 personas</SelectItem>
                            <SelectItem value="6">6 personas</SelectItem>
                            <SelectItem value="8">8 personas</SelectItem>
                            <SelectItem value="10">10 personas</SelectItem>
                            <SelectItem value="12">12 personas</SelectItem>
                        </SelectContent>
                    </Select>
                    {errors.capacity && (
                        <small className="text-red-500">{errors.capacity}</small>
                    )}
                </div>

                <div className="space-y-3">
                    <Label>Estado</Label>
                    <RadioGroup
                        value={formData.status}
                        onValueChange={(value) => handleInputChange("status", value as TableData["status"])}
                    >
                        {/* Disponible */}
                        <div
                            className="flex items-center space-x-2 p-3 rounded-lg border hover:bg-slate-50 cursor-pointer">
                            <RadioGroupItem value="DISPONIBLE" id="disponible"/>
                            <Label htmlFor="disponible" className="flex-1 cursor-pointer">
                <span className="inline-flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-green-500"></span>
                  Disponible
                </span>
                            </Label>
                        </div>

                        {/* Reservada */}
                        <div
                            className="flex items-center space-x-2 p-3 rounded-lg border hover:bg-slate-50 cursor-pointer">
                            <RadioGroupItem value="RESERVADO" id="reservada"/>
                            <Label htmlFor="reservada" className="flex-1 cursor-pointer">
                <span className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-blue-500"></span>
                  Reservada
                </span>
                            </Label>
                        </div>

                        {/* Fuera de servicio */}
                        <div
                            className="flex items-center space-x-2 p-3 rounded-lg border hover:bg-slate-50 cursor-pointer">
                            <RadioGroupItem value="FUERA_DE_SERVICIO" id="fuera_de_servicio"/>
                            <Label htmlFor="fuera_de_servicio" className="flex-1 cursor-pointer">
                <span className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-red-500"></span>
                  Fuera de servicio
                </span>
                            </Label>
                        </div>
                    </RadioGroup>
                </div>

                <div
                    className="flex items-center space-x-3 p-4 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/30 hover:bg-slate-100 dark:hover:bg-slate-800/50 transition-colors">
                    <input
                        type="checkbox"
                        id="vip"
                        checked={formData.isTableVip}
                        onChange={(e) => handleInputChange("isTableVip", e.target.checked)}
                        className="w-5 h-5 rounded border-slate-300 text-[#008893] focus:ring-[#008893]/20 cursor-pointer accent-[#008893]"
                    />
                    <Label
                        htmlFor="vip"
                        className="flex-1 cursor-pointer font-semibold text-slate-700 dark:text-slate-200 flex items-center gap-2"
                    >
                        <span className="text-lg">👑</span>
                        Mesa VIP
                    </Label>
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