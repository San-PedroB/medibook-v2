/**
 * Limpia un RUT (quita puntos, guiones y espacios)
 * @param {string} rut - RUT a limpiar
 * @returns {string} RUT limpio (solo números y K)
 */
export const cleanRut = (rut) => {
    if (!rut) return '';
    return rut.replace(/[^0-9kK]/g, '');
};

/**
 * Separa el cuerpo del dígito verificador
 * @param {string} rut - RUT limpio
 * @returns {object} { body: string, dv: string }
 */
export const splitRut = (rut) => {
    const cleaned = cleanRut(rut);
    if (cleaned.length < 2) {
        return { body: '', dv: '' };
    }
    return {
        body: cleaned.slice(0, -1),
        dv: cleaned.slice(-1).toUpperCase(),
    };
};

/**
 * Calcula el dígito verificador de un RUT
 * @param {string} body - Cuerpo del RUT (sin DV)
 * @returns {string} Dígito verificador calculado
 */
export const calculateDV = (body) => {
    if (!body) return '';

    let sum = 0;
    let multiplier = 2;

    for (let i = body.length - 1; i >= 0; i--) {
        sum += parseInt(body[i]) * multiplier;
        multiplier = multiplier === 7 ? 2 : multiplier + 1;
    }

    const remainder = sum % 11;
    const dv = 11 - remainder;

    if (dv === 11) return '0';
    if (dv === 10) return 'K';
    return dv.toString();
};

/**
 * Valida si un RUT es válido
 * @param {string} rut - RUT a validar
 * @returns {boolean} true si es válido
 */
export const isValidRut = (rut) => {
    const { body, dv } = splitRut(rut);

    if (!body || !dv) {
        return false;
    }
    if (body.length < 7) {
        return false;
    }

    const calculatedDV = calculateDV(body);
    return dv === calculatedDV;
};

/**
 * Formatea un RUT con puntos y guión
 * @param {string} rut - RUT sin formato
 * @returns {string} RUT formateado (12.345.678-9)
 */
export const formatRut = (rut) => {
    const cleaned = cleanRut(rut);

    // Si no hay nada, retornar vacío
    if (!cleaned) return '';

    // Si tiene menos de 2 caracteres, retornar tal cual (permite escribir)
    if (cleaned.length < 2) return cleaned;

    const { body, dv } = splitRut(cleaned);

    // Si no hay dígito verificador, retornar solo el body
    if (!dv) return body;

    // Formatear el body con puntos
    const formatted = body.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
    return `${formatted}-${dv}`;
};
