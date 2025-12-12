/**
 * CalendarLegend - Leyenda para el calendario de citas
 * Muestra los colores por tipo y estados usando constantes centralizadas
 */
import {
    APPOINTMENT_TYPES,
    APPOINTMENT_STATUS_CONFIG,
    APPOINTMENT_EVENT_COLORS,
    APPOINTMENT_STATUS_ICONS
} from '../../constants/appointmentConstants';

export default function CalendarLegend() {
    // Generar leyenda de tipos desde constantes
    const typeColors = APPOINTMENT_TYPES.map(type => ({
        color: APPOINTMENT_EVENT_COLORS[type.value]?.backgroundColor || '#3B82F6',
        label: type.label
    }));

    // Agregar "Cancelada" si no está en tipos
    typeColors.push({
        color: APPOINTMENT_EVENT_COLORS.cancelled.backgroundColor,
        label: 'Cancelada'
    });

    // Generar leyenda de estados desde constantes
    const statusItems = Object.entries(APPOINTMENT_STATUS_CONFIG).map(([key, config]) => ({
        icon: APPOINTMENT_STATUS_ICONS[key] || '📅',
        label: config.label
    }));

    return (
        <div className="flex flex-wrap gap-6 p-3 bg-gray-50 rounded-lg text-sm">
            {/* Leyenda de Tipos (Colores) */}
            <div className="flex items-center gap-4">
                <span className="text-gray-500 font-medium text-xs uppercase">Tipo:</span>
                {typeColors.map(item => (
                    <div key={item.label} className="flex items-center gap-1.5">
                        <div
                            className="w-3 h-3 rounded-sm border-l-4"
                            style={{
                                backgroundColor: item.color,
                                borderColor: item.color
                            }}
                        />
                        <span className="text-gray-600">{item.label}</span>
                    </div>
                ))}
            </div>

            {/* Separador */}
            <div className="hidden sm:block w-px bg-gray-300" />

            {/* Leyenda de Estados (Iconos) */}
            <div className="flex items-center gap-4">
                <span className="text-gray-500 font-medium text-xs uppercase">Estado:</span>
                {statusItems.map(item => (
                    <div key={item.label} className="flex items-center gap-1">
                        <span>{item.icon}</span>
                        <span className="text-gray-600">{item.label}</span>
                    </div>
                ))}
            </div>
        </div>
    );
}
