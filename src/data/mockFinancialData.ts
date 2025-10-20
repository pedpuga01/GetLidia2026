import { Payment, RecurringExpense, OneTimeExpense } from '@/types/finance';

// Datos de pagos mensuales por alumno (45 alumnos activos en promedio)
const MONTHLY_TUITION = 75000; // Mensualidad promedio

// Gastos fijos mensuales
const FIXED_EXPENSES = {
  rent: 1200000,      // Arriendo
  salaries: 2500000,  // Sueldos base profesores (5 profesores)
  utilities: 250000,  // Servicios básicos
  internet: 80000,    // Internet y telefonía
  cleaning: 120000,   // Servicio de limpieza
};

// Total gastos fijos mensuales
const TOTAL_FIXED_EXPENSES = Object.values(FIXED_EXPENSES).reduce((a, b) => a + b, 0);

// Datos históricos mensuales (últimos 6 meses)
export const monthlyFinancialData = [
  {
    month: 'Octubre',
    income: 45 * MONTHLY_TUITION, // 45 alumnos
    expenses: {
      fixed: TOTAL_FIXED_EXPENSES,
      variable: 450000,           // Marketing y materiales
      total: TOTAL_FIXED_EXPENSES + 450000,
    },
    profit: (45 * MONTHLY_TUITION) - (TOTAL_FIXED_EXPENSES + 450000),
    studentCount: 45,
    paymentStats: {
      onTime: 35,
      late: 7,
      pending: 3,
    },
  },
  {
    month: 'Noviembre',
    income: 48 * MONTHLY_TUITION, // 48 alumnos
    expenses: {
      fixed: TOTAL_FIXED_EXPENSES,
      variable: 550000,           // Incluye campaña de marketing
      total: TOTAL_FIXED_EXPENSES + 550000,
    },
    profit: (48 * MONTHLY_TUITION) - (TOTAL_FIXED_EXPENSES + 550000),
    studentCount: 48,
    paymentStats: {
      onTime: 38,
      late: 6,
      pending: 4,
    },
  },
  {
    month: 'Diciembre',
    income: 52 * MONTHLY_TUITION, // 52 alumnos
    expenses: {
      fixed: TOTAL_FIXED_EXPENSES,
      variable: 850000,           // Incluye bonos de fin de año
      total: TOTAL_FIXED_EXPENSES + 850000,
    },
    profit: (52 * MONTHLY_TUITION) - (TOTAL_FIXED_EXPENSES + 850000),
    studentCount: 52,
    paymentStats: {
      onTime: 42,
      late: 5,
      pending: 5,
    },
  },
  {
    month: 'Enero',
    income: 46 * MONTHLY_TUITION, // 46 alumnos (baja por vacaciones)
    expenses: {
      fixed: TOTAL_FIXED_EXPENSES,
      variable: 400000,
      total: TOTAL_FIXED_EXPENSES + 400000,
    },
    profit: (46 * MONTHLY_TUITION) - (TOTAL_FIXED_EXPENSES + 400000),
    studentCount: 46,
    paymentStats: {
      onTime: 36,
      late: 6,
      pending: 4,
    },
  },
  {
    month: 'Febrero',
    income: 49 * MONTHLY_TUITION, // 49 alumnos
    expenses: {
      fixed: TOTAL_FIXED_EXPENSES,
      variable: 600000,           // Incluye materiales inicio año académico
      total: TOTAL_FIXED_EXPENSES + 600000,
    },
    profit: (49 * MONTHLY_TUITION) - (TOTAL_FIXED_EXPENSES + 600000),
    studentCount: 49,
    paymentStats: {
      onTime: 39,
      late: 5,
      pending: 5,
    },
  },
  {
    month: 'Marzo',
    income: 55 * MONTHLY_TUITION, // 55 alumnos (aumento por inicio año académico)
    expenses: {
      fixed: TOTAL_FIXED_EXPENSES,
      variable: 750000,           // Incluye campaña inicio año académico
      total: TOTAL_FIXED_EXPENSES + 750000,
    },
    profit: (55 * MONTHLY_TUITION) - (TOTAL_FIXED_EXPENSES + 750000),
    studentCount: 55,
    paymentStats: {
      onTime: 45,
      late: 5,
      pending: 5,
    },
  },
];

// Pagos del mes actual (Marzo)
export const mockStudentPayments: Payment[] = Array.from({ length: 55 }).map((_, index) => ({
  id: `payment-${index + 1}`,
  studentId: `student-${index + 1}`,
  courseId: `course-${Math.floor(Math.random() * 5) + 1}`,
  amount: MONTHLY_TUITION,
  status: index < 45 ? 'paid' : index < 50 ? 'pending' : 'overdue',
  dueDate: '2024-03-05',
  paidDate: index < 45 ? '2024-03-03' : undefined,
  paymentMethod: 'transfer',
  createdAt: '2024-03-01T10:00:00Z',
  updatedAt: '2024-03-01T10:00:00Z',
}));

// Gastos fijos del mes
export const mockRecurringExpenses: RecurringExpense[] = Object.entries(FIXED_EXPENSES).map(([category, amount], index) => ({
  id: `expense-${index + 1}`,
  category: category as any,
  description: category.charAt(0).toUpperCase() + category.slice(1),
  amount,
  recurrence: 'monthly',
  nextDueDate: '2024-04-05',
  lastPaidDate: '2024-03-05',
  createdAt: '2024-01-01T10:00:00Z',
  updatedAt: '2024-03-05T10:00:00Z',
}));

// Gastos variables del mes
export const mockOneTimeExpenses: OneTimeExpense[] = [
  {
    id: '1',
    category: 'supplies',
    description: 'Material Didáctico',
    amount: 350000,
    paidDate: '2024-03-15',
    createdAt: '2024-03-15T10:00:00Z',
    updatedAt: '2024-03-15T10:00:00Z',
  },
  {
    id: '2',
    category: 'marketing',
    description: 'Campaña Inicio Año Académico',
    amount: 400000,
    paidDate: '2024-03-01',
    createdAt: '2024-03-01T10:00:00Z',
    updatedAt: '2024-03-01T10:00:00Z',
  },
];