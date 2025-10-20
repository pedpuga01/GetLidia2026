import { create } from 'zustand';
import { supabase } from '@/lib/supabase/client';
import { PaymentGatewayConfig, PaymentGatewayType } from '@/types/payment-gateway';

interface PaymentGatewayStore {
  configs: PaymentGatewayConfig[];
  isLoading: boolean;
  error: string | null;
  fetchConfigs: () => Promise<void>;
  updateConfig: (id: string, config: Partial<PaymentGatewayConfig>) => Promise<void>;
  toggleGateway: (id: string) => Promise<void>;
  updateCredentials: (
    type: PaymentGatewayType,
    credentials: PaymentGatewayConfig['credentials']
  ) => Promise<void>;
}

export const usePaymentGatewayStore = create<PaymentGatewayStore>((set, get) => ({
  configs: [],
  isLoading: false,
  error: null,

  fetchConfigs: async () => {
    set({ isLoading: true, error: null });
    try {
      const { data, error } = await supabase
        .from('payment_gateway_configs')
        .select('*')
        .order('type');

      if (error) throw error;
      set({ configs: data });
    } catch (error) {
      set({ error: (error as Error).message });
    } finally {
      set({ isLoading: false });
    }
  },

  updateConfig: async (id, config) => {
    set({ isLoading: true, error: null });
    try {
      const { data, error } = await supabase
        .from('payment_gateway_configs')
        .update({ ...config, updatedAt: new Date().toISOString() })
        .eq('id', id)
        .select()
        .single();

      if (error) throw error;
      set(state => ({
        configs: state.configs.map(c => c.id === id ? data : c)
      }));
    } catch (error) {
      set({ error: (error as Error).message });
    } finally {
      set({ isLoading: false });
    }
  },

  toggleGateway: async (id) => {
    const config = get().configs.find(c => c.id === id);
    if (!config) return;

    await get().updateConfig(id, {
      isActive: !config.isActive
    });
  },

  updateCredentials: async (type, credentials) => {
    const config = get().configs.find(c => c.type === type);
    if (!config) return;

    await get().updateConfig(config.id, {
      credentials,
      environment: 'sandbox' // Por defecto siempre empezamos en sandbox
    });
  }
}));