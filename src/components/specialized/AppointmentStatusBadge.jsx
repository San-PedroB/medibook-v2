export default function AppointmentStatusBadge({ status, size = 'md' }) {
    const statusConfig = {
        pending: {
            label: 'Pendiente',
            color: 'bg-yellow-100 text-yellow-800 border-yellow-200',
        },
        confirmed: {
            label: 'Confirmada',
            color: 'bg-green-100 text-green-800 border-green-200',
        },
        cancelled: {
            label: 'Cancelada',
            color: 'bg-red-100 text-red-800 border-red-200',
        },
        completed: {
            label: 'Completada',
            color: 'bg-gray-100 text-gray-800 border-gray-200',
        },
        in_progress: {
            label: 'En Progreso',
            color: 'bg-blue-100 text-blue-800 border-blue-200',
        },
        no_show: {
            label: 'No Asistió',
            color: 'bg-orange-100 text-orange-800 border-orange-200',
        },
    };

    const sizeClasses = {
        sm: 'px-2 py-0.5 text-xs',
        md: 'px-3 py-1 text-sm',
        lg: 'px-4 py-1.5 text-base',
    };

    const config = statusConfig[status] || statusConfig.pending;

    return (
        <span
            className={`inline-flex items-center font-medium rounded-full border ${config.color} ${sizeClasses[size]}`}
        >
            {config.label}
        </span>
    );
}
