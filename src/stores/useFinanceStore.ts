import { create } from 'zustand';
import { Payment, RecurringExpense, OneTimeExpense, FinancialProjection, PaymentReminder, OtherIncome } from '@/types/finance';

// Add example income for December
const exampleIncome: OtherIncome = {
  id: crypto.randomUUID(),
  description: 'Sesión de fotografías',
  category: 'Otros',
  amount: 1000000,
  date: '2024-12-15T00:00:00Z',
  status: 'received',
  notes: 'Sesión de fotografías para material promocional',
  createdAt: '2024-12-15T00:00:00Z',
  updatedAt: '2024-12-15T00:00:00Z',
};

type FinanceStore = {
  payments: Payment[];
  recurringExpenses: RecurringExpense[];
  oneTimeExpenses: OneTimeExpense[];
  projections: FinancialProjection[];
  reminders: PaymentReminder[];
  otherIncomes: OtherIncome[];
  
  // Other Income actions
  addOtherIncome: (income: Omit<OtherIncome, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateOtherIncome: (id: string, income: Partial<OtherIncome>) => void;
  deleteOtherIncome: (id: string) => void;
  
  // ... rest of the store actions
};

export const useFinanceStore = create<FinanceStore>((set) => ({
  payments: [],
  recurringExpenses: [],
  oneTimeExpenses: [],
  projections: [],
  reminders: [],
  otherIncomes: [exampleIncome],
  
  addOtherIncome: (income) => 
    set((state) => ({
      otherIncomes: [...state.otherIncomes, {
        ...income,
        id: crypto.randomUUID(),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      }],
    })),

  updateOtherIncome: (id, updatedIncome) =>
    set((state) => ({
      otherIncomes: state.otherIncomes.map((income) =>
        income.id === id 
          ? { ...income, ...updatedIncome, updatedAt: new Date().toISOString() }
          : income
      ),
    })),

  deleteOtherIncome: (id) =>
    set((state) => ({
      otherIncomes: state.otherIncomes.filter((income) => income.id !== id),
    })),
    
  // ... rest of the store implementation
}));