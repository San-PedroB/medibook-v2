import { Fragment, useState } from 'react';
import { Combobox, Transition } from '@headlessui/react';
import { Check, ChevronDown, Search } from 'lucide-react';

export default function SearchInput({
    label,
    value,
    onChange,
    items = [],
    error,
    required = false,
    disabled = false,
    placeholder = "Buscar...",
    displayValue = (item) => item?.name || '',
    filterFn = (item, query) =>
        displayValue(item).toLowerCase().includes(query.toLowerCase()),
    className = "",
    ...props
}) {
    const [query, setQuery] = useState('');

    const filteredItems =
        query === ''
            ? items
            : items.filter((item) => filterFn(item, query));

    return (
        <div className="form-group">
            {label && (
                <label className="form-label">
                    {label}
                    {required && <span className="text-red-500 ml-1">*</span>}
                </label>
            )}

            <Combobox value={value} onChange={onChange} disabled={disabled}>
                <div className="relative">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <Combobox.Input
                            className={`form-input pl-10 ${error ? 'border-red-500' : ''} ${className}`}
                            displayValue={displayValue}
                            onChange={(event) => setQuery(event.target.value)}
                            placeholder={placeholder}
                        />
                        <Combobox.Button className="absolute inset-y-0 right-0 flex items-center pr-2">
                            <ChevronDown className="w-5 h-5 text-gray-400" />
                        </Combobox.Button>
                    </div>

                    <Transition
                        as={Fragment}
                        leave="transition ease-in duration-100"
                        leaveFrom="opacity-100"
                        leaveTo="opacity-0"
                        afterLeave={() => setQuery('')}
                    >
                        <Combobox.Options className="absolute z-10 mt-1 w-full bg-white shadow-lg max-h-60 rounded-md py-1 text-base overflow-auto focus:outline-none border border-gray-300">
                            {filteredItems.length === 0 && query !== '' ? (
                                <div className="relative cursor-default select-none py-2 px-4 text-gray-700">
                                    No se encontraron resultados.
                                </div>
                            ) : (
                                filteredItems.map((item, idx) => (
                                    <Combobox.Option
                                        key={idx}
                                        value={item}
                                        className={({ active }) =>
                                            `cursor-pointer select-none relative py-2 pl-10 pr-4 ${active ? 'bg-blue-100 text-blue-900' : 'text-gray-900'
                                            }`
                                        }
                                    >
                                        {({ selected, active }) => (
                                            <>
                                                <span className={`block truncate ${selected ? 'font-medium' : 'font-normal'}`}>
                                                    {displayValue(item)}
                                                </span>
                                                {selected && (
                                                    <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-blue-600">
                                                        <Check className="w-5 h-5" />
                                                    </span>
                                                )}
                                            </>
                                        )}
                                    </Combobox.Option>
                                ))
                            )}
                        </Combobox.Options>
                    </Transition>
                </div>
            </Combobox>

            {error && <p className="form-error">{error}</p>}
        </div>
    );
}
