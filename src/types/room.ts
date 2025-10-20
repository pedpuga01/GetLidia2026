import { z } from 'zod';

export type RoomStatus = 'active' | 'maintenance' | 'inactive';
export type EquipmentStatus = 'working' | 'damaged' | 'replaced';

export type Room = {
  id: string;
  name: string;
  capacity: number;
  floor: string;
  status: RoomStatus;
  equipment: Equipment[];
  notes?: string;
  createdAt: string;
  updatedAt: string;
};

export type Equipment = {
  id: string;
  roomId: string;
  name: string;
  description?: string;
  status: EquipmentStatus;
  createdAt: string;
};

// Validation schemas
export const equipmentSchema = z.object({
  name: z.string().min(1, 'El nombre es requerido'),
  description: z.string().optional(),
  status: z.enum(['working', 'damaged', 'replaced']),
});

export const roomSchema = z.object({
  name: z.string().min(1, 'El nombre es requerido'),
  capacity: z.number().min(1, 'La capacidad debe ser mayor a 0'),
  floor: z.string().min(1, 'El piso es requerido'),
  status: z.enum(['active', 'maintenance', 'inactive']),
  notes: z.string().optional(),
  equipment: z.array(equipmentSchema),
});