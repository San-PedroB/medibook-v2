import { Users, Calendar, Clock, TrendingUp } from 'lucide-react';
import PageHeader from '../../components/layout/PageHeader';
import StatCard from '../../components/cards/StatCard';
import AppointmentCard from '../../components/cards/AppointmentCard';
import { showToast } from '../../components/feedback/Toast';

export default function AgentDashboard() {
    // Datos de ejemplo - en producción vendrían de Firebase
    const stats = {
        todayAppointments: 8,
        totalPatients: 156,
        pendingAppointments: 3,
        completedToday: 5,
    };

    const upcomingAppointments = [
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

    const handleEditAppointment = (appointment) => {
        showToast.success(`Editar cita de ${appointment.patientName}`);
    };

    const handleCancelAppointment = (appointment) => {
        showToast.error(`Cancelar cita de ${appointment.patientName}`);
    };

    return (
        <div>
            <PageHeader
                title="Dashboard del Agente"
                subtitle={`Bienvenido, aquí está el resumen de hoy`}
            />

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                <StatCard
                    title="Citas Hoy"
                    value={stats.todayAppointments}
                    icon={Calendar}
                    color="blue"
                    trend={`${stats.completedToday} completadas`}
                />
                <StatCard
                    title="Total Pacientes"
                    value={stats.totalPatients}
                    icon={Users}
                    color="green"
                    trend="+12 este mes"
                />
                <StatCard
                    title="Pendientes"
                    value={stats.pendingAppointments}
                    icon={Clock}
                    color="orange"
                    trend="Por confirmar"
                />
                <StatCard
                    title="Completadas Hoy"
                    value={stats.completedToday}
                    icon={TrendingUp}
                    color="purple"
                    trend={`${stats.todayAppointments - stats.completedToday} restantes`}
                />
            </div>

            {/* Upcoming Appointments */}
            <div>
                <h2 className="text-xl font-semibold mb-4">Próximas Citas</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {upcomingAppointments.map((appointment) => (
                        <AppointmentCard
                            key={appointment.id}
                            appointment={appointment}
                            onView={handleViewAppointment}
                            onEdit={handleEditAppointment}
                            onCancel={handleCancelAppointment}
                        />
                    ))}
                </div>
            </div>

            {/* Quick Actions */}
            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="card hover:shadow-lg transition-shadow cursor-pointer">
                    <h3 className="text-lg font-semibold mb-2">Gestión de Pacientes</h3>
                    <p className="text-sm text-gray-600 mb-4">
                        Crear, editar o buscar pacientes en el sistema
                    </p>
                    <a href="/agent/patients" className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                        Ir a Pacientes →
                    </a>
                </div>

                <div className="card hover:shadow-lg transition-shadow cursor-pointer">
                    <h3 className="text-lg font-semibold mb-2">Calendario de Citas</h3>
                    <p className="text-sm text-gray-600 mb-4">
                        Ver y gestionar todas las citas en el calendario
                    </p>
                    <a href="/agent/calendar" className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                        Ir al Calendario →
                    </a>
                </div>
            </div>
        </div>
    );
}
