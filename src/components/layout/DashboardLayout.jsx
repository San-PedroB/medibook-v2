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
        <div className="min-h-screen bg-gray-50 flex flex-col">
            {/* Navbar */}
            <Navbar user={user} onLogout={logout} />

            <div className="flex flex-1">
                {/* Sidebar */}
                <Sidebar
                    role={role}
                    isOpen={sidebarOpen}
                    onClose={() => setSidebarOpen(false)}
                />

                {/* Main Content */}
                <main className="flex-1 overflow-auto">
                    {/* Mobile Menu Button */}
                    {isMobile && (
                        <div className="p-4 border-b border-gray-200 bg-white">
                            <button
                                onClick={() => setSidebarOpen(true)}
                                className="p-2 rounded-lg hover:bg-gray-100"
                            >
                                <Menu className="w-6 h-6" />
                            </button>
                        </div>
                    )}

                    {/* Page Content */}
                    <div className="p-6">
                        <Outlet />
                    </div>

                    {/* Footer */}
                    <Footer />
                </main>
            </div>
        </div>
    );
}
