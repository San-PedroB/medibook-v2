/**
 * Constantes para el sistema de citas
 */

// Tipos de cita con colores para UI
export const APPOINTMENT_TYPES = [
    { value: "consulta", label: "Consulta", color: "bg-blue-100 text-blue-700" },
    { value: "control", label: "Control", color: "bg-green-100 text-green-700" },
    { value: "procedimiento", label: "Procedimiento", color: "bg-purple-100 text-purple-700" },
];

// Duraciones disponibles (en minutos)
export const APPOINTMENT_DURATIONS = [
    { value: 15, label: "15 min" },
    { value: 30, label: "30 min" },
    { value: 45, label: "45 min" },
    { value: 60, label: "1 hora" },
];

// Estados de cita
export const APPOINTMENT_STATUS = {
    SCHEDULED: 'scheduled',
    CONFIRMED: 'confirmed',
    COMPLETED: 'completed',
    CANCELLED: 'cancelled',
    NO_SHOW: 'no-show',
};

// Configuración de badges para estados
export const APPOINTMENT_STATUS_CONFIG = {
    scheduled: { label: 'Agendada', variant: 'warning' },
    confirmed: { label: 'Confirmada', variant: 'info' },
    completed: { label: 'Realizada', variant: 'success' },
    cancelled: { label: 'Cancelada', variant: 'danger' },
    'no-show': { label: 'No Show', variant: 'danger' },
};

// Iconos para estados (usados en calendario y listas)
export const APPOINTMENT_STATUS_ICONS = {
    scheduled: '🕐',
    confirmed: '✅',
    completed: '✔️',
    cancelled: '❌',
    'no-show': '⚠️'
};

// Valores por defecto para formulario
export const APPOINTMENT_DEFAULT_VALUES = {
    patientId: "",
    doctorId: "",
    startAt: null,
    duration: 30,
    type: "consulta",
    reason: "",
    notes: ""
};

// Colores para el calendario según tipo y estado
export const APPOINTMENT_EVENT_COLORS = {
    // Por tipo
    consulta: { backgroundColor: '#3B82F6', borderColor: '#2563EB' }, // Azul
    control: { backgroundColor: '#10B981', borderColor: '#059669' },   // Verde
    procedimiento: { backgroundColor: '#8B5CF6', borderColor: '#7C3AED' }, // Morado
    // Por estado (override)
    cancelled: { backgroundColor: '#9CA3AF', borderColor: '#6B7280' }, // Gris
};
