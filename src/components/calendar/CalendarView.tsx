import React from 'react';
import { CalendarEvent } from '@/types/calendar';
import { Teacher } from '@/types/teacher';
import { formatTime } from '@/lib/dateUtils';

type CalendarViewProps = {
  events: CalendarEvent[];
  selectedTeacher?: Teacher;
  onEventClick: (event: CalendarEvent) => void;
  viewType: 'month' | 'week' | 'day';
  currentDate: Date;
};

const HOURS = Array.from({ length: 14 }, (_, i) => {
  const hour = Math.floor(i / 2) + 8;
  const minutes = i % 2 === 0 ? '00' : '30';
  return `${hour.toString().padStart(2, '0')}:${minutes}`;
});

const DAYS = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];

export function CalendarView({ 
  events, 
  selectedTeacher, 
  onEventClick,
  viewType,
  currentDate 
}: CalendarViewProps) {
  const getEventStyle = (event: CalendarEvent) => {
    switch (event.type) {
      case 'class':
        return 'bg-primary/10 text-primary border-primary';
      case 'reservation':
        return 'bg-green-100 text-green-800 border-green-500';
      case 'maintenance':
        return 'bg-orange-100 text-orange-800 border-orange-500';
      default:
        return 'bg-gray-100 text-gray-800 border-gray';
    }
  };

  return (
    <div className="overflow-x-auto">
      <div className="min-w-[800px]">
        <div className="grid grid-cols-7 gap-px bg-gray">
          <div className="w-20 bg-light"></div>
          {DAYS.map(day => (
            <div key={day} className="bg-light p-2 text-center">
              <span className="text-sm font-medium text-navy">{day}</span>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-7 gap-px bg-gray">
          {HOURS.map(time => (
            <React.Fragment key={time}>
              <div className="bg-light p-2 text-right">
                <span className="text-xs text-gray">{time}</span>
              </div>
              {DAYS.map(day => (
                <div
                  key={`${day}-${time}`}
                  className="bg-white p-1 h-12 relative hover:bg-light/50 transition-colors"
                >
                  {events
                    .filter(event => {
                      const eventStart = new Date(event.start);
                      const eventTime = `${eventStart.getHours().toString().padStart(2, '0')}:${eventStart
                        .getMinutes()
                        .toString()
                        .padStart(2, '0')}`;
                      return eventTime === time;
                    })
                    .map(event => (
                      <div
                        key={event.id}
                        onClick={() => onEventClick(event)}
                        className={`absolute inset-x-0 mx-1 rounded px-2 py-1 text-xs border-l-4 cursor-pointer truncate hover:opacity-90 transition-opacity ${
                          getEventStyle(event)
                        }`}
                      >
                        <div className="font-medium">{event.title}</div>
                        <div className="text-xs opacity-75">
                          {formatTime(event.start)} - {formatTime(event.end)}
                        </div>
                      </div>
                    ))}
                </div>
              ))}
            </React.Fragment>
          ))}
        </div>
      </div>
    </div>
  );
}