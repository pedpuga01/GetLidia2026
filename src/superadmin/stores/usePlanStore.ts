import { create } from 'zustand';
import { supabase } from '@/lib/supabase/client';
import { planSchema } from '@/lib/validation/planValidation';
import type { z } from 'zod';

type Plan = z.infer<typeof planSchema>;

interface PlanStore {
  plans: Plan[];
  isLoading: boolean;
  error: string | null;
  fetchPlans: () => Promise<void>;
  createPlan: (plan: Omit<Plan, 'id'>) => Promise<void>;
  updatePlan: (id: string, plan: Partial<Plan>) => Promise<void>;
  deletePlan: (id: string) => Promise<void>;
  togglePlanStatus: (id: string) => Promise<void>;
  reorderPlans: (orderedIds: string[]) => Promise<void>;
}

export const usePlanStore = create<PlanStore>((set, get) => ({
  plans: [],
  isLoading: false,
  error: null,

  fetchPlans: async () => {
    set({ isLoading: true, error: null });
    try {
      const { data, error } = await supabase
        .from('pricing_plans')
        .select('*')
        .order('order');

      if (error) throw error;
      set({ plans: data });
    } catch (error) {
      set({ error: (error as Error).message });
    } finally {
      set({ isLoading: false });
    }
  },

  createPlan: async (plan) => {
    set({ isLoading: true, error: null });
    try {
      const validation = planSchema.safeParse(plan);
      if (!validation.success) {
        throw new Error(validation.error.errors[0].message);
      }

      const { data, error } = await supabase
        .from('pricing_plans')
        .insert(plan)
        .select()
        .single();

      if (error) throw error;
      set(state => ({
        plans: [...state.plans, data]
      }));
    } catch (error) {
      set({ error: (error as Error).message });
      throw error;
    } finally {
      set({ isLoading: false });
    }
  },

  updatePlan: async (id, plan) => {
    set({ isLoading: true, error: null });
    try {
      const { data, error } = await supabase
        .from('pricing_plans')
        .update(plan)
        .eq('id', id)
        .select()
        .single();

      if (error) throw error;
      set(state => ({
        plans: state.plans.map(p => p.id === id ? data : p)
      }));
    } catch (error) {
      set({ error: (error as Error).message });
      throw error;
    } finally {
      set({ isLoading: false });
    }
  },

  deletePlan: async (id) => {
    set({ isLoading: true, error: null });
    try {
      const { error } = await supabase
        .from('pricing_plans')
        .delete()
        .eq('id', id);

      if (error) throw error;
      set(state => ({
        plans: state.plans.filter(p => p.id !== id)
      }));
    } catch (error) {
      set({ error: (error as Error).message });
      throw error;
    } finally {
      set({ isLoading: false });
    }
  },

  togglePlanStatus: async (id) => {
    const plan = get().plans.find(p => p.id === id);
    if (!plan) return;

    await get().updatePlan(id, {
      isActive: !plan.isActive
    });
  },

  reorderPlans: async (orderedIds) => {
    set({ isLoading: true, error: null });
    try {
      const updates = orderedIds.map((id, index) => ({
        id,
        order: index
      }));

      const { error } = await supabase
        .from('pricing_plans')
        .upsert(updates);

      if (error) throw error;

      set(state => ({
        plans: state.plans
          .map(plan => {
            const newOrder = orderedIds.indexOf(plan.id);
            return newOrder !== -1 ? { ...plan, order: newOrder } : plan;
          })
          .sort((a, b) => a.order - b.order)
      }));
    } catch (error) {
      set({ error: (error as Error).message });
      throw error;
    } finally {
      set({ isLoading: false });
    }
  }
}));