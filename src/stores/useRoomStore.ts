import { create } from 'zustand';
import { Room, Equipment } from '@/types/room';
import { supabase } from '@/lib/supabase/client';
import { handleError } from '@/lib/errors/errorHandler';

interface RoomStore {
  rooms: Room[];
  isLoading: boolean;
  error: string | null;
  fetchRooms: () => Promise<void>;
  addRoom: (room: Omit<Room, 'id' | 'createdAt' | 'updatedAt' | 'equipment'>) => Promise<void>;
  updateRoom: (id: string, room: Partial<Room>) => Promise<void>;
  deleteRoom: (id: string) => Promise<void>;
  addEquipment: (roomId: string, equipment: Omit<Equipment, 'id' | 'roomId' | 'createdAt'>) => Promise<void>;
  updateEquipment: (id: string, equipment: Partial<Equipment>) => Promise<void>;
  removeEquipment: (id: string) => Promise<void>;
}

export const useRoomStore = create<RoomStore>((set, get) => ({
  rooms: [],
  isLoading: false,
  error: null,

  fetchRooms: async () => {
    set({ isLoading: true, error: null });
    try {
      const { data: rooms, error: roomsError } = await supabase
        .from('rooms')
        .select('*')
        .order('name');

      if (roomsError) throw roomsError;

      const { data: equipment, error: equipmentError } = await supabase
        .from('room_equipment')
        .select('*');

      if (equipmentError) throw equipmentError;

      const roomsWithEquipment = rooms.map(room => ({
        ...room,
        equipment: equipment.filter(e => e.room_id === room.id)
      }));

      set({ rooms: roomsWithEquipment });
    } catch (error) {
      handleError(error);
      set({ error: (error as Error).message });
    } finally {
      set({ isLoading: false });
    }
  },

  addRoom: async (room) => {
    set({ isLoading: true, error: null });
    try {
      const { data, error } = await supabase
        .from('rooms')
        .insert(room)
        .select()
        .single();

      if (error) throw error;
      set(state => ({
        rooms: [...state.rooms, { ...data, equipment: [] }]
      }));
    } catch (error) {
      handleError(error);
      set({ error: (error as Error).message });
      throw error;
    } finally {
      set({ isLoading: false });
    }
  },

  updateRoom: async (id, room) => {
    set({ isLoading: true, error: null });
    try {
      const { data, error } = await supabase
        .from('rooms')
        .update(room)
        .eq('id', id)
        .select()
        .single();

      if (error) throw error;
      set(state => ({
        rooms: state.rooms.map(r => 
          r.id === id ? { ...r, ...data } : r
        )
      }));
    } catch (error) {
      handleError(error);
      set({ error: (error as Error).message });
      throw error;
    } finally {
      set({ isLoading: false });
    }
  },

  deleteRoom: async (id) => {
    set({ isLoading: true, error: null });
    try {
      const { error } = await supabase
        .from('rooms')
        .delete()
        .eq('id', id);

      if (error) throw error;
      set(state => ({
        rooms: state.rooms.filter(r => r.id !== id)
      }));
    } catch (error) {
      handleError(error);
      set({ error: (error as Error).message });
      throw error;
    } finally {
      set({ isLoading: false });
    }
  },

  addEquipment: async (roomId, equipment) => {
    set({ isLoading: true, error: null });
    try {
      const { data, error } = await supabase
        .from('room_equipment')
        .insert({ ...equipment, room_id: roomId })
        .select()
        .single();

      if (error) throw error;
      set(state => ({
        rooms: state.rooms.map(room => 
          room.id === roomId 
            ? { ...room, equipment: [...room.equipment, data] }
            : room
        )
      }));
    } catch (error) {
      handleError(error);
      set({ error: (error as Error).message });
      throw error;
    } finally {
      set({ isLoading: false });
    }
  },

  updateEquipment: async (id, equipment) => {
    set({ isLoading: true, error: null });
    try {
      const { data, error } = await supabase
        .from('room_equipment')
        .update(equipment)
        .eq('id', id)
        .select()
        .single();

      if (error) throw error;
      set(state => ({
        rooms: state.rooms.map(room => ({
          ...room,
          equipment: room.equipment.map(e => 
            e.id === id ? { ...e, ...data } : e
          )
        }))
      }));
    } catch (error) {
      handleError(error);
      set({ error: (error as Error).message });
      throw error;
    } finally {
      set({ isLoading: false });
    }
  },

  removeEquipment: async (id) => {
    set({ isLoading: true, error: null });
    try {
      const { error } = await supabase
        .from('room_equipment')
        .delete()
        .eq('id', id);

      if (error) throw error;
      set(state => ({
        rooms: state.rooms.map(room => ({
          ...room,
          equipment: room.equipment.filter(e => e.id !== id)
        }))
      }));
    } catch (error) {
      handleError(error);
      set({ error: (error as Error).message });
      throw error;
    } finally {
      set({ isLoading: false });
    }
  }
}));