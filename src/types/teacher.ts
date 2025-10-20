export type RateHistory = {
  id: string;
  teacherId: string;
  previousRate: number;
  newRate: number;
  reason: string;
  createdAt: string;
};

export type TeacherAvailability = {
  id: string;
  dayOfWeek: 'Lunes' | 'Martes' | 'Miércoles' | 'Jueves' | 'Viernes' | 'Sábado';
  startTime: string;
  endTime: string;
};

export type Teacher = {
  id: string;
  firstName: string;
  lastName: string;
  documentId: string;
  email: string;
  phone: string;
  specialties: string[];
  hourlyRate: number;
  status: 'active' | 'inactive';
  bankInfo: {
    bank: string;
    accountType: 'corriente' | 'vista' | 'ahorro';
    accountNumber: string;
  };
  address: {
    street: string;
    number: string;
    unit?: string;
    commune: string;
    region: number;
  };
  availability: TeacherAvailability[];
  rateHistory?: RateHistory[];
  createdAt: string;
  updatedAt: string;
};