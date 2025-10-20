import React, { useState, useEffect } from 'react';
import { Plus } from 'lucide-react';
import { RoomList } from '@/components/courses/rooms/RoomList';
import { RoomModal } from '@/components/courses/rooms/RoomModal';
import { useRoomStore } from '@/stores/useRoomStore';
import { Button } from '@/components/ui/Button';
import { useToast } from '@/shared/hooks/useToast';
import { Room } from '@/types/room';

export function RoomsPage() {
  const [showModal, setShowModal] = useState(false);
  const [editingRoom, setEditingRoom] = useState<Room | null>(null);
  const { rooms, fetchRooms, addRoom, updateRoom, deleteRoom } = useRoomStore();
  const toast = useToast();

  useEffect(() => {
    fetchRooms();
  }, [fetchRooms]);

  const handleSubmit = async (data: any) => {
    try {
      if (editingRoom) {
        await updateRoom(editingRoom.id, data);
        toast.success({
          title: 'Sala actualizada',
          message: 'La sala se ha actualizado correctamente'
        });
      } else {
        await addRoom(data);
        toast.success({
          title: 'Sala creada',
          message: 'La sala se ha creado correctamente'
        });
      }
      setShowModal(false);
      setEditingRoom(null);
    } catch (error) {
      toast.error({
        title: 'Error',
        message: (error as Error).message
      });
    }
  };

  const handleDelete = async (room: Room) => {
    if (window.confirm('¿Está seguro de eliminar esta sala? Esta acción no se puede deshacer.')) {
      try {
        await deleteRoom(room.id);
        toast.success({
          title: 'Sala eliminada',
          message: 'La sala ha sido eliminada correctamente'
        });
      } catch (error) {
        toast.error({
          title: 'Error',
          message: 'No se pudo eliminar la sala'
        });
      }
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-navy">Gestión de Salas</h1>
        <Button
          onClick={() => {
            setEditingRoom(null);
            setShowModal(true);
          }}
          icon={Plus}
        >
          Nueva Sala
        </Button>
      </div>

      <div className="bg-white shadow-sm rounded-lg">
        <div className="p-6">
          <RoomList
            rooms={rooms}
            onEdit={(room) => {
              setEditingRoom(room);
              setShowModal(true);
            }}
            onDelete={handleDelete}
          />
        </div>
      </div>

      <RoomModal
        isOpen={showModal}
        onClose={() => {
          setShowModal(false);
          setEditingRoom(null);
        }}
        room={editingRoom}
        onSubmit={handleSubmit}
      />
    </div>
  );
}