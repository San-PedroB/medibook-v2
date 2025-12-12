
export default function StatusBadge({ status, customLabels = {} }) {
    if (!status) return null;

    const getStatusStyles = (status) => {
        const normalized = status.toLowerCase();

        switch (normalized) {
            case 'activo':
            case 'active':
            case 'confirmada':
            case 'pagado':
                return 'bg-green-100 text-green-800';
            case 'inactivo':
            case 'inactive':
            case 'pendiente':
                return 'bg-yellow-100 text-yellow-800';
            case 'cancelada':
            case 'bloqueado':
            case 'eliminado':
                return 'bg-red-100 text-red-800';
            default:
                return 'bg-gray-100 text-gray-800';
        }
    };

    // Usar etiqueta personalizada si existe, sino usar el status original
    const displayText = customLabels[status.toLowerCase()] || status;

    return (
        <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${getStatusStyles(status)}`}>
            {displayText}
        </span>
    );
}
