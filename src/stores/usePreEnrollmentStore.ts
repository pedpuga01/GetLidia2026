import { create } from 'zustand';
import { supabase } from '@/lib/supabase/client';
import { PreEnrollment } from '@/types/enrollment';

interface PreEnrollmentStore {
  preEnrollments: PreEnrollment[];
  isLoading: boolean;
  error: string | null;
  fetchPreEnrollments: () => Promise<void>;
  updatePreEnrollmentStatus: (id: string, status: PreEnrollment['status'], notes?: string) => Promise<void>;
  deletePreEnrollment: (id: string) => Promise<void>;
}

export const usePreEnrollmentStore = create<PreEnrollmentStore>((set) => ({
  preEnrollments: [],
  isLoading: false,
  error: null,

  fetchPreEnrollments: async () => {
    set({ isLoading: true, error: null });
    try {
      const { data, error } = await supabase
        .from('pre_enrollments')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      set({ preEnrollments: data });
    } catch (error) {
      set({ error: (error as Error).message });
    } finally {
      set({ isLoading: false });
    }
  },

  updatePreEnrollmentStatus: async (id, status, notes) => {
    set({ isLoading: true, error: null });
    try {
      const { error } = await supabase
        .from('pre_enrollments')
        .update({ status, notes, updated_at: new Date().toISOString() })
        .eq('id', id);

      if (error) throw error;

      set(state => ({
        preEnrollments: state.preEnrollments.map(pe =>
          pe.id === id ? { ...pe, status, notes, updatedAt: new Date().toISOString() } : pe
        )
      }));
    } catch (error) {
      set({ error: (error as Error).message });
    } finally {
      set({ isLoading: false });
    }
  },

  deletePreEnrollment: async (id) => {
    set({ isLoading: true, error: null });
    try {
      const { error } = await supabase
        .from('pre_enrollments')
        .delete()
        .eq('id', id);

      if (error) throw error;

      set(state => ({
        preEnrollments: state.preEnrollments.filter(pe => pe.id !== id)
      }));
    } catch (error) {
      set({ error: (error as Error).message });
    } finally {
      set({ isLoading: false });
    }
  },
}));