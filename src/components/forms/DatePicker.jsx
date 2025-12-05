import ReactDatePicker from 'react-datepicker';
import { registerLocale } from 'react-datepicker';
import es from 'date-fns/locale/es';
import 'react-datepicker/dist/react-datepicker.css';

registerLocale('es', es);

export default function DatePicker({
    label,
    value,
    onChange,
    error,
    required = false,
    disabled = false,
    minDate,
    maxDate,
    placeholder = "Seleccionar fecha",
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
            <ReactDatePicker
                selected={value}
                onChange={onChange}
                disabled={disabled}
                minDate={minDate}
                maxDate={maxDate}
                placeholderText={placeholder}
                dateFormat="dd/MM/yyyy"
                locale="es"
                className={`form-input ${error ? 'border-red-500' : ''} ${className}`}
                {...props}
            />
            {error && <p className="form-error">{error}</p>}
        </div>
    );
}
