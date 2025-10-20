import { create } from 'zustand';
import { useAuthStore } from './useAuthStore';
import { useStudentStore } from './useStudentStore';
import { useTeacherStore } from './useTeacherStore';
import { usePaymentStore } from './usePaymentStore';
import { useFinanceStore } from './useFinanceStore';

type RootStore = {
  initialized: boolean;
  initialize: () => Promise<void>;
  reset: () => void;
};

export const useRootStore = create<RootStore>((set) => ({
  initialized: false,

  initialize: async () => {
    try {
      // Inicializar stores en orden de dependencia
      await useAuthStore.getState().checkAuth();
      await useStudentStore.getState().fetchStudents();
      await useTeacherStore.getState().fetchTeachers();
      await usePaymentStore.getState().fetchPayments();
      await useFinanceStore.getState().fetchFinancialData();
      
      set({ initialized: true });
    } catch (error) {
      console.error('Error initializing stores:', error);
      throw error;
    }
  },

  reset: () => {
    // Resetear todos los stores
    useAuthStore.getState().reset();
    useStudentStore.getState().reset();
    useTeacherStore.getState().reset();
    usePaymentStore.getState().reset();
    useFinanceStore.getState().reset();
    set({ initialized: false });
  }
}));