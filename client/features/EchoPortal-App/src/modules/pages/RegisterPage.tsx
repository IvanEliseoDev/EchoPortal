import { CustomHeader } from "@/components/custom/CustomHeader";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import type { FormData } from "@/types/formData.interface";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { useEffect, useState } from "react";
import { ScheduleSection } from "../components/ScheduleSection";

const initialFormData: FormData = {
  nombres: '',
  apellidos: '',
  estadoCivil: '',
  fechaNacimiento: '',
  nacionalidad: '',
  documentoIdentificacion: '',
  telefonoPersonal: '',
  afpAfiliado: '',
  nup: '',
  isss: '',
  direccionCasa: '',
  emergenciaContacto: '',
  telefonoEmergencia: '',
  state: false,

  area: '',
  fechaIngreso: '',
  mesIngreso: '',
  salario: '0.00',
  funciones: [],
  otrasFunciones: '',

  bachillerato: false,
  bachilleratoTipo: '',
  bachilleratoInstitucion: '',
  universidad: false,
  universidadCarrera: '',
  universidadNombre: '',
  posgrado: false,

  tipoJornada: 'completo',
  diasPersonalizados: {
    lunes: { activo: true, horas: [] },
    martes: { activo: true, horas: [] },
    miercoles: { activo: true, horas: [] },
    jueves: { activo: true, horas: [] },
    viernes: { activo: true, horas: [] },
  },


  duiImages: [],
};

const availableFunctions = [
  'DESARROLLO',
  'DISEÑO',
  'MARKETING',
  'VENTAS',
  'RECURSOS HUMANOS',
  'ADMINISTRACIÓN',
];

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4 },
  },
};

