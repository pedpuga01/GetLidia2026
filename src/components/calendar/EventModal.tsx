import React from 'react';
import { X } from 'lucide-react';
import { CalendarEvent } from '@/types/calendar';
import { formatDateTime } from '@/lib/dateUtils';

type EventModalProps = {
  event: CalendarEvent;
  onClose: () => void;
};

export function EventModal({ event, onClose }: EventModalProps) {
  return (
    <div className="fixed inset-0 bg-gray-500 bg-opacity-75 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-md w-full">
        <div className="flex items-center justify-between p-4 border-b">
          <h3 className="text-lg font-medium text-gray-900">Detalles del Evento</h3>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-500"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        <div className="p-4 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">Título</label>
            <p className="mt-1 text-sm text-gray-900">{event.title}</p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">Inicio</label>
              <p className="mt-1 text-sm text-gray-900">{formatDateTime(event.start)}</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Fin</label>
              <p className="mt-1 text-sm text-gray-900">{formatDateTime(event.end)}</p>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Tipo</label>
            <p className="mt-1 text-sm text-gray-900">
              {event.type === 'class' ? 'Clase' : 
               event.type === 'maintenance' ? 'Mantenimiento' : 
               'Reserva'}
            </p>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Estado</label>
            <span className={`inline-flex mt-1 items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
              event.status === 'scheduled' ? 'bg-green-100 text-green-800' :
              event.status === 'cancelled' ? 'bg-red-100 text-red-800' :
              'bg-gray-100 text-gray-800'
            }`}>
              {event.status === 'scheduled' ? 'Programado' :
               event.status === 'cancelled' ? 'Cancelado' :
               'Completado'}
            </span>
          </div>
        </div>

        <div className="px-4 py-3 bg-gray-50 text-right rounded-b-lg">
          <button
            onClick={onClose}
            className="inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
          >
            Cerrar
          </button>
        </div>
      </div>
    </div>
  );
}