import { useMemo } from 'react';
import { Calendar, Clock, User, Stethoscope, MoreVertical, XCircle, Edit, Eye } from 'lucide-react';
import StatusBadge from '../data-display/StatusBadge';
import { formatTime } from '../../utils/dateUtils';
import { APPOINTMENT_STATUS_CONFIG } from '../../constants/appointmentConstants';

/**
 * AppointmentGroupedList - Lista de citas agrupadas por fecha
 * Muestra las citas organizadas por día con headers visuales
 */
export default function AppointmentGroupedList({
    appointments,
    onCancel,
    onEdit,
    onView,
    loading = false
}) {
    // Agrupar citas por fecha
    const groupedByDate = useMemo(() => {
        const groups = {};

        appointments.forEach(apt => {
            const date = apt.startAt?.toDate ? apt.startAt.toDate() : new Date(apt.startAt);
            const dateKey = date.toISOString().split('T')[0]; // "2025-12-13"

            if (!groups[dateKey]) {
                groups[dateKey] = {
                    date: date,
                    appointments: []
                };
            }
            groups[dateKey].appointments.push(apt);
        });

        // Ordenar por fecha y las citas dentro de cada grupo por hora
        return Object.values(groups)
            .sort((a, b) => a.date - b.date)
            .map(group => ({
                ...group,
                appointments: group.appointments.sort((a, b) => {
                    const dateA = a.startAt?.toDate ? a.startAt.toDate() : new Date(a.startAt);
                    const dateB = b.startAt?.toDate ? b.startAt.toDate() : new Date(b.startAt);
                    return dateA - dateB;
                })
            }));
    }, [appointments]);

    // Formatear fecha para el header
    const formatDateHeader = (date) => {
        const today = new Date();
        const tomorrow = new Date(today);
        tomorrow.setDate(tomorrow.getDate() + 1);

        const isToday = date.toDateString() === today.toDateString();
        const isTomorrow = date.toDateString() === tomorrow.toDateString();

        const options = { weekday: 'long', day: 'numeric', month: 'long' };
        const formatted = date.toLocaleDateString('es-CL', options);

        if (isToday) return `📅 Hoy - ${formatted}`;
        if (isTomorrow) return `📅 Mañana - ${formatted}`;
        return `📅 ${formatted.charAt(0).toUpperCase() + formatted.slice(1)}`;
    };

    // Colores por tipo
    const typeColors = {
        consulta: 'border-l-blue-500 bg-blue-50',
        control: 'border-l-green-500 bg-green-50',
        procedimiento: 'border-l-purple-500 bg-purple-50',
    };

    const typeLabels = {
        consulta: 'Consulta',
        control: 'Control',
        procedimiento: 'Procedimiento',
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center py-12">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
            </div>
        );
    }

    if (appointments.length === 0) {
        return (
            <div className="text-center py-12 text-gray-500">
                <Calendar className="w-12 h-12 mx-auto mb-3 opacity-50" />
                <p>No hay citas en este período</p>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            {groupedByDate.map(group => (
                <div key={group.date.toISOString()} className="bg-white rounded-lg shadow-sm overflow-hidden">
                    {/* Header de fecha */}
                    <div className="bg-gray-50 px-4 py-3 border-b border-gray-200">
                        <h3 className="font-semibold text-gray-800">
                            {formatDateHeader(group.date)}
                        </h3>
                        <p className="text-sm text-gray-500">
                            {group.appointments.length} cita{group.appointments.length !== 1 ? 's' : ''}
                        </p>
                    </div>

                    {/* Lista de citas del día */}
                    <div className="divide-y divide-gray-100">
                        {group.appointments.map(apt => {
                            const startDate = apt.startAt?.toDate ? apt.startAt.toDate() : new Date(apt.startAt);
                            const endDate = apt.endAt?.toDate ? apt.endAt.toDate() : new Date(apt.endAt);
                            const isCancelled = apt.status === 'cancelled';

                            return (
                                <div
                                    key={apt.id}
                                    className={`flex items-center gap-4 p-4 border-l-4 transition-colors hover:bg-gray-50 ${isCancelled
                                            ? 'border-l-gray-400 bg-gray-50 opacity-60'
                                            : typeColors[apt.type] || typeColors.consulta
                                        }`}
                                >
                                    {/* Hora */}
                                    <div className="flex-shrink-0 text-center min-w-[70px]">
                                        <div className="flex items-center gap-1 text-gray-700 font-medium">
                                            <Clock className="w-4 h-4" />
                                            {formatTime(startDate)}
                                        </div>
                                        <div className="text-xs text-gray-500">
                                            {apt.duration} min
                                        </div>
                                    </div>

                                    {/* Paciente */}
                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-center gap-2">
                                            <User className="w-4 h-4 text-gray-400 flex-shrink-0" />
                                            <span className={`font-medium truncate ${isCancelled ? 'line-through' : ''}`}>
                                                {apt.patientName}
                                            </span>
                                        </div>
                                        <div className="flex items-center gap-2 text-sm text-gray-500">
                                            <Stethoscope className="w-4 h-4 flex-shrink-0" />
                                            <span className="truncate">Dr. {apt.doctorName}</span>
                                        </div>
                                    </div>

                                    {/* Tipo */}
                                    <div className="flex-shrink-0 hidden sm:block">
                                        <span className="text-sm text-gray-600">
                                            {typeLabels[apt.type] || apt.type}
                                        </span>
                                    </div>

                                    {/* Estado */}
                                    <div className="flex-shrink-0">
                                        <StatusBadge
                                            status={apt.status}
                                            config={APPOINTMENT_STATUS_CONFIG}
                                        />
                                    </div>

                                    {/* Acciones */}
                                    <div className="flex-shrink-0 flex items-center gap-1">
                                        {!isCancelled && onCancel && (
                                            <button
                                                onClick={() => onCancel(apt)}
                                                className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                                                title="Cancelar cita"
                                            >
                                                <XCircle className="w-4 h-4" />
                                            </button>
                                        )}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            ))}
        </div>
    );
}
