import { Users, Stethoscope, Calendar, UserPlus } from 'lucide-react';
import PageHeader from '../../components/layout/PageHeader';
import PageContainer from '../../components/layout/PageContainer';
import StatCard from '../../components/cards/StatCard';
import AppointmentCard from '../../components/cards/AppointmentCard';
import { showToast } from '../../components/feedback/Toast';

export default function AdminDashboard() {
    // Datos de ejemplo - en producción vendrían de Firebase
    const stats = {
        totalDoctors: 24,
        totalAgents: 12,
        totalSpecialties: 8,
        totalAppointments: 156,
    };

    const recentAppointments = [
        {
            id: 1,
            patientName: 'Juan Pérez',
            doctorName: 'María González',
            specialty: 'Cardiología',
            date: '2024-12-05',
            time: '10:00',
            status: 'confirmed',
        },
        {
            id: 2,
            patientName: 'Ana Silva',
            doctorName: 'Carlos Rojas',
            specialty: 'Pediatría',
            date: '2024-12-05',
            time: '11:30',
            status: 'pending',
        },
        {
            id: 3,
            patientName: 'Pedro López',
            doctorName: 'Laura Martínez',
            specialty: 'Traumatología',
            date: '2024-12-05',
            time: '14:00',
            status: 'confirmed',
        },
    ];

    const handleViewAppointment = (appointment) => {
        showToast.success(`Ver cita de ${appointment.patientName}`);
    };

    return (
        <PageContainer
            header={
                <PageHeader
                    title="Dashboard Administrativo"
                    subtitle="Panel de control y resumen general de la empresa"
                />
            }
        >

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                <StatCard
                    title="Total Médicos"
                    value={stats.totalDoctors}
                    icon={Stethoscope}
                    color="blue"
                    trend="+2 este mes"
                />
                <StatCard
                    title="Total Agentes"
                    value={stats.totalAgents}
                    icon={UserPlus}
                    color="green"
                    trend="+1 este mes"
                />
                <StatCard
                    title="Especialidades"
                    value={stats.totalSpecialties}
                    icon={Users}
                    color="purple"
                    trend="Activas"
                />
                <StatCard
                    title="Citas del Mes"
                    value={stats.totalAppointments}
                    icon={Calendar}
                    color="orange"
                    trend="+15% vs mes anterior"
                />
            </div>

            {/* Recent Appointments */}
            <div className="mb-8">
                <h2 className="text-xl font-semibold mb-4">Citas Recientes</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {recentAppointments.map((appointment) => (
                        <AppointmentCard
                            key={appointment.id}
                            appointment={appointment}
                            onView={handleViewAppointment}
                        />
                    ))}
                </div>
            </div>

            {/* Quick Actions */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <div className="card hover:shadow-lg transition-shadow cursor-pointer">
                    <div className="flex items-center gap-3 mb-3">
                        <div className="p-3 rounded-lg bg-blue-100">
                            <Stethoscope className="w-6 h-6 text-blue-600" />
                        </div>
                        <h3 className="text-lg font-semibold">Médicos</h3>
                    </div>
                    <p className="text-sm text-gray-600 mb-4">
                        Gestiona los médicos y sus especialidades
                    </p>
                    <a href="/admin/doctors" className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                        Gestionar Médicos →
                    </a>
                </div>

                <div className="card hover:shadow-lg transition-shadow cursor-pointer">
                    <div className="flex items-center gap-3 mb-3">
                        <div className="p-3 rounded-lg bg-green-100">
                            <UserPlus className="w-6 h-6 text-green-600" />
                        </div>
                        <h3 className="text-lg font-semibold">Agentes</h3>
                    </div>
                    <p className="text-sm text-gray-600 mb-4">
                        Administra los agentes de la empresa
                    </p>
                    <a href="/admin/agents" className="text-green-600 hover:text-green-700 text-sm font-medium">
                        Gestionar Agentes →
                    </a>
                </div>

                <div className="card hover:shadow-lg transition-shadow cursor-pointer">
                    <div className="flex items-center gap-3 mb-3">
                        <div className="p-3 rounded-lg bg-purple-100">
                            <Users className="w-6 h-6 text-purple-600" />
                        </div>
                        <h3 className="text-lg font-semibold">Especialidades</h3>
                    </div>
                    <p className="text-sm text-gray-600 mb-4">
                        Configura las especialidades médicas
                    </p>
                    <a href="/admin/specialties" className="text-purple-600 hover:text-purple-700 text-sm font-medium">
                        Gestionar Especialidades →
                    </a>
                </div>
            </div>
        </PageContainer>
    );
}
