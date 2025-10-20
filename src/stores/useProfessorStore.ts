import { create } from 'zustand';
import { supabase } from '@/lib/supabase/client';
import { ProfessorProfile, ProfessorStats } from '@/types/professor';

interface ProfessorStore {
  profile: ProfessorProfile | null;
  stats: ProfessorStats | null;
  isLoading: boolean;
  error: string | null;
  fetchProfile: () => Promise<void>;
  updateProfile: (data: Partial<ProfessorProfile>) => Promise<void>;
  fetchStats: () => Promise<void>;
}

export const useProfessorStore = create<ProfessorStore>((set) => ({
  profile: null,
  stats: null,
  isLoading: false,
  error: null,

  fetchProfile: async () => {
    set({ isLoading: true, error: null });
    try {
      const { data, error } = await supabase
        .from('professor_profiles')
        .select('*')
        .eq('id', supabase.auth.user()?.id)
        .single();

      if (error) throw error;
      set({ profile: data });
    } catch (error) {
      set({ error: (error as Error).message });
    } finally {
      set({ isLoading: false });
    }
  },

  updateProfile: async (data) => {
    set({ isLoading: true, error: null });
    try {
      const { error } = await supabase
        .from('professor_profiles')
        .update(data)
        .eq('id', supabase.auth.user()?.id);

      if (error) throw error;
      set(state => ({
        profile: state.profile ? { ...state.profile, ...data } : null
      }));
    } catch (error) {
      set({ error: (error as Error).message });
    } finally {
      set({ isLoading: false });
    }
  },

  fetchStats: async () => {
    set({ isLoading: true, error: null });
    try {
      const { data, error } = await supabase
        .rpc('get_professor_stats', {
          professor_id: supabase.auth.user()?.id
        });

      if (error) throw error;
      set({ stats: data });
    } catch (error) {
      set({ error: (error as Error).message });
    } finally {
      set({ isLoading: false });
    }
  },
}));