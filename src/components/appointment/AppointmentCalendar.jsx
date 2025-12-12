import FullCalendar from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/daygrid';
import timeGridPlugin from '@fullcalendar/timegrid';
import interactionPlugin from '@fullcalendar/interaction';
import esLocale from '@fullcalendar/core/locales/es';
import { APPOINTMENT_STATUS_ICONS } from '../../constants/appointmentConstants';
import './AppointmentCalendar.css';

export default function AppointmentCalendar({ events, onEventClick, onDateSelect }) {
    // Función para renderizar el contenido del evento (compacto)
    const renderEventContent = (eventInfo) => {
        const { patientName, doctorName, status } = eventInfo.event.extendedProps;

        return (
            <div className="appointment-event">
                <div className="appointment-event-header">
                    <span className="appointment-event-time">{eventInfo.timeText}</span>
                    <span className="appointment-event-status">
                        {APPOINTMENT_STATUS_ICONS[status] || '📅'}
                    </span>
                </div>
                <div className="appointment-event-patient">{patientName}</div>
                <div className="appointment-event-doctor">Dr. {doctorName}</div>
            </div>
        );
    };

    return (
        <div className="appointment-calendar-container">
            <FullCalendar
                plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
                initialView="timeGridWeek"
                headerToolbar={{
                    left: 'prev,next today',
                    center: 'title',
                    right: 'dayGridMonth,timeGridWeek,timeGridDay'
                }}
                locale={esLocale}
                buttonText={{
                    today: 'Hoy',
                    month: 'Mes',
                    week: 'Semana',
                    day: 'Día',
                    list: 'Lista'
                }}
                events={events}
                eventContent={renderEventContent}
                editable={false}
                selectable={true}
                selectMirror={true}
                dayMaxEvents={true}
                weekends={true}
                select={onDateSelect}
                eventClick={onEventClick}
                height="800px"
                slotMinTime="08:00:00"
                slotMaxTime="21:00:00"
                allDaySlot={false}
                slotDuration="00:15:00"
                slotLabelInterval="00:30:00"
                expandRows={true}
                stickyHeaderDates={true}
                slotLabelFormat={{
                    hour: '2-digit',
                    minute: '2-digit',
                    hour12: false
                }}
                eventTimeFormat={{
                    hour: '2-digit',
                    minute: '2-digit',
                    hour12: false
                }}
                nowIndicator={true}
                slotEventOverlap={false}
                eventMaxStack={3}
            />
        </div>
    );
}
