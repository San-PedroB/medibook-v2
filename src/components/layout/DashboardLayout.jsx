import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { Menu } from 'lucide-react';
import Navbar from './Navbar';
import Sidebar from './Sidebar';
import Footer from './Footer';
import { useBreakpoint } from '../../hooks/useBreakpoint';
import { useAuth } from '../../hooks/useAuth';

export default function DashboardLayout({ role }) {
    const { user, logout } = useAuth();
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const { isMobile } = useBreakpoint();

    return (
        <div className="h-screen bg-gray-50 flex flex-col overflow-hidden">
            {/* Navbar */}
            <Navbar user={user} onLogout={logout} />

            <div className="flex flex-1 overflow-hidden">
                {/* Sidebar */}
                <Sidebar
                    role={role}
                    isOpen={sidebarOpen}
                    onClose={() => setSidebarOpen(false)}
                />

                {/* Main Content */}
                <main className="flex-1 flex flex-col overflow-hidden">
                    {/* Mobile Menu Button */}
                    {isMobile && (
                        <div className="p-4 border-b border-gray-200 bg-white flex-shrink-0">
                            <button
                                onClick={() => setSidebarOpen(true)}
                                className="p-2 rounded-lg hover:bg-gray-100"
                            >
                                <Menu className="w-6 h-6" />
                            </button>
                        </div>
                    )}

                    {/* Page Content - Con scroll independiente */}
                    <div className="flex-1 overflow-y-auto p-6">
                        <Outlet />
                    </div>

                    {/* Footer - siempre al fondo */}
                    <Footer />
                </main>
            </div>
        </div>
    );
}
