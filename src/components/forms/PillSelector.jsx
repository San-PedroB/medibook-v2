import { cloneElement } from 'react';

/**
 * Selector tipo "pill" para opciones visuales
 * Ideal para seleccionar duración, tipo de cita, etc.
 */
export default function PillSelector({
    options = [],
    value,
    onChange,
    label,
    icon: Icon,
    required = false,
    className = "",
    colorized = false, // Si true, usa los colores definidos en cada opción
}) {
    return (
        <div className={className}>
            {label && (
                <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
                    {Icon && <Icon className="w-4 h-4 text-gray-400" />}
                    {label}
                    {required && <span className="text-red-400">*</span>}
                </label>
            )}
            <div className="flex flex-wrap gap-2">
                {options.map(opt => {
                    const isSelected = value === opt.value;

                    // Estilos base
                    let buttonClasses = "py-2 px-4 rounded-lg text-sm font-medium transition-all duration-200 ";

                    if (colorized && opt.color) {
                        // Modo colorizado (para tipos de cita)
                        buttonClasses += isSelected
                            ? `${opt.color} ring-2 ring-offset-1 ring-current`
                            : "bg-gray-100 text-gray-500 hover:bg-gray-200";
                    } else {
                        // Modo simple (para duraciones)
                        buttonClasses += isSelected
                            ? "bg-blue-600 text-white shadow-md shadow-blue-200"
                            : "bg-gray-100 text-gray-600 hover:bg-gray-200";
                    }

                    return (
                        <button
                            key={opt.value}
                            type="button"
                            onClick={() => onChange(opt.value)}
                            className={buttonClasses}
                        >
                            {opt.label}
                        </button>
                    );
                })}
            </div>
        </div>
    );
}
