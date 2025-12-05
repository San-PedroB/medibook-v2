import { formatRut } from '../../utils/rutUtils';

export default function RutInput({
    label,
    value,
    onChange,
    error,
    required = false,
    disabled = false,
    placeholder = "12.345.678-9",
    className = "",
    ...props
}) {
    const handleChange = (e) => {
        // Solo formatea, NO valida
        const formatted = formatRut(e.target.value);
        onChange({ target: { value: formatted } });
    };

    return (
        <div className="form-group">
            {label && (
                <label className="form-label">
                    {label}
                    {required && <span className="text-red-500 ml-1">*</span>}
                </label>
            )}
            <input
                type="text"
                value={value}
                onChange={handleChange}
                disabled={disabled}
                placeholder={placeholder}
                className={`form-input ${error ? 'border-red-500' : ''} ${className}`}
                maxLength={12}
                {...props}
            />
            {error && <p className="form-error">{error}</p>}
        </div>
    );
}
