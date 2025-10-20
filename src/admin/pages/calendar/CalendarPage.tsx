import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Filter, Plus } from 'lucide-react';
import { CalendarView } from '@/components/calendar/CalendarView';
import { CalendarEventModal } from '@/components/calendar/CalendarEventModal';
import { CalendarFilters } from '@/components/calendar/CalendarFilters';
import { useTeacherStore } from '@/stores/useTeacherStore';
import { useRoomStore } from '@/stores/useRoomStore';
import { useCourseStore } from '@/stores/useCourseStore';
import { CalendarEvent } from '@/types/calendar';
import { Button } from '@/components/ui/Button';
import { useToast } from '@/shared/hooks/useToast';

export function CalendarPage() {
  // Estado para vista y filtros
  const [viewType, setViewType] = useState<'month' | 'week' | 'day'>('week');
  const [currentDate, setCurrentDate] = useState(new Date());
  const [showFilters, setShowFilters] = useState(false);
  const [showEventModal, setShowEventModal] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState<CalendarEvent | null>(null);
  const [selectedTeacherId, setSelectedTeacherId] = useState<string | undefined>();
  const [selectedRoomId, setSelectedRoomId] = useState<string | undefined>();
  const [eventType, setEventType] = useState<'all' | 'class' | 'reservation' | 'maintenance'>('all');

  // Stores
  const { teachers } = useTeacherStore();
  const { rooms } = useRoomStore();
  const { courses, fetchCourses } = useCourseStore();
  const toast = useToast();

  useEffect(() => {
    fetchCourses();
  }, [fetchCourses]);

  // Generar eventos del calendario
  const events = React.useMemo(() => {
    const allEvents: CalendarEvent[] = [];

    // Agregar clases
    courses.forEach(course => {
      course.schedule.days.forEach(day => {
        const date = getNextDayDate(currentDate, day);
        allEvents.push({
          id: `course-${course.id}-${date.toISOString()}`,
          title: course.name,
          start: `${date.toISOString().split('T')[0]}T${course.schedule.startTime}`,
          end: `${date.toISOString().split('T')[0]}T${course.schedule.endTime}`,
          courseId: course.id,
          teacherId: course.teacherId,
          roomId: course.room,
          type: 'class',
          status: 'scheduled'
        });
      });
    });

    // Filtrar eventos según los criterios seleccionados
    return allEvents.filter(event => {
      const matchesTeacher = !selectedTeacherId || event.teacherId === selectedTeacherId;
      const matchesRoom = !selectedRoomId || event.roomId === selectedRoomId;
      const matchesType = eventType === 'all' || event.type === eventType;
      return matchesTeacher && matchesRoom && matchesType;
    });
  }, [courses, currentDate, selectedTeacherId, selectedRoomId, eventType]);

  const handleEventClick = (event: CalendarEvent) => {
    setSelectedEvent(event);
    setShowEventModal(true);
  };

  const handleCreateEvent = () => {
    setSelectedEvent(null);
    setShowEventModal(true);
  };

  const handleEventSubmit = async (eventData: any) => {
    try {
      // Aquí iría la lógica para crear/actualizar el evento
      toast.success({
        title: selectedEvent ? 'Evento actualizado' : 'Evento creado',
        message: 'Los cambios se han guardado correctamente'
      });
      setShowEventModal(false);
    } catch (error) {
      toast.error({
        title: 'Error',
        message: (error as Error).message
      });
    }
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
          <Button
            variant="outline"
            icon={Filter}
            onClick={() => setShowFilters(!showFilters)}
          >
            Filtros
          </Button>
          <Button
            icon={Plus}
            onClick={handleCreateEvent}
          >
            Nuevo Evento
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

          {showFilters && (
            <CalendarFilters
              teachers={teachers}
              rooms={rooms}
              selectedTeacherId={selectedTeacherId}
              selectedRoomId={selectedRoomId}
              eventType={eventType}
              onTeacherChange={setSelectedTeacherId}
              onRoomChange={setSelectedRoomId}
              onEventTypeChange={setEventType}
            />
          )}
        </div>

        <CalendarView
          events={events}
          viewType={viewType}
          currentDate={currentDate}
          onEventClick={handleEventClick}
        />
      </div>

      <CalendarEventModal
        isOpen={showEventModal}
        onClose={() => setShowEventModal(false)}
        event={selectedEvent}
        onSubmit={handleEventSubmit}
        teachers={teachers}
        rooms={rooms}
      />
    </div>
  );
}

// Función auxiliar para obtener la próxima fecha de un día específico
function getNextDayDate(currentDate: Date, dayName: string): Date {
  const days = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
  const currentDay = currentDate.getDay();
  const targetDay = days.indexOf(dayName);
  const daysUntilTarget = (targetDay + 7 - currentDay) % 7;
  const targetDate = new Date(currentDate);
  targetDate.setDate(currentDate.getDate() + daysUntilTarget);
  return targetDate;
}