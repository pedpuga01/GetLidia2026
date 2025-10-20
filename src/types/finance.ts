export type ExpenseCategory = 
  | 'salaries'
  | 'rent'
  | 'utilities'
  | 'supplies'
  | 'marketing'
  | 'other';

export type RecurringExpense = {
  id: string;
  category: ExpenseCategory;
  description: string;
  amount: number;
  recurrence: 'monthly' | 'bimonthly' | 'quarterly' | 'biannual' | 'annual';
  nextDueDate: string;
  lastPaidDate?: string;
  notes?: string;
  createdAt: string;
  updatedAt: string;
};

export type OneTimeExpense = {
  id: string;
  category: ExpenseCategory;
  description: string;
  amount: number;
  paidDate: string;
  notes?: string;
  createdAt: string;
  updatedAt: string;
};

export type OtherIncomeCategory = 
  | 'Arriendo de Salas'
  | 'Venta de Materiales'
  | 'Eventos'
  | 'Certificaciones'
  | 'Donaciones'
  | 'Otros';

export type OtherIncome = {
  id: string;
  description: string;
  category: OtherIncomeCategory;
  amount: number;
  date: string;
  status: 'pending' | 'received' | 'cancelled';
  notes?: string;
  createdAt: string;
  updatedAt: string;
};