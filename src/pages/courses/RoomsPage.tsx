import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import { RoomList } from '@/components/courses/rooms/RoomList';
import { RoomForm } from '@/components/courses/rooms/RoomForm';
import { useRoomStore } from '@/stores/useRoomStore';

export function RoomsPage() {
  const [showForm, setShowForm] = useState(false);
  const [editingRoomId, setEditingRoomId] = useState<string | null>(null);
  const { deleteRoom } = useRoomStore();

  const handleEdit = (roomId: string) => {
    setEditingRoomId(roomId);
    setShowForm(true);
  };

  const handleDelete = async (roomId: string) => {
    if (window.confirm('¿Está seguro de eliminar esta sala?')) {
      await deleteRoom(roomId);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-900">Gestión de Salas</h1>
        <button
          onClick={() => {
            setEditingRoomId(null);
            setShowForm(true);
          }}
          className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700"
        >
          <Plus className="-ml-1 mr-2 h-5 w-5" />
          Nueva Sala
        </button>
      </div>

      {showForm ? (
        <div className="bg-white shadow sm:rounded-lg p-6">
          <RoomForm
            roomId={editingRoomId}
            onCancel={() => {
              setShowForm(false);
              setEditingRoomId(null);
            }}
          />
        </div>
      ) : (
        <div className="bg-white shadow sm:rounded-lg">
          <div className="px-4 py-5 sm:p-6">
            <RoomList
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          </div>
        </div>
      )}
    </div>
  );
}