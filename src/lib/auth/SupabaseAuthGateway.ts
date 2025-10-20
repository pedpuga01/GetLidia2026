import { supabase } from '@/lib/supabase/client';
import { AuthGateway, User, AuthError } from '@/types/auth';

export class SupabaseAuthGateway implements AuthGateway {
  async signIn(email: string, password: string): Promise<User> {
    try {
      const { data: { user }, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) throw error;
      if (!user) throw new Error('No user data');

      const { data: profile } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', user.id)
        .single();

      if (!profile) throw new Error('No profile found');

      return {
        id: user.id,
        email: user.email!,
        role: profile.role,
        academyId: profile.academy_id,
      };
    } catch (error) {
      throw new AuthError((error as Error).message);
    }
  }

  async signOut(): Promise<void> {
    const { error } = await supabase.auth.signOut();
    if (error) throw error;
  }

  async getCurrentUser(): Promise<User | null> {
    try {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) return null;

      const { data: profile } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', session.user.id)
        .single();

      if (!profile) return null;

      return {
        id: session.user.id,
        email: session.user.email!,
        role: profile.role,
        academyId: profile.academy_id,
      };
    } catch (error) {
      console.error('Error getting current user:', error);
      return null;
    }
  }
}