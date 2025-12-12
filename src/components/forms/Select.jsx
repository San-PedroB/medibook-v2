import { Fragment } from 'react';
import { Listbox, Transition } from '@headlessui/react';
import { Check, ChevronDown, X } from 'lucide-react';

export default function Select({
    label,
    value,
    onChange,
    options = [],
    error,
    required = false,
    disabled = false,
    placeholder = "Seleccionar...",
    className = "",
    displayValue = (option) => option?.label || option?.name || '',
    multiple = false,
    ...props
}) {
    const handleRemove = (e, optionToRemove) => {
        e.stopPropagation();
        if (multiple && Array.isArray(value)) {
            onChange(value.filter(item => item.id !== optionToRemove.id));
        }
    };

    const renderValue = () => {
        if (multiple && Array.isArray(value) && value.length > 0) {
            return (
                <div className="flex flex-wrap gap-1">
                    {value.map((item, idx) => (
                        <span
                            key={idx}
                            className="inline-flex items-center gap-1 px-2 py-0.5 bg-blue-100 text-blue-800 rounded text-sm"
                        >
                            {displayValue(item)}
                            <span
                                onClick={(e) => handleRemove(e, item)}
                                className="hover:text-blue-600 cursor-pointer"
                            >
                                <X className="w-3 h-3" />
                            </span>
                        </span>
                    ))}
                </div>
            );
        }

        if (!multiple && value) {
            return <span>{displayValue(value)}</span>;
        }

        return <span className="text-gray-400">{placeholder}</span>;
    };

    return (
        <div className="form-group">
            {label && (
                <label className="form-label">
                    {label}
                    {required && <span className="text-red-500 ml-1">*</span>}
                </label>
            )}

            <Listbox value={value} onChange={onChange} disabled={disabled} multiple={multiple}>
                <div className="relative">
                    <Listbox.Button
                        className={`
              form-input 
              flex justify-between items-center
              ${error ? 'border-red-500' : ''}
              ${className}
            `}
                    >
                        {renderValue()}
                        <ChevronDown className="w-5 h-5 text-gray-400 flex-shrink-0" />
                    </Listbox.Button>

                    <Transition
                        as={Fragment}
                        leave="transition ease-in duration-100"
                        leaveFrom="opacity-100"
                        leaveTo="opacity-0"
                    >
                        <Listbox.Options className="absolute z-10 mt-1 w-full bg-white shadow-lg max-h-60 rounded-md py-1 text-base overflow-auto focus:outline-none border border-gray-300">
                            {options.map((option, idx) => (
                                <Listbox.Option
                                    key={idx}
                                    value={option}
                                    className={({ active }) =>
                                        `cursor-pointer select-none relative py-2 pl-10 pr-4 ${active ? 'bg-blue-100 text-blue-900' : 'text-gray-900'
                                        }`
                                    }
                                >
                                    {({ selected }) => (
                                        <>
                                            <span className={`block truncate ${selected ? 'font-medium' : 'font-normal'}`}>
                                                {displayValue(option)}
                                            </span>
                                            {selected && (
                                                <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-blue-600">
                                                    <Check className="w-5 h-5" />
                                                </span>
                                            )}
                                        </>
                                    )}
                                </Listbox.Option>
                            ))}
                        </Listbox.Options>
                    </Transition>
                </div>
            </Listbox>

            {error && <p className="form-error">{error}</p>}
        </div>
    );
}
