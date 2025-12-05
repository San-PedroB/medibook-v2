export default function Input({
    label,
    type = "text",
    value,
    onChange,
    error,
    required = false,
    disabled = false,
    placeholder = "",
    className = "",
    ...props
}) {
    return (
        <div className="form-group">
            {label && (
                <label className="form-label">
                    {label}
                    {required && <span className="text-red-500 ml-1">*</span>}
                </label>
            )}
            <input
                type={type}
                value={value}
                onChange={onChange}
                disabled={disabled}
                placeholder={placeholder}
                className={`form-input ${error ? 'border-red-500' : ''} ${className}`}
                {...props}
            />
            {error && <p className="form-error">{error}</p>}
        </div>
    );
}
