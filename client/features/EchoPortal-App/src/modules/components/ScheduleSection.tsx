import { Card } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { cn } from "@/lib/utils";
import { TIME_SLOTS, type DayKey } from "@/types/formData.interface";
import { AnimatePresence, motion } from "framer-motion";

const DAYS: { key: DayKey; label: string }[] = [
  { key: 'lunes', label: 'LUNES' },
  { key: 'martes', label: 'MARTES' },
  { key: 'miercoles', label: 'MIÉRCOLES' },
  { key: 'jueves', label: 'JUEVES' },
  { key: 'viernes', label: 'VIERNES' },
];

export const ScheduleSection = ({ formData, setFormData }: any) => {

  const isFullTime = formData.tipoJornada === 'completo';

  const handleTypeChange = (value: 'completo' | 'personalizada') => {
    let updatedDias = { ...formData.diasPersonalizados };
    
    if (value === 'completo') {
      // Auto-fill all slots if Full Time is selected
      DAYS.forEach(day => {
        updatedDias[day.key] = { activo: true, horas: [...TIME_SLOTS] };
      });
    }

    setFormData({ ...formData, tipoJornada: value, diasPersonalizados: updatedDias });
  };

  const toggleHour = (day: DayKey, hour: string) => {
    if (isFullTime) return;
    
    const currentHours = formData.diasPersonalizados[day].horas;
    const newHours = currentHours.includes(hour)
      ? currentHours.filter((h: string) => h !== hour)
      : [...currentHours, hour];

    setFormData({
      ...formData,
      diasPersonalizados: {
        ...formData.diasPersonalizados,
        [day]: { ...formData.diasPersonalizados[day], horas: newHours }
      }
    });
  };

  const toggleDay = (day: DayKey, checked: boolean) => {
    if (isFullTime) return;
    setFormData({
      ...formData,
      diasPersonalizados: {
        ...formData.diasPersonalizados,
        [day]: { ...formData.diasPersonalizados[day], activo: checked, horas: checked ? formData.diasPersonalizados[day].horas : [] }
      }
    });
  };
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
      <Card className="p-6 md:p-8 border-2 border-gray-200 rounded-2xl overflow-hidden">
        <h2 className="text-2xl font-bold text-gray-900 mb-6 uppercase tracking-tight">Horarios</h2>

        <div className="mb-8">
          <Label className="block text-sm font-semibold text-gray-700 mb-4">Tipo de Jornada:</Label>
          <RadioGroup 
            value={formData.tipoJornada} 
            onValueChange={handleTypeChange}
            className="flex gap-8"
          >
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="completo" id="completo" />
              <Label htmlFor="completo" className="font-medium cursor-pointer">Tiempo Completo</Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="personalizada" id="personalizada" />
              <Label htmlFor="personalizada" className="font-medium cursor-pointer">Personalizada</Label>
            </div>
          </RadioGroup>
        </div>

        <div className="rounded-md border border-gray-200 overflow-x-auto">
          <Table>
            <TableHeader className="bg-gray-50">
              <TableRow>
                <TableHead className="w-[150px] font-bold text-gray-900">DÍA</TableHead>
                {TIME_SLOTS.map(slot => (
                  <TableHead key={slot} className="text-center text-[10px] md:text-xs font-semibold px-1">
                    {slot}
                  </TableHead>
                ))}
              </TableRow>
            </TableHeader>
            <TableBody>
              {DAYS.map((day) => (
                <TableRow key={day.key} className={cn(!formData.diasPersonalizados[day.key].activo && "bg-gray-50/50")}>
                  <TableCell className="font-bold flex items-center gap-3">
                    <Checkbox 
                      checked={formData.diasPersonalizados[day.key].activo}
                      onCheckedChange={(checked) => toggleDay(day.key, !!checked)}
                      disabled={isFullTime}
                    />
                    <span className={cn("text-xs md:text-sm", !formData.diasPersonalizados[day.key].activo && "text-gray-400")}>
                      {day.label}
                    </span>
                  </TableCell>
                  
                  {TIME_SLOTS.map((slot) => {
                    const isActive = formData.diasPersonalizados[day.key].horas.includes(slot);
                    const isDayDisabled = !formData.diasPersonalizados[day.key].activo;
                    
                    return (
                      <TableCell 
                        key={slot} 
                        onClick={() => !isDayDisabled && toggleHour(day.key, slot)}
                        className={cn(
                          "border-l border-gray-100 text-center p-0 h-12 cursor-pointer transition-colors",
                          isActive ? "bg-blue-50" : "hover:bg-gray-100",
                          isDayDisabled && "cursor-not-allowed bg-gray-100/50",
                          isFullTime && "cursor-default"
                        )}
                      >
                        <AnimatePresence>
                          {isActive && (
                            <motion.span
                              initial={{ scale: 0 }}
                              animate={{ scale: 1 }}
                              exit={{ scale: 0 }}
                              className="font-bold text-blue-700"
                            >
                              X
                            </motion.span>
                          )}
                        </AnimatePresence>
                      </TableCell>
                    );
                  })}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </Card>
    </motion.div>
  )
}
