import { Fragment } from 'react';
import { Listbox, Transition } from '@headlessui/react';
import { Check, ChevronDown } from 'lucide-react';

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

            <Listbox value={value} onChange={onChange} disabled={disabled}>
                <div className="relative">
                    <Listbox.Button
                        className={`
              form-input 
              flex justify-between items-center
              ${error ? 'border-red-500' : ''}
              ${className}
            `}
                    >
                        <span className={value ? '' : 'text-gray-400'}>
                            {value ? displayValue(value) : placeholder}
                        </span>
                        <ChevronDown className="w-5 h-5 text-gray-400" />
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
