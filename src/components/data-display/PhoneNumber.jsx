export default function PhoneNumber({ value }) {
    if (!value) return <span className="text-gray-400">-</span>;

    // Convertir a string y limpiar caracteres no numéricos
    const cleaned = String(value).replace(/\D/g, '');

    // Formatear si es chileno (569...)
    if (cleaned.startsWith('569') && cleaned.length === 11) {
        // 56 9 1234 5678
        const formatted = `+56 9 ${cleaned.slice(3, 7)} ${cleaned.slice(7)}`;
        return (
            <span className="text-gray-700">
                {formatted}
            </span>
        );
    }

    // Si no coincide con el formato esperado, devolver original
    return (
        <span className="text-gray-700">
            {value}
        </span>
    );
}
