import { Plus } from 'lucide-react';
import PageHeader from '../../components/layout/PageHeader';
import AppointmentCalendar from '../../components/specialized/AppointmentCalendar';
import PrimaryButton from '../../components/buttons/PrimaryButton';
import { showToast } from '../../components/feedback/Toast';

export default function CalendarView() {
    // Datos de ejemplo - en producción vendrían de Firebase
    const events = [
        {
            id: '1',
            title: 'Juan Pérez - Cardiología',
            start: '2024-12-05T10:00:00',
            end: '2024-12-05T11:00:00',
            backgroundColor: '#10b981',
            borderColor: '#10b981',
            extendedProps: {
                patientName: 'Juan Pérez',
                doctorName: 'María González',
                specialty: 'Cardiología',
                status: 'confirmed',
            },
        },
        {
            id: '2',
            title: 'Ana Silva - Pediatría',
            start: '2024-12-05T11:30:00',
            end: '2024-12-05T12:30:00',
            backgroundColor: '#f59e0b',
            borderColor: '#f59e0b',
            extendedProps: {
                patientName: 'Ana Silva',
                doctorName: 'Carlos Rojas',
                specialty: 'Pediatría',
                status: 'pending',
            },
        },
        {
            id: '3',
            title: 'Carlos López - Traumatología',
            start: '2024-12-06T09:00:00',
            end: '2024-12-06T10:00:00',
            backgroundColor: '#3b82f6',
            borderColor: '#3b82f6',
            extendedProps: {
                patientName: 'Carlos López',
                doctorName: 'Laura Martínez',
                specialty: 'Traumatología',
                status: 'confirmed',
            },
        },
        {
            id: '4',
            title: 'María Rodríguez - Dermatología',
            start: '2024-12-06T14:00:00',
            end: '2024-12-06T15:00:00',
            backgroundColor: '#10b981',
            borderColor: '#10b981',
            extendedProps: {
                patientName: 'María Rodríguez',
                doctorName: 'Pedro Sánchez',
                specialty: 'Dermatología',
                status: 'confirmed',
            },
        },
        {
            id: '5',
            title: 'Luis Torres - Oftalmología',
            start: '2024-12-07T10:30:00',
            end: '2024-12-07T11:30:00',
            backgroundColor: '#8b5cf6',
            borderColor: '#8b5cf6',
            extendedProps: {
                patientName: 'Luis Torres',
                doctorName: 'Ana Fernández',
                specialty: 'Oftalmología',
                status: 'confirmed',
            },
        },
    ];

    const handleDateClick = (info) => {
        showToast.success(`Fecha seleccionada: ${info.dateStr}`);
        // Aquí se podría abrir un modal para crear una nueva cita
    };

    const handleEventClick = (info) => {
        const event = info.event;
        const props = event.extendedProps;
        showToast.success(`Cita: ${props.patientName} - ${props.specialty}`);
        // Aquí se podría abrir un modal con los detalles de la cita
    };

    const handleEventDrop = (info) => {
        const newStart = info.event.start;
        showToast.success(`Cita movida a ${newStart.toLocaleString('es-CL')}`);
        // Aquí se actualizaría la cita en Firebase
    };

    const handleNewAppointment = () => {
        showToast.success('Abrir modal para crear nueva cita');
        // Aquí se abriría un modal para crear una nueva cita
    };

    return (
        <div>
            <PageHeader
                title="Calendario de Citas"
                subtitle="Visualiza y gestiona todas las citas médicas"
                actions={
                    <PrimaryButton
                        icon={<Plus className="w-4 h-4" />}
                        onClick={handleNewAppointment}
                    >
                        Nueva Cita
                    </PrimaryButton>
                }
            />

            <div className="card">
                <AppointmentCalendar
                    events={events}
                    onDateClick={handleDateClick}
                    onEventClick={handleEventClick}
                    onEventDrop={handleEventDrop}
                    initialView="timeGridWeek"
                />
            </div>

            {/* Leyenda de Estados */}
            <div className="card mt-6">
                <h3 className="text-lg font-semibold mb-4">Leyenda de Estados</h3>
                <div className="flex flex-wrap gap-4">
                    <div className="flex items-center gap-2">
                        <div className="w-4 h-4 rounded bg-green-500"></div>
                        <span className="text-sm text-gray-700">Confirmada</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="w-4 h-4 rounded bg-yellow-500"></div>
                        <span className="text-sm text-gray-700">Pendiente</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="w-4 h-4 rounded bg-blue-500"></div>
                        <span className="text-sm text-gray-700">En Progreso</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="w-4 h-4 rounded bg-purple-500"></div>
                        <span className="text-sm text-gray-700">Completada</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="w-4 h-4 rounded bg-red-500"></div>
                        <span className="text-sm text-gray-700">Cancelada</span>
                    </div>
                </div>
            </div>
        </div>
    );
}
