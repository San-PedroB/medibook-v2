import { Fragment } from 'react';
import { Menu, Transition } from '@headlessui/react';
import { MoreVertical, Edit, Trash2, Eye } from 'lucide-react';

export default function TableActions({ onView, onEdit, onDelete }) {
    return (
        <Menu as="div" className="relative inline-block text-left">
            <Menu.Button className="p-2 rounded-lg hover:bg-gray-100 transition-colors">
                <MoreVertical className="w-5 h-5 text-gray-600" />
            </Menu.Button>

            <Transition
                as={Fragment}
                enter="transition ease-out duration-100"
                enterFrom="transform opacity-0 scale-95"
                enterTo="transform opacity-100 scale-100"
                leave="transition ease-in duration-75"
                leaveFrom="transform opacity-100 scale-100"
                leaveTo="transform opacity-0 scale-95"
            >
                <Menu.Items className="absolute right-0 mt-2 w-48 origin-top-right bg-white rounded-lg shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none z-10">
                    <div className="p-1">
                        {onView && (
                            <Menu.Item>
                                {({ active }) => (
                                    <button
                                        onClick={onView}
                                        className={`${active ? 'bg-gray-100' : ''
                                            } group flex w-full items-center gap-2 rounded-md px-3 py-2 text-sm text-gray-700`}
                                    >
                                        <Eye className="w-4 h-4" />
                                        Ver detalles
                                    </button>
                                )}
                            </Menu.Item>
                        )}

                        {onEdit && (
                            <Menu.Item>
                                {({ active }) => (
                                    <button
                                        onClick={onEdit}
                                        className={`${active ? 'bg-gray-100' : ''
                                            } group flex w-full items-center gap-2 rounded-md px-3 py-2 text-sm text-gray-700`}
                                    >
                                        <Edit className="w-4 h-4" />
                                        Editar
                                    </button>
                                )}
                            </Menu.Item>
                        )}

                        {onDelete && (
                            <>
                                <div className="my-1 border-t border-gray-200"></div>
                                <Menu.Item>
                                    {({ active }) => (
                                        <button
                                            onClick={onDelete}
                                            className={`${active ? 'bg-red-50 text-red-600' : 'text-gray-700'
                                                } group flex w-full items-center gap-2 rounded-md px-3 py-2 text-sm`}
                                        >
                                            <Trash2 className="w-4 h-4" />
                                            Eliminar
                                        </button>
                                    )}
                                </Menu.Item>
                            </>
                        )}
                    </div>
                </Menu.Items>
            </Transition>
        </Menu>
    );
}
