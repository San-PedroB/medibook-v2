import FullCalendar from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/daygrid';
import timeGridPlugin from '@fullcalendar/timegrid';
import interactionPlugin from '@fullcalendar/interaction';
import esLocale from '@fullcalendar/core/locales/es';

export default function AppointmentCalendar({
    events = [],
    onDateClick,
    onEventClick,
    onEventDrop,
    initialView = 'timeGridWeek',
}) {
    const handleDateClick = (info) => {
        if (onDateClick) {
            onDateClick({
                date: info.date,
                dateStr: info.dateStr,
            });
        }
    };

    const handleEventClick = (info) => {
        if (onEventClick) {
            onEventClick({
                event: info.event,
                el: info.el,
            });
        }
    };

    const handleEventDrop = (info) => {
        if (onEventDrop) {
            onEventDrop({
                event: info.event,
                oldEvent: info.oldEvent,
                delta: info.delta,
                revert: info.revert,
            });
        }
    };

    return (
        <div className="calendar-container">
            <FullCalendar
                plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
                initialView={initialView}
                locale={esLocale}
                headerToolbar={{
                    left: 'prev,next today',
                    center: 'title',
                    right: 'dayGridMonth,timeGridWeek,timeGridDay',
                }}
                buttonText={{
                    today: 'Hoy',
                    month: 'Mes',
                    week: 'Semana',
                    day: 'Día',
                }}
                events={events}
                editable={true}
                selectable={true}
                selectMirror={true}
                dayMaxEvents={true}
                weekends={true}
                dateClick={handleDateClick}
                eventClick={handleEventClick}
                eventDrop={handleEventDrop}
                slotMinTime="08:00:00"
                slotMaxTime="20:00:00"
                slotDuration="00:30:00"
                height="auto"
                eventTimeFormat={{
                    hour: '2-digit',
                    minute: '2-digit',
                    meridiem: false,
                }}
            />
        </div>
    );
}
