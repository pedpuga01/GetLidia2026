import React from 'react';
import { Eye, Pencil, Trash2 } from 'lucide-react';
import { Room } from '@/types/room';

type RoomListProps = {
  rooms: Room[];
  onEdit: (room: Room) => void;
  onDelete: (room: Room) => void;
};

export function RoomList({ rooms, onEdit, onDelete }: RoomListProps) {
  return (
    <div className="overflow-x-auto">
      <table className="min-w-full divide-y divide-gray">
        <thead className="bg-light">
          <tr>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray uppercase tracking-wider">
              Sala
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray uppercase tracking-wider">
              Capacidad
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray uppercase tracking-wider">
              Piso
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray uppercase tracking-wider">
              Estado
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray uppercase tracking-wider">
              Equipamiento
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray uppercase tracking-wider">
              Acciones
            </th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray">
          {rooms.map((room) => (
            <tr key={room.id}>
              <td className="px-6 py-4 whitespace-nowrap">
                <div className="text-sm font-medium text-navy">{room.name}</div>
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray">
                {room.capacity} estudiantes
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray">
                {room.floor}
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                  room.status === 'active' ? 'bg-green-100 text-green-800' :
                  room.status === 'maintenance' ? 'bg-yellow-100 text-yellow-800' :
                  'bg-red-100 text-red-800'
                }`}>
                  {room.status === 'active' ? 'Activa' :
                   room.status === 'maintenance' ? 'En Mantención' :
                   'Inactiva'}
                </span>
              </td>
              <td className="px-6 py-4">
                <div className="flex flex-wrap gap-1">
                  {room.equipment.map((item, index) => (
                    <span
                      key={index}
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        item.status === 'working' ? 'bg-green-100 text-green-800' :
                        item.status === 'damaged' ? 'bg-red-100 text-red-800' :
                        'bg-gray-100 text-gray-800'
                      }`}
                    >
                      {item.name}
                    </span>
                  ))}
                </div>
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                <div className="flex space-x-3">
                  <button
                    onClick={() => onEdit(room)}
                    className="text-indigo-600 hover:text-indigo-900"
                  >
                    <Pencil className="h-5 w-5" />
                  </button>
                  <button
                    onClick={() => onDelete(room)}
                    className="text-red-600 hover:text-red-900"
                  >
                    <Trash2 className="h-5 w-5" />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}