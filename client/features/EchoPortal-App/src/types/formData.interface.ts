
export const TIME_SLOTS = [
  '8:00-9:00 a.m', '9:00-10:00 a.m', '10:00-11:00 a.m', 
  '11:00-12:00 a.m', '1:00-2:00 p.m', '2:00-3:00 p.m', 
  '3:00-4:00 p.m', '4:00-5:00 p.m'
];

export type DayKey = 'lunes' | 'martes' | 'miercoles' | 'jueves' | 'viernes';

export interface FormData {
  // Personal Data
  nombres: string;
  apellidos: string;
  estadoCivil: string;
  fechaNacimiento: string;
  nacionalidad: string;
  documentoIdentificacion: string;
  telefonoPersonal: string;
  afpAfiliado: string;
  nup: string;
  isss: string;
  direccionCasa: string;
  emergenciaContacto: string;
  telefonoEmergencia: string;
  state?: boolean

  // Job Details
  area: string;
  fechaIngreso: string;
  mesIngreso: string;
  salario: string;
  funciones: string[];
  otrasFunciones: string;

  // Academic Background
  bachillerato: boolean;
  bachilleratoTipo: string;
  bachilleratoInstitucion: string;
  universidad: boolean;
  universidadCarrera: string;
  universidadNombre: string;
  posgrado: boolean;

  // Schedule
  tipoJornada: 'completo' | 'personalizada';
  diasPersonalizados: Record<DayKey, { 
    activo: boolean; 
    horas: string[] // Changed from entrada/salida
  }>;

  // Images
  duiImages: File[];
}

