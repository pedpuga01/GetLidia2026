import { create } from 'zustand';
import { supabase } from '@/lib/supabase/client';
import { Academy, AcademyUser } from '@/types/academy';
import { handleError } from '@/lib/errors/errorHandler';

interface AcademyStore {
  currentAcademy: Academy | null;
  academies: Academy[];
  users: AcademyUser[];
  isLoading: boolean;
  error: string | null;
  
  // Acciones
  fetchAcademies: () => Promise<void>;
  fetchCurrentAcademy: (id: string) => Promise<void>;
  createAcademy: (academy: Omit<Academy, 'id' | 'createdAt' | 'updatedAt'>) => Promise<void>;
  updateAcademy: (id: string, academy: Partial<Academy>) => Promise<void>;
  deleteAcademy: (id: string) => Promise<void>;
  
  // Usuarios de academia
  fetchAcademyUsers: (academyId: string) => Promise<void>;
  addAcademyUser: (user: Omit<AcademyUser, 'id' | 'createdAt' | 'updatedAt'>) => Promise<void>;
  updateAcademyUser: (id: string, user: Partial<AcademyUser>) => Promise<void>;
  removeAcademyUser: (id: string) => Promise<void>;
}

export const useAcademyStore = create<AcademyStore>((set, get) => ({
  currentAcademy: null,
  academies: [],
  users: [],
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
      handleError(error);
      set({ error: 'Error al cargar academias' });
    } finally {
      set({ isLoading: false });
    }
  },

  fetchCurrentAcademy: async (id) => {
    set({ isLoading: true, error: null });
    try {
      const { data, error } = await supabase
        .from('academies')
        .select('*')
        .eq('id', id)
        .single();

      if (error) throw error;
      set({ currentAcademy: data });
    } catch (error) {
      handleError(error);
      set({ error: 'Error al cargar academia' });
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
      handleError(error);
      set({ error: 'Error al crear academia' });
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
        academies: state.academies.map(a => a.id === id ? data : a),
        currentAcademy: state.currentAcademy?.id === id ? data : state.currentAcademy
      }));
    } catch (error) {
      handleError(error);
      set({ error: 'Error al actualizar academia' });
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
        academies: state.academies.filter(a => a.id !== id),
        currentAcademy: state.currentAcademy?.id === id ? null : state.currentAcademy
      }));
    } catch (error) {
      handleError(error);
      set({ error: 'Error al eliminar academia' });
    } finally {
      set({ isLoading: false });
    }
  },

  fetchAcademyUsers: async (academyId) => {
    set({ isLoading: true, error: null });
    try {
      const { data, error } = await supabase
        .from('academy_users')
        .select('*')
        .eq('academy_id', academyId);

      if (error) throw error;
      set({ users: data });
    } catch (error) {
      handleError(error);
      set({ error: 'Error al cargar usuarios' });
    } finally {
      set({ isLoading: false });
    }
  },

  addAcademyUser: async (user) => {
    set({ isLoading: true, error: null });
    try {
      const { data, error } = await supabase
        .from('academy_users')
        .insert(user)
        .select()
        .single();

      if (error) throw error;
      set(state => ({
        users: [...state.users, data]
      }));
    } catch (error) {
      handleError(error);
      set({ error: 'Error al agregar usuario' });
    } finally {
      set({ isLoading: false });
    }
  },

  updateAcademyUser: async (id, user) => {
    set({ isLoading: true, error: null });
    try {
      const { data, error } = await supabase
        .from('academy_users')
        .update(user)
        .eq('id', id)
        .select()
        .single();

      if (error) throw error;
      set(state => ({
        users: state.users.map(u => u.id === id ? data : u)
      }));
    } catch (error) {
      handleError(error);
      set({ error: 'Error al actualizar usuario' });
    } finally {
      set({ isLoading: false });
    }
  },

  removeAcademyUser: async (id) => {
    set({ isLoading: true, error: null });
    try {
      const { error } = await supabase
        .from('academy_users')
        .delete()
        .eq('id', id);

      if (error) throw error;
      set(state => ({
        users: state.users.filter(u => u.id !== id)
      }));
    } catch (error) {
      handleError(error);
      set({ error: 'Error al eliminar usuario' });
    } finally {
      set({ isLoading: false });
    }
  }
}));