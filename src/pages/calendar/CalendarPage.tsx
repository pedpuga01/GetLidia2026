import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Filter } from 'lucide-react';
import { CalendarView } from '@/components/calendar/CalendarView';
import { useTeacherStore } from '@/stores/useTeacherStore';
import { CalendarEvent } from '@/types/calendar';
import { mockCalendarEvents } from '@/data/mockCalendarEvents';
import { Button } from '@/components/ui/Button';

type ViewType = 'month' | 'week' | 'day';
type EventType = 'class' | 'reservation' | 'maintenance' | 'all';

export function CalendarPage() {
  const { teachers } = useTeacherStore();
  const [selectedTeacherId, setSelectedTeacherId] = useState<string | undefined>();
  const [viewType, setViewType] = useState<ViewType>('week');
  const [currentDate, setCurrentDate] = useState(new Date());
  const [eventType, setEventType] = useState<EventType>('all');

  const selectedTeacher = teachers.find(t => t.id === selectedTeacherId);

  const filteredEvents = mockCalendarEvents.filter(event => {
    const matchesTeacher = selectedTeacherId ? event.teacherId === selectedTeacherId : true;
    const matchesType = eventType === 'all' ? true : event.type === eventType;
    return matchesTeacher && matchesType;
  });

  const handleEventClick = (event: CalendarEvent) => {
    // Implement event click handler
    console.log('Evento seleccionado:', event);
  };

  const navigateDate = (direction: 'prev' | 'next') => {
    const newDate = new Date(currentDate);
    const days = viewType === 'month' ? 30 : viewType === 'week' ? 7 : 1;
    newDate.setDate(newDate.getDate() + (direction === 'next' ? days : -days));
    setCurrentDate(newDate);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <h1 className="text-3xl font-bold text-navy">Calendario</h1>
          <div className="flex items-center gap-2 bg-white rounded-lg shadow-sm p-1">
            <button
              onClick={() => setViewType('month')}
              className={`px-3 py-1 rounded-md text-sm font-medium transition-colors ${
                viewType === 'month' 
                  ? 'bg-primary text-white' 
                  : 'text-gray hover:bg-light'
              }`}
            >
              Mes
            </button>
            <button
              onClick={() => setViewType('week')}
              className={`px-3 py-1 rounded-md text-sm font-medium transition-colors ${
                viewType === 'week' 
                  ? 'bg-primary text-white' 
                  : 'text-gray hover:bg-light'
              }`}
            >
              Semana
            </button>
            <button
              onClick={() => setViewType('day')}
              className={`px-3 py-1 rounded-md text-sm font-medium transition-colors ${
                viewType === 'day' 
                  ? 'bg-primary text-white' 
                  : 'text-gray hover:bg-light'
              }`}
            >
              Día
            </button>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="relative">
            <select
              value={selectedTeacherId}
              onChange={(e) => setSelectedTeacherId(e.target.value || undefined)}
              className="block w-48 rounded-md border-gray shadow-sm focus:border-primary focus:ring-primary sm:text-sm"
            >
              <option value="">Todos los profesores</option>
              {teachers.map(teacher => (
                <option key={teacher.id} value={teacher.id}>
                  {teacher.firstName} {teacher.lastName}
                </option>
              ))}
            </select>
          </div>

          <Button
            variant="outline"
            icon={Filter}
            onClick={() => {}}
          >
            Filtros
          </Button>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-sm">
        <div className="p-4 border-b border-gray flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={() => navigateDate('prev')}
              className="p-2 hover:bg-light rounded-full transition-colors"
            >
              <ChevronLeft className="h-5 w-5 text-gray" />
            </button>
            <h2 className="text-lg font-medium text-navy">
              {currentDate.toLocaleDateString('es-CL', { 
                month: 'long',
                year: 'numeric',
                ...(viewType !== 'month' && { day: 'numeric' })
              })}
            </h2>
            <button
              onClick={() => navigateDate('next')}
              className="p-2 hover:bg-light rounded-full transition-colors"
            >
              <ChevronRight className="h-5 w-5 text-gray" />
            </button>
          </div>

          <div className="flex gap-2">
            <select
              value={eventType}
              onChange={(e) => setEventType(e.target.value as EventType)}
              className="rounded-md border-gray shadow-sm focus:border-primary focus:ring-primary sm:text-sm"
            >
              <option value="all">Todos los eventos</option>
              <option value="class">Clases</option>
              <option value="reservation">Reservas</option>
              <option value="maintenance">Mantenimiento</option>
            </select>
          </div>
        </div>

        <CalendarView
          events={filteredEvents}
          selectedTeacher={selectedTeacher}
          onEventClick={handleEventClick}
          viewType={viewType}
          currentDate={currentDate}
        />
      </div>
    </div>
  );
}