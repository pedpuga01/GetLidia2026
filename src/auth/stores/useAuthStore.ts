import { create } from 'zustand';
import { persist } from 'zustand/middleware';

type User = {
  email: string;
  role: 'superadmin' | 'admin';
};

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
  signIn: (email: string, password: string) => Promise<User>;
  signOut: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,
      isLoading: false,
      error: null,

      signIn: async (email: string, password: string) => {
        set({ isLoading: true, error: null });
        try {
          let user: User;
          
          // Validación temporal para demo
          if (email === 'ucansing@getlidia.com' && password === 'admin123#') {
            user = {
              email: 'ucansing@getlidia.com',
              role: 'admin'
            };
          } else if (email === 'pedro@papugamedia.com' && password === 'superadmin123#') {
            user = {
              email: 'pedro@papugamedia.com',
              role: 'superadmin'
            };
          } else {
            throw new Error('Credenciales inválidas');
          }

          set({ 
            isAuthenticated: true,
            user
          });

          return user;
        } catch (error) {
          set({ error: (error as Error).message });
          throw error;
        } finally {
          set({ isLoading: false });
        }
      },

      signOut: () => {
        set({ 
          user: null, 
          isAuthenticated: false, 
          error: null 
        });
      },
    }),
    {
      name: 'auth-storage',
      partialize: (state) => ({ 
        isAuthenticated: state.isAuthenticated,
        user: state.user
      }),
    }
  )
);