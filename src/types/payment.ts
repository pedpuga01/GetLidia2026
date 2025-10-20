export type PaymentStatus = 'pending' | 'paid' | 'overdue' | 'cancelled';
export type PaymentMethod = 'cash' | 'transfer' | 'webpay' | 'mercadopago';

export type Payment = {
  id: string;
  studentId: string;
  courseId: string;
  amount: number;
  status: PaymentStatus;
  dueDate: string;
  paidDate?: string;
  paymentMethod?: PaymentMethod;
  notes?: string;
  createdAt: string;
  updatedAt: string;
};

export type PaymentStats = {
  totalPaid: number;
  totalPending: number;
  totalOverdue: number;
  paymentRate: number;
};