import { create } from 'zustand';
import { supabase } from '@/lib/supabase/client';
import { Payment, PaymentStatus } from '@/types/payment';
import { handleError } from '@/lib/errors/errorHandler';
import { validatePayment, validatePaymentStatusTransition } from '@/lib/validation/paymentValidation';

interface PaymentStore {
  payments: Payment[];
  isLoading: boolean;
  error: string | null;
  fetchPayments: () => Promise<void>;
  createPayment: (payment: Omit<Payment, 'id' | 'createdAt' | 'updatedAt'>) => Promise<void>;
  updatePayment: (id: string, payment: Partial<Payment>) => Promise<void>;
  deletePayment: (id: string) => Promise<void>;
  markAsPaid: (id: string, method: Payment['paymentMethod']) => Promise<void>;
  markAsOverdue: (id: string) => Promise<void>;
  processPayment: (id: string, paymentData: any) => Promise<void>;
}

export const usePaymentStore = create<PaymentStore>((set, get) => ({
  payments: [],
  isLoading: false,
  error: null,

  fetchPayments: async () => {
    set({ isLoading: true, error: null });
    try {
      const { data, error } = await supabase
        .from('payments')
        .select(`
          *,
          student:students!inner(
            id,
            first_name,
            last_name,
            second_last_name
          ),
          course:courses!inner(
            id,
            name
          )
        `)
        .order('created_at', { ascending: false });

      if (error) throw error;
      set({ payments: data });
    } catch (error) {
      handleError(error);
      set({ error: (error as Error).message });
    } finally {
      set({ isLoading: false });
    }
  },

  createPayment: async (payment) => {
    set({ isLoading: true, error: null });
    try {
      // Validar datos del pago
      const validation = validatePayment(payment);
      if (!validation.isValid) {
        throw new Error(validation.errors.join(', '));
      }

      const { data, error } = await supabase
        .from('payments')
        .insert(payment)
        .select()
        .single();

      if (error) throw error;
      set(state => ({
        payments: [data, ...state.payments]
      }));
    } catch (error) {
      handleError(error);
      set({ error: (error as Error).message });
      throw error;
    } finally {
      set({ isLoading: false });
    }
  },

  updatePayment: async (id, payment) => {
    set({ isLoading: true, error: null });
    try {
      // Validar transición de estado si se está actualizando
      if (payment.status) {
        const currentPayment = get().payments.find(p => p.id === id);
        if (currentPayment) {
          const statusValidation = validatePaymentStatusTransition(
            currentPayment.status,
            payment.status as PaymentStatus
          );
          if (!statusValidation.isValid) {
            throw new Error(statusValidation.message);
          }
        }
      }

      const { data, error } = await supabase
        .from('payments')
        .update({ ...payment, updated_at: new Date().toISOString() })
        .eq('id', id)
        .select()
        .single();

      if (error) throw error;
      set(state => ({
        payments: state.payments.map(p => p.id === id ? data : p)
      }));
    } catch (error) {
      handleError(error);
      set({ error: (error as Error).message });
      throw error;
    } finally {
      set({ isLoading: false });
    }
  },

  deletePayment: async (id) => {
    set({ isLoading: true, error: null });
    try {
      const { error } = await supabase
        .from('payments')
        .delete()
        .eq('id', id);

      if (error) throw error;
      set(state => ({
        payments: state.payments.filter(p => p.id !== id)
      }));
    } catch (error) {
      handleError(error);
      set({ error: (error as Error).message });
      throw error;
    } finally {
      set({ isLoading: false });
    }
  },

  markAsPaid: async (id, method) => {
    const payment = get().payments.find(p => p.id === id);
    if (!payment) return;

    await get().updatePayment(id, {
      status: 'paid',
      paidDate: new Date().toISOString(),
      paymentMethod: method,
      updatedAt: new Date().toISOString()
    });
  },

  markAsOverdue: async (id) => {
    const payment = get().payments.find(p => p.id === id);
    if (!payment) return;

    await get().updatePayment(id, {
      status: 'overdue',
      updatedAt: new Date().toISOString()
    });
  },

  processPayment: async (id, paymentData) => {
    set({ isLoading: true, error: null });
    try {
      const payment = get().payments.find(p => p.id === id);
      if (!payment) throw new Error('Pago no encontrado');

      // Procesar el pago con la pasarela correspondiente
      const { data: result, error: processError } = await supabase
        .rpc('process_payment', {
          payment_id: id,
          payment_data: paymentData
        });

      if (processError) throw processError;

      // Actualizar el estado del pago
      await get().updatePayment(id, {
        status: 'paid',
        paidDate: new Date().toISOString(),
        paymentMethod: paymentData.method,
        updatedAt: new Date().toISOString()
      });

      return result;
    } catch (error) {
      handleError(error);
      set({ error: (error as Error).message });
      throw error;
    } finally {
      set({ isLoading: false });
    }
  }
}));