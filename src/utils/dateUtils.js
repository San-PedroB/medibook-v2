/**
 * Utilidades para manejo de fechas y conversión de Timestamps de Firestore
 */

/**
 * Convierte un Timestamp de Firestore a objeto Date de JavaScript
 * @param {*} timestamp - Timestamp de Firestore o Date
 * @returns {Date|null} - Objeto Date o null si no hay timestamp
 */
export function firestoreTimestampToDate(timestamp) {
    if (!timestamp) return null;

    // Si ya es un objeto Date, retornarlo
    if (timestamp instanceof Date) return timestamp;

    // Si es un Timestamp de Firestore (tiene método toDate)
    if (timestamp.toDate && typeof timestamp.toDate === 'function') {
        return timestamp.toDate();
    }

    // Intentar convertir a Date
    try {
        return new Date(timestamp);
    } catch (error) {
        console.error('Error al convertir timestamp a Date:', error);
        return null;
    }
}

/**
 * Formatea una fecha a formato DD/MM/YYYY
 * @param {*} timestamp - Timestamp de Firestore, Date o string
 * @returns {string} - Fecha formateada o '-'
 */
export function formatDate(timestamp) {
    const date = firestoreTimestampToDate(timestamp);
    if (!date) return '-';

    return date.toLocaleDateString('es-CL', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric'
    });
}

/**
 * Formatea una fecha a formato DD/MM/YYYY HH:mm
 * @param {*} timestamp - Timestamp de Firestore, Date o string
 * @returns {string} - Fecha y hora formateadas o '-'
 */
export function formatDateTime(timestamp) {
    const date = firestoreTimestampToDate(timestamp);
    if (!date) return '-';

    return date.toLocaleDateString('es-CL', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
}

/**
 * Calcula la edad a partir de una fecha de nacimiento
 * @param {*} birthDate - Timestamp de Firestore, Date o string
 * @returns {number|null} - Edad en años o null
 */
export function calculateAge(birthDate) {
    const date = firestoreTimestampToDate(birthDate);
    if (!date) return null;

    const today = new Date();
    let age = today.getFullYear() - date.getFullYear();
    const monthDiff = today.getMonth() - date.getMonth();

    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < date.getDate())) {
        age--;
    }

    return age;
}

/**
 * Formatea la edad como texto (ej: "25 años")
 * @param {*} birthDate - Timestamp de Firestore, Date o string
 * @returns {string} - Edad formateada o '-'
 */
export function formatAge(birthDate) {
    const age = calculateAge(birthDate);
    if (age === null) return '-';

    return `${age} año${age !== 1 ? 's' : ''}`;
}

/**
 * Formatea el tiempo transcurrido desde una fecha (ej: "Hace 2 horas")
 * @param {*} timestamp - Timestamp de Firestore, Date o string
 * @param {boolean} isOnline - Si está actualmente online
 * @returns {string} - Tiempo relativo formateado
 */
export function formatLastSeen(timestamp, isOnline = false) {
    if (isOnline) return 'Ahora';

    const date = firestoreTimestampToDate(timestamp);
    if (!date) return 'Nunca';

    const now = new Date();
    const diffMs = now - date;
    const diffMins = Math.floor(diffMs / 60000);

    if (diffMins < 1) return 'Hace un momento';
    if (diffMins < 60) return `Hace ${diffMins} minuto${diffMins !== 1 ? 's' : ''}`;

    const diffHours = Math.floor(diffMins / 60);
    if (diffHours < 24) return `Hace ${diffHours} hora${diffHours !== 1 ? 's' : ''}`;

    const diffDays = Math.floor(diffHours / 24);
    return `Hace ${diffDays} día${diffDays !== 1 ? 's' : ''}`;
}

/**
 * Formatea la hora a formato HH:mm
 * @param {*} timestamp - Timestamp de Firestore, Date o string
 * @returns {string} - Hora formateada o '-'
 */
export function formatTime(timestamp) {
    const date = firestoreTimestampToDate(timestamp);
    if (!date) return '-';

    return date.toLocaleTimeString('es-CL', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: false
    });
}
