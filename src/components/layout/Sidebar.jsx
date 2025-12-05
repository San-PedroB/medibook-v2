import { NavLink } from 'react-router-dom';
import {
    LayoutDashboard,
    Users,
    Calendar,
    Stethoscope,
    UserCog,
    Briefcase,
    X
} from 'lucide-react';
import { useBreakpoint } from '../../hooks/useBreakpoint';

export default function Sidebar({ role, isOpen, onClose }) {
    const { isMobile } = useBreakpoint();

    // Navegación según rol
    const navigation = {
        admin: [
            { name: 'Dashboard', href: '/admin/dashboard', icon: LayoutDashboard },
            { name: 'Médicos', href: '/admin/doctors', icon: Stethoscope },
            { name: 'Agentes', href: '/admin/agents', icon: UserCog },
            { name: 'Especialidades', href: '/admin/specialties', icon: Briefcase },
        ],
        agent: [
            { name: 'Dashboard', href: '/agent/dashboard', icon: LayoutDashboard },
            { name: 'Pacientes', href: '/agent/patients', icon: Users },
            { name: 'Citas', href: '/agent/appointments', icon: Calendar },
            { name: 'Calendario', href: '/agent/calendar', icon: Calendar },
        ],
    };

    const links = navigation[role] || [];

    return (
        <>
            {/* Overlay para mobile */}
            {isMobile && isOpen && (
                <div
                    className="fixed inset-0 bg-black bg-opacity-50 z-40"
                    onClick={onClose}
                ></div>
            )}

            {/* Sidebar */}
            <aside
                className={`
          fixed lg:static inset-y-0 left-0 z-50
          w-64 bg-white border-r border-gray-200
          transform transition-transform duration-300 ease-in-out
          ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        `}
            >
                {/* Header del Sidebar (solo mobile) */}
                {isMobile && (
                    <div className="flex items-center justify-between p-4 border-b border-gray-200">
                        <h2 className="text-lg font-semibold text-gray-900">Menú</h2>
                        <button
                            onClick={onClose}
                            className="p-2 rounded-lg hover:bg-gray-100"
                        >
                            <X className="w-5 h-5" />
                        </button>
                    </div>
                )}

                {/* Navegación */}
                <nav className="p-4 space-y-2">
                    {links.map((item) => (
                        <NavLink
                            key={item.name}
                            to={item.href}
                            onClick={() => isMobile && onClose()}
                            className={({ isActive }) =>
                                `flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${isActive
                                    ? 'bg-blue-50 text-blue-600 font-medium'
                                    : 'text-gray-700 hover:bg-gray-100'
                                }`
                            }
                        >
                            <item.icon className="w-5 h-5" />
                            <span>{item.name}</span>
                        </NavLink>
                    ))}
                </nav>

                {/* Footer del Sidebar */}
                <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-200">
                    <div className="text-xs text-gray-500 text-center">
                        MediBook v2.0
                    </div>
                </div>
            </aside>
        </>
    );
}