export const RegisterPage = () => {

  const [formData, setFormData] = useState<FormData>(initialFormData);
  const [currentSection, setCurrentSection] = useState(0);
  const [imagePreviews, setImagePreviews] = useState<string[]>([]);
  const [functionInput, setFunctionInput] = useState('');
  const [allFieldsValid, setAllFieldsValid] = useState(false);

  // Validate form
  const validateForm = () => {
    const hasPersonalData =
      formData.nombres &&
      formData.apellidos &&
      formData.estadoCivil &&
      formData.fechaNacimiento;
    const hasJobData =
      formData.area && formData.salario && formData.funciones.length > 0;
    const hasImages = formData.duiImages.length > 0;

    let hasAcademicData = true ;
    if (formData.bachillerato){
      // Forzamos que el resultado de la comparación sea booleano
      hasAcademicData = hasAcademicData && !!formData.bachilleratoTipo && !!formData.bachilleratoInstitucion;
    }
    if (formData.universidad) {
      hasAcademicData = hasAcademicData && !!formData.universidadCarrera && !!formData.universidadNombre;
    }
 

    const isValid = !!(
      hasPersonalData &&
      hasJobData &&
      hasImages &&
      hasAcademicData 
    );

    setAllFieldsValid(isValid);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    files.forEach((file) => {
      const reader = new FileReader();
      reader.onload = (event) => {
        setImagePreviews((prev) => [...prev, event.target?.result as string]);
        setFormData((prev) => ({
          ...prev,
          duiImages: [...prev.duiImages, file],
        }));
      };
      reader.readAsDataURL(file);
    });
  };

  const removeImage = (index: number) => {
    setImagePreviews((prev) => prev.filter((_, i) => i !== index));
    setFormData((prev) => ({
      ...prev,
      duiImages: prev.duiImages.filter((_, i) => i !== index),
    }));
  };

  const addFunction = (func: string) => {
    if (!formData.funciones.includes(func)) {
      setFormData((prev) => ({
        ...prev,
        funciones: [...prev.funciones, func],
      }));
    }
  };

  const removeFunction = (func: string) => {
    setFormData((prev) => ({
      ...prev,
      funciones: prev.funciones.filter((f) => f !== func),
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (allFieldsValid) {
      console.log('Form submitted:', formData);
      alert('Formulario enviado exitosamente!');
    }
  };

  // Validate whenever form data changes
  useEffect(() => {
    validateForm();
  }, [formData]);

  return (
    
    <div className="min-h-screen w-full bg-gradient-to-br from-blue-50 via-white to-blue-50">
      {/* Header */}
      <CustomHeader />

      {/* Main form */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Section 1: Personal Data */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <Card className="p-6 md:p-8 border-2 border-gray-200 rounded-2xl">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                DATOS PERSONALES
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <motion.div variants={fadeInUp}>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Nombres:
                  </label>
                  <Input
                    placeholder="Tu nombre completo"
                    value={formData.nombres}
                    onChange={(e) =>
                      setFormData({ ...formData, nombres: e.target.value })
                    }
                    required
                    className="border-2 border-gray-300 rounded-lg focus:border-[#00AEEF] focus:ring-2 focus:ring-[#00AEEF] focus:ring-opacity-20"
                  />
                </motion.div>

                <motion.div variants={fadeInUp}>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Apellidos:
                  </label>
                  <Input
                    placeholder="Tus apellidos"
                    value={formData.apellidos}
                    onChange={(e) =>
                      setFormData({ ...formData, apellidos: e.target.value })
                    }
                    required
                    className="border-2 border-gray-300 rounded-lg focus:border-[#00AEEF] focus:ring-2 focus:ring-[#00AEEF] focus:ring-opacity-20"
                  />
                </motion.div>

                <motion.div variants={fadeInUp}>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Estado civil:
                  </label>
                  <select
                    value={formData.estadoCivil}
                    onChange={(e) =>
                      setFormData({ ...formData, estadoCivil: e.target.value })
                    }
                    required
                    className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-[#00AEEF] focus:ring-2 focus:ring-[#00AEEF] focus:ring-opacity-20 bg-white"
                  >
                    <option value="">Selecciona tu estado civil</option>
                    <option value="soltero">Soltero/a</option>
                    <option value="casado">Casado/a</option>
                    <option value="divorciado">Divorciado/a</option>
                    <option value="viudo">Viudo/a</option>
                  </select>
                </motion.div>

                <motion.div variants={fadeInUp}>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Fecha de nacimiento:
                  </label>
                  <Input
                    type="date"
                    value={formData.fechaNacimiento}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        fechaNacimiento: e.target.value,
                      })
                    }
                    required
                    className="border-2 border-gray-300 rounded-lg focus:border-[#00AEEF] focus:ring-2 focus:ring-[#00AEEF] focus:ring-opacity-20"
                  />
                </motion.div>

                <motion.div variants={fadeInUp}>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Nacionalidad:
                  </label>
                  <Input
                    placeholder="Tu nacionalidad"
                    value={formData.nacionalidad}
                    onChange={(e) =>
                      setFormData({ ...formData, nacionalidad: e.target.value })
                    }
                    required
                    className="border-2 border-gray-300 rounded-lg focus:border-[#00AEEF] focus:ring-2 focus:ring-[#00AEEF] focus:ring-opacity-20"
                  />
                </motion.div>

                <motion.div variants={fadeInUp}>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Documento de Identificación:
                  </label>
                  <Input
                    placeholder="Tu número de DUI o pasaporte"
                    value={formData.documentoIdentificacion}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        documentoIdentificacion: e.target.value,
                      })
                    }
                    className="border-2 border-gray-300 rounded-lg focus:border-[#00AEEF] focus:ring-2 focus:ring-[#00AEEF] focus:ring-opacity-20"
                  />
                </motion.div>

                <motion.div variants={fadeInUp}>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Teléfono Personal:
                  </label>
                  <Input
                    placeholder="Tu número de teléfono"
                    value={formData.telefonoPersonal}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        telefonoPersonal: e.target.value,
                      })
                    }
                    className="border-2 border-gray-300 rounded-lg focus:border-[#00AEEF] focus:ring-2 focus:ring-[#00AEEF] focus:ring-opacity-20"
                  />
                </motion.div>

                <motion.div variants={fadeInUp}>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    AFP Afiliado:
                  </label>
                  <Input
                    placeholder="Tu AFP"
                    value={formData.afpAfiliado}
                    onChange={(e) =>
                      setFormData({ ...formData, afpAfiliado: e.target.value })
                    }
                    className="border-2 border-gray-300 rounded-lg focus:border-[#00AEEF] focus:ring-2 focus:ring-[#00AEEF] focus:ring-opacity-20"
                  />
                </motion.div>

                <motion.div variants={fadeInUp}>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    NUP:
                  </label>
                  <Input
                    placeholder="Tu número NUP"
                    value={formData.nup}
                    onChange={(e) =>
                      setFormData({ ...formData, nup: e.target.value })
                    }
                    className="border-2 border-gray-300 rounded-lg focus:border-[#00AEEF] focus:ring-2 focus:ring-[#00AEEF] focus:ring-opacity-20"
                  />
                </motion.div>

                <motion.div variants={fadeInUp}>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    ISSS:
                  </label>
                  <Input
                    placeholder="Tu número ISSS"
                    value={formData.isss}
                    onChange={(e) =>
                      setFormData({ ...formData, isss: e.target.value })
                    }
                    className="border-2 border-gray-300 rounded-lg focus:border-[#00AEEF] focus:ring-2 focus:ring-[#00AEEF] focus:ring-opacity-20"
                  />
                </motion.div>

                <motion.div variants={fadeInUp} className="md:col-span-2">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Dirección de casa:
                  </label>
                  <Input
                    placeholder="Tu dirección completa"
                    value={formData.direccionCasa}
                    onChange={(e) =>
                      setFormData({ ...formData, direccionCasa: e.target.value })
                    }
                    className="border-2 border-gray-300 rounded-lg focus:border-[#00AEEF] focus:ring-2 focus:ring-[#00AEEF] focus:ring-opacity-20"
                  />
                </motion.div>

                <motion.div variants={fadeInUp}>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    En caso de emergencia llamar a:
                  </label>
                  <Input
                    placeholder="Nombre del contacto"
                    value={formData.emergenciaContacto}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        emergenciaContacto: e.target.value,
                      })
                    }
                    className="border-2 border-gray-300 rounded-lg focus:border-[#00AEEF] focus:ring-2 focus:ring-[#00AEEF] focus:ring-opacity-20"
                  />
                </motion.div>

                <motion.div variants={fadeInUp}>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Teléfono Emergencia:
                  </label>
                  <Input
                    placeholder="Número de teléfono"
                    value={formData.telefonoEmergencia}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        telefonoEmergencia: e.target.value,
                      })
                    }
                    className="border-2 border-gray-300 rounded-lg focus:border-[#00AEEF] focus:ring-2 focus:ring-[#00AEEF] focus:ring-opacity-20"
                  />
                </motion.div>
              </div>
            </Card>
          </motion.div>

          {/* Section 2: Image Upload */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Card className="p-6 md:p-8 border-2 border-gray-200 rounded-2xl">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                IMÁGENES DEL DUI
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Upload area */}
                <motion.div
                  variants={fadeInUp}
                  className="md:col-span-1 md:row-span-2"
                >
                  <label className="flex flex-col items-center justify-center w-full h-48 border-4 border-dashed border-[#00AEEF] rounded-lg bg-blue-50 hover:bg-blue-100 cursor-pointer transition-colors">
                    <div className="flex flex-col items-center justify-center pt-5 pb-6">
                      <svg
                        className="w-12 h-12 text-[#00AEEF] mb-2"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M12 4v16m8-8H4"
                        />
                      </svg>
                      <p className="mb-2 text-sm text-gray-600">
                        <span className="font-semibold">Arrasta la imagen</span>
                      </p>
                      <p className="text-xs text-gray-500">o haz click para buscar</p>
                    </div>
                    <input
                      type="file"
                      multiple
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="hidden"
                    />
                  </label>
                </motion.div>

                {/* Image previews */}
                <motion.div variants={fadeInUp} className="space-y-4">
                  <p className="text-sm font-semibold text-gray-700">
                    IMÁGENES ACTUALES
                  </p>
                  <div className="space-y-3">
                    <AnimatePresence>
                      {imagePreviews.map((preview, index) => (
                        <motion.div
                          key={index}
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.8 }}
                          className="relative group"
                        >
                          <img
                            src={preview || "/placeholder.svg"}
                            alt={`DUI preview ${index + 1}`}
                            className="w-full h-32 object-cover rounded-lg border-2 border-gray-300"
                          />
                          <motion.button
                            type="button"
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => removeImage(index)}
                            className="absolute top-2 right-2 bg-red-500 hover:bg-red-600 text-white rounded-full p-1 shadow-lg transition-all"
                          >
                            <X size={18} />
                          </motion.button>
                        </motion.div>
                      ))}
                    </AnimatePresence>
                  </div>
                </motion.div>
              </div>
            </Card>
          </motion.div>

          {/* Section 3: Job Details */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <Card className="p-6 md:p-8 border-2 border-gray-200 rounded-2xl">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                DATOS DEL PUESTO QUE DESEMPEÑA
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <motion.div variants={fadeInUp}>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Área a la que pertenece:
                  </label>
                  <Input
                    placeholder="Área de trabajo"
                    value={formData.area}
                    onChange={(e) =>
                      setFormData({ ...formData, area: e.target.value })
                    }
                    required
                    className="border-2 border-gray-300 rounded-lg focus:border-[#00AEEF] focus:ring-2 focus:ring-[#00AEEF] focus:ring-opacity-20"
                  />
                </motion.div>

                <motion.div variants={fadeInUp}>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Fecha de ingreso a la empresa:
                  </label>
                  <Input
                    type="date"
                    value={formData.fechaIngreso}
                    onChange={(e) =>
                      setFormData({ ...formData, fechaIngreso: e.target.value })
                    }
                    className="border-2 border-gray-300 rounded-lg focus:border-[#00AEEF] focus:ring-2 focus:ring-[#00AEEF] focus:ring-opacity-20"
                  />
                </motion.div>

                <motion.div variants={fadeInUp}>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Mes de ingreso de Planilla Fija:
                  </label>
                  <Input
                    placeholder="Mes de ingreso"
                    value={formData.mesIngreso}
                    onChange={(e) =>
                      setFormData({ ...formData, mesIngreso: e.target.value })
                    }
                    className="border-2 border-gray-300 rounded-lg focus:border-[#00AEEF] focus:ring-2 focus:ring-[#00AEEF] focus:ring-opacity-20"
                  />
                </motion.div>

                <motion.div variants={fadeInUp}>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Salario actual:
                  </label>
                  <div className="relative">
                    <span className="absolute left-3 top-3 text-gray-500 font-semibold">
                      $
                    </span>
                    <Input
                      type="number"
                      step="0.01"
                      value={formData.salario}
                      onChange={(e) =>
                        setFormData({ ...formData, salario: e.target.value })
                      }
                      placeholder="0.00"
                      required
                      className="pl-8 border-2 border-gray-300 rounded-lg focus:border-[#00AEEF] focus:ring-2 focus:ring-[#00AEEF] focus:ring-opacity-20"
                    />
                  </div>
                </motion.div>
              </div>

              {/* Functions section */}
              <motion.div variants={fadeInUp}>
                <label className="block text-sm font-semibold text-gray-700 mb-3">
                  Funciones específicas que desempeña:
                </label>

                {/* Function tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                  <AnimatePresence>
                    {formData.funciones.map((func, index) => (
                      <motion.div
                        key={func}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                        className="inline-flex items-center gap-2 bg-[#00AEEF] text-white px-4 py-2 rounded-full"
                      >
                        <span className="text-sm font-medium">{func}</span>
                        <motion.button
                          type="button"
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => removeFunction(func)}
                          className="ml-1"
                        >
                          <X size={16} />
                        </motion.button>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>

                {/* Function selector buttons */}
                <div className="flex flex-wrap gap-3 mb-4">
                  {availableFunctions.map((func) => (
                    <motion.button
                      key={func}
                      type="button"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => addFunction(func)}
                      disabled={formData.funciones.includes(func)}
                      className={`px-4 py-2 rounded-lg font-medium text-sm transition-all ${
                        formData.funciones.includes(func)
                          ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                          : 'bg-[#001B79] text-white hover:bg-[#001560]'
                      }`}
                    >
                      + {func}
                    </motion.button>
                  ))}
                </div>

                {/* Other functions textarea */}
                <div className="mt-4">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Otras funciones:
                  </label>
                  <textarea
                    value={formData.otrasFunciones}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        otrasFunciones: e.target.value,
                      })
                    }
                    placeholder="Describe otras funciones no listadas..."
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-[#00AEEF] focus:ring-2 focus:ring-[#00AEEF] focus:ring-opacity-20 resize-none"
                    rows={4}
                  />
                </div>
              </motion.div>
            </Card>
          </motion.div>

          {/* Section 4: Academic Background */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <Card className="p-6 md:p-8 border-2 border-gray-200 rounded-2xl">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                DATOS DE FORMACION ACADEMICA
              </h2>

              <div className="space-y-6">
                {/* Bachillerato */}
                <motion.div variants={fadeInUp}>
                  <div className="flex items-center gap-3 mb-4">
                    <Checkbox
                      id="bachillerato"
                      checked={formData.bachillerato}
                      onCheckedChange={(checked) =>
                        setFormData({
                          ...formData,
                          bachillerato: checked as boolean,
                        })
                      }
                      className="w-6 h-6"
                    />
                    <label
                      htmlFor="bachillerato"
                      className="text-lg font-semibold text-gray-800 cursor-pointer"
                    >
                      Bachillerato
                    </label>
                    <span className="text-xs text-gray-500">*requerido</span>
                  </div>

                  <AnimatePresence>
                    {formData.bachillerato && (
                      <motion.div
                        initial={{ opacity: 0, height: 0, y: -10 }}
                        animate={{ opacity: 1, height: 'auto', y: 0 }}
                        exit={{ opacity: 0, height: 0, y: -10 }}
                        transition={{ duration: 0.3 }}
                        className="grid grid-cols-1 md:grid-cols-2 gap-4 ml-8 pl-4 border-l-2 border-[#00AEEF]"
                      >
                        <div>
                          <label className="block text-sm font-semibold text-gray-700 mb-2">
                            Tipo:
                          </label>
                          <Input
                            placeholder="Tipo de Bachillerato"
                            value={formData.bachilleratoTipo}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                bachilleratoTipo: e.target.value,
                              })
                            }
                            className="border-2 border-gray-300 rounded-lg focus:border-[#00AEEF]"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-semibold text-gray-700 mb-2">
                            Nombre de la Institución:
                          </label>
                          <Input
                            placeholder="Institución educativa"
                            value={formData.bachilleratoInstitucion}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                bachilleratoInstitucion: e.target.value,
                              })
                            }
                            className="border-2 border-gray-300 rounded-lg focus:border-[#00AEEF]"
                          />
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>

                {/* Universidad */}
                <motion.div variants={fadeInUp}>
                  <div className="flex items-center gap-3 mb-4">
                    <Checkbox
                      id="universidad"
                      checked={formData.universidad}
                      onCheckedChange={(checked) =>
                        setFormData({
                          ...formData,
                          universidad: checked as boolean,
                        })
                      }
                      className="w-6 h-6"
                    />
                    <label
                      htmlFor="universidad"
                      className="text-lg font-semibold text-gray-800 cursor-pointer"
                    >
                      Universidad
                    </label>
                  </div>

                  <AnimatePresence>
                    {formData.universidad && (
                      <motion.div
                        initial={{ opacity: 0, height: 0, y: -10 }}
                        animate={{ opacity: 1, height: 'auto', y: 0 }}
                        exit={{ opacity: 0, height: 0, y: -10 }}
                        transition={{ duration: 0.3 }}
                        className="grid grid-cols-1 md:grid-cols-2 gap-4 ml-8 pl-4 border-l-2 border-[#00AEEF]"
                      >
                        <div>
                          <label className="block text-sm font-semibold text-gray-700 mb-2">
                            Carrera:
                          </label>
                          <Input
                            placeholder="Tu carrera universitaria"
                            value={formData.universidadCarrera}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                universidadCarrera: e.target.value,
                              })
                            }
                            className="border-2 border-gray-300 rounded-lg focus:border-[#00AEEF]"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-semibold text-gray-700 mb-2">
                            Nombre de la Universidad:
                          </label>
                          <Input
                            placeholder="Universidad"
                            value={formData.universidadNombre}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                universidadNombre: e.target.value,
                              })
                            }
                            className="border-2 border-gray-300 rounded-lg focus:border-[#00AEEF]"
                          />
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>

                {/* Posgrado */}
                <motion.div variants={fadeInUp}>
                  <div className="flex items-center gap-3">
                    <Checkbox
                      id="posgrado"
                      checked={formData.posgrado}
                      onCheckedChange={(checked) =>
                        setFormData({
                          ...formData,
                          posgrado: checked as boolean,
                        })
                      }
                      className="w-6 h-6"
                    />
                    <label
                      htmlFor="posgrado"
                      className="text-lg font-semibold text-gray-800 cursor-pointer"
                    >
                      Posgrado
                    </label>
                  </div>
                </motion.div>
              </div>
            </Card>
          </motion.div>

          {/* Section 5: Schedule */}
          <ScheduleSection formData={formData} setFormData={setFormData}/>

          {/* Submit Button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="flex justify-center pt-4"
          >
            <Button
              type="submit"
              disabled={!allFieldsValid}
              className={`px-8 py-4 font-bold rounded-lg uppercase tracking-wide transition-all ${
                allFieldsValid
                  ? 'bg-[#001B79] text-white hover:bg-[#001560] cursor-pointer'
                  : 'bg-gray-300 text-gray-500 cursor-not-allowed'
              }`}
            >
              ENVIAR DATOS
            </Button>
          </motion.div>
        </form>
      </div>
    </div>
  )
}
