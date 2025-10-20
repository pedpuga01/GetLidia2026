import { create } from 'zustand';
import { supabase } from '@/lib/supabase/client';
import { Academy } from '@/types/academy';

interface AcademyStore {
  academies: Academy[];
  isLoading: boolean;
  error: string | null;
  fetchAcademies: () => Promise<void>;
  createAcademy: (academy: Omit<Academy, 'id' | 'createdAt' | 'updatedAt'>) => Promise<void>;
  updateAcademy: (id: string, academy: Partial<Academy>) => Promise<void>;
  deleteAcademy: (id: string) => Promise<void>;
}

export const useAcademyStore = create<AcademyStore>((set) => ({
  academies: [],
  isLoading: false,
  error: null,

  fetchAcademies: async () => {
    set({ isLoading: true, error: null });
    try {
      const { data, error } = await supabase
        .from('academies')
        .select('*')
        .order('name');

      if (error) throw error;
      set({ academies: data });
    } catch (error) {
      set({ error: (error as Error).message });
    } finally {
      set({ isLoading: false });
    }
  },

  createAcademy: async (academy) => {
    set({ isLoading: true, error: null });
    try {
      const { data, error } = await supabase
        .from('academies')
        .insert(academy)
        .select()
        .single();

      if (error) throw error;
      set(state => ({
        academies: [...state.academies, data]
      }));
    } catch (error) {
      set({ error: (error as Error).message });
    } finally {
      set({ isLoading: false });
    }
  },

  updateAcademy: async (id, academy) => {
    set({ isLoading: true, error: null });
    try {
      const { data, error } = await supabase
        .from('academies')
        .update(academy)
        .eq('id', id)
        .select()
        .single();

      if (error) throw error;
      set(state => ({
        academies: state.academies.map(a => a.id === id ? data : a)
      }));
    } catch (error) {
      set({ error: (error as Error).message });
    } finally {
      set({ isLoading: false });
    }
  },

  deleteAcademy: async (id) => {
    set({ isLoading: true, error: null });
    try {
      const { error } = await supabase
        .from('academies')
        .delete()
        .eq('id', id);

      if (error) throw error;
      set(state => ({
        academies: state.academies.filter(a => a.id !== id)
      }));
    } catch (error) {
      set({ error: (error as Error).message });
    } finally {
      set({ isLoading: false });
    }
  },
}));