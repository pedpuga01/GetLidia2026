import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { User, AuthError } from '@/types/auth';
import { SupabaseAuthGateway } from '@/lib/auth/SupabaseAuthGateway';

const authGateway = new SupabaseAuthGateway();

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: AuthError | null;
  signIn: (email: string, password: string) => Promise<User>;
  signOut: () => Promise<void>;
  checkAuth: () => Promise<void>;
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
          const user = await authGateway.signIn(email, password);
          set({ 
            isAuthenticated: true,
            user,
          });
          return user;
        } catch (error) {
          const authError: AuthError = {
            message: (error as Error).message,
            code: (error as any).code,
          };
          set({ error: authError });
          throw error;
        } finally {
          set({ isLoading: false });
        }
      },

      signOut: async () => {
        try {
          await authGateway.signOut();
          set({ 
            user: null, 
            isAuthenticated: false,
            error: null 
          });
        } catch (error) {
          console.error('Error signing out:', error);
        }
      },

      checkAuth: async () => {
        try {
          const user = await authGateway.getCurrentUser();
          set({
            user,
            isAuthenticated: !!user,
          });
        } catch (error) {
          console.error('Error checking auth:', error);
          set({ user: null, isAuthenticated: false });
        }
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