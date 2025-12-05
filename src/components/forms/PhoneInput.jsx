import PhoneInputReact from 'react-phone-input-2';
import 'react-phone-input-2/lib/style.css';

export default function PhoneInput({
    label,
    value,
    onChange,
    error,
    required = false,
    disabled = false,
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
            <PhoneInputReact
                country={'cl'}
                value={value}
                onChange={onChange}
                disabled={disabled}
                inputClass={`form-input ${error ? 'border-red-500' : ''} ${className}`}
                containerClass="w-full"
                {...props}
            />
            {error && <p className="form-error">{error}</p>}
        </div>
    );
}
