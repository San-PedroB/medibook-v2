import { Calendar, Clock, User, Stethoscope } from 'lucide-react';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';

export default function AppointmentCard({ appointment, onView, onEdit, onCancel }) {
    const statusColors = {
        pending: 'bg-yellow-100 text-yellow-800 border-yellow-200',
        confirmed: 'bg-green-100 text-green-800 border-green-200',
        cancelled: 'bg-red-100 text-red-800 border-red-200',
        completed: 'bg-gray-100 text-gray-800 border-gray-200',
    };

    const statusLabels = {
        pending: 'Pendiente',
        confirmed: 'Confirmada',
        cancelled: 'Cancelada',
        completed: 'Completada',
    };

    return (
        <div className="card hover:shadow-lg transition-shadow">
            {/* Header */}
            <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-900 mb-1">
                        {appointment.patientName}
                    </h3>
                    <span
                        className={`inline-block px-3 py-1 text-xs font-medium rounded-full border ${statusColors[appointment.status]
                            }`}
                    >
                        {statusLabels[appointment.status]}
                    </span>
                </div>
            </div>

            {/* Details */}
            <div className="space-y-2 mb-4">
                <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Calendar className="w-4 h-4" />
                    <span>
                        {format(new Date(appointment.date), "EEEE, d 'de' MMMM", {
                            locale: es,
                        })}
                    </span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Clock className="w-4 h-4" />
                    <span>{appointment.time}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Stethoscope className="w-4 h-4" />
                    <span>Dr. {appointment.doctorName}</span>
                </div>
                {appointment.specialty && (
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                        <User className="w-4 h-4" />
                        <span>{appointment.specialty}</span>
                    </div>
                )}
            </div>

            {/* Actions */}
            <div className="flex gap-2 pt-4 border-t border-gray-200">
                {onView && (
                    <button
                        onClick={() => onView(appointment)}
                        className="flex-1 px-3 py-2 text-sm text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
                    >
                        Ver detalles
                    </button>
                )}
                {onEdit && appointment.status === 'pending' && (
                    <button
                        onClick={() => onEdit(appointment)}
                        className="flex-1 px-3 py-2 text-sm text-blue-700 bg-blue-100 rounded-lg hover:bg-blue-200 transition-colors"
                    >
                        Editar
                    </button>
                )}
                {onCancel && appointment.status !== 'cancelled' && (
                    <button
                        onClick={() => onCancel(appointment)}
                        className="flex-1 px-3 py-2 text-sm text-red-700 bg-red-100 rounded-lg hover:bg-red-200 transition-colors"
                    >
                        Cancelar
                    </button>
                )}
            </div>
        </div>
    );
}
