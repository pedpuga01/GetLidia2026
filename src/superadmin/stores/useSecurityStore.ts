import { create } from 'zustand';
import { supabase } from '@/lib/supabase/client';
import { 
  validatePasswordPolicy, 
  validateAuthPolicy,
  validateSecurityEvent,
  SECURITY_EVENT_TYPES,
  SEVERITY_LEVELS
} from '@/lib/validation/securityValidation';
import type { z } from 'zod';

type SecurityEvent = z.infer<typeof securityEventSchema>;
type PasswordPolicy = z.infer<typeof passwordPolicySchema>;
type AuthPolicy = z.infer<typeof authPolicySchema>;

interface SecurityStore {
  events: SecurityEvent[];
  passwordPolicy: PasswordPolicy | null;
  authPolicy: AuthPolicy | null;
  isLoading: boolean;
  error: string | null;

  // Eventos de seguridad
  fetchEvents: (filters?: Partial<SecurityEvent>) => Promise<void>;
  logEvent: (event: Omit<SecurityEvent, 'id' | 'timestamp'>) => Promise<void>;
  
  // Políticas
  fetchPolicies: () => Promise<void>;
  updatePasswordPolicy: (policy: PasswordPolicy) => Promise<void>;
  updateAuthPolicy: (policy: AuthPolicy) => Promise<void>;
  
  // Análisis
  getLoginAttempts: (userId: string, timeWindow: number) => Promise<number>;
  getFailedLogins: (ip: string, timeWindow: number) => Promise<number>;
  getSuspiciousActivity: () => Promise<SecurityEvent[]>;
}

export const useSecurityStore = create<SecurityStore>((set, get) => ({
  events: [],
  passwordPolicy: null,
  authPolicy: null,
  isLoading: false,
  error: null,

  fetchEvents: async (filters = {}) => {
    set({ isLoading: true, error: null });
    try {
      let query = supabase
        .from('security_events')
        .select('*')
        .order('timestamp', { ascending: false });

      // Aplicar filtros si existen
      Object.entries(filters).forEach(([key, value]) => {
        if (value) {
          query = query.eq(key, value);
        }
      });

      const { data, error } = await query;
      if (error) throw error;
      set({ events: data });
    } catch (error) {
      set({ error: (error as Error).message });
    } finally {
      set({ isLoading: false });
    }
  },

  logEvent: async (event) => {
    set({ isLoading: true, error: null });
    try {
      const validation = validateSecurityEvent(event);
      if (!validation.isValid) {
        throw new Error(validation.errors[0]);
      }

      const { error } = await supabase
        .from('security_events')
        .insert({
          ...event,
          timestamp: new Date().toISOString()
        });

      if (error) throw error;

      // Recargar eventos si es un evento crítico
      if (event.severity === SEVERITY_LEVELS.CRITICAL) {
        await get().fetchEvents();
      }
    } catch (error) {
      set({ error: (error as Error).message });
      throw error;
    } finally {
      set({ isLoading: false });
    }
  },

  fetchPolicies: async () => {
    set({ isLoading: true, error: null });
    try {
      const { data: passwordData, error: passwordError } = await supabase
        .from('security_policies')
        .select('*')
        .eq('type', 'password')
        .single();

      if (passwordError) throw passwordError;

      const { data: authData, error: authError } = await supabase
        .from('security_policies')
        .select('*')
        .eq('type', 'auth')
        .single();

      if (authError) throw authError;

      set({
        passwordPolicy: passwordData.config,
        authPolicy: authData.config
      });
    } catch (error) {
      set({ error: (error as Error).message });
    } finally {
      set({ isLoading: false });
    }
  },

  updatePasswordPolicy: async (policy) => {
    set({ isLoading: true, error: null });
    try {
      const validation = validatePasswordPolicy(policy);
      if (!validation.isValid) {
        throw new Error(validation.errors[0]);
      }

      const { error } = await supabase
        .from('security_policies')
        .upsert({
          type: 'password',
          config: policy,
          updated_at: new Date().toISOString()
        });

      if (error) throw error;
      set({ passwordPolicy: policy });

      // Registrar evento de cambio de política
      await get().logEvent({
        type: SECURITY_EVENT_TYPES.SETTINGS_CHANGE,
        severity: SEVERITY_LEVELS.HIGH,
        details: { policy: 'password', changes: policy },
        ip: await fetch('https://api.ipify.org?format=json').then(r => r.json()).then(data => data.ip),
        userAgent: navigator.userAgent
      });
    } catch (error) {
      set({ error: (error as Error).message });
      throw error;
    } finally {
      set({ isLoading: false });
    }
  },

  updateAuthPolicy: async (policy) => {
    set({ isLoading: true, error: null });
    try {
      const validation = validateAuthPolicy(policy);
      if (!validation.isValid) {
        throw new Error(validation.errors[0]);
      }

      const { error } = await supabase
        .from('security_policies')
        .upsert({
          type: 'auth',
          config: policy,
          updated_at: new Date().toISOString()
        });

      if (error) throw error;
      set({ authPolicy: policy });

      // Registrar evento de cambio de política
      await get().logEvent({
        type: SECURITY_EVENT_TYPES.SETTINGS_CHANGE,
        severity: SEVERITY_LEVELS.HIGH,
        details: { policy: 'auth', changes: policy },
        ip: await fetch('https://api.ipify.org?format=json').then(r => r.json()).then(data => data.ip),
        userAgent: navigator.userAgent
      });
    } catch (error) {
      set({ error: (error as Error).message });
      throw error;
    } finally {
      set({ isLoading: false });
    }
  },

  getLoginAttempts: async (userId: string, timeWindow: number) => {
    try {
      const windowStart = new Date();
      windowStart.setMinutes(windowStart.getMinutes() - timeWindow);

      const { data, error } = await supabase
        .from('security_events')
        .select('*')
        .eq('userId', userId)
        .gte('timestamp', windowStart.toISOString())
        .in('type', [SECURITY_EVENT_TYPES.LOGIN_SUCCESS, SECURITY_EVENT_TYPES.LOGIN_FAILURE]);

      if (error) throw error;
      return data.length;
    } catch (error) {
      console.error('Error getting login attempts:', error);
      return 0;
    }
  },

  getFailedLogins: async (ip: string, timeWindow: number) => {
    try {
      const windowStart = new Date();
      windowStart.setMinutes(windowStart.getMinutes() - timeWindow);

      const { data, error } = await supabase
        .from('security_events')
        .select('*')
        .eq('ip', ip)
        .eq('type', SECURITY_EVENT_TYPES.LOGIN_FAILURE)
        .gte('timestamp', windowStart.toISOString());

      if (error) throw error;
      return data.length;
    } catch (error) {
      console.error('Error getting failed logins:', error);
      return 0;
    }
  },

  getSuspiciousActivity: async () => {
    try {
      const { data, error } = await supabase
        .from('security_events')
        .select('*')
        .in('severity', [SEVERITY_LEVELS.HIGH, SEVERITY_LEVELS.CRITICAL])
        .order('timestamp', { ascending: false })
        .limit(100);

      if (error) throw error;
      return data;
    } catch (error) {
      console.error('Error getting suspicious activity:', error);
      return [];
    }
  }
}));