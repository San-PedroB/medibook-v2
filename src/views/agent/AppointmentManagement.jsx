import { useState, useMemo } from 'react';
import { Plus, Calendar as CalendarIcon, List as ListIcon } from 'lucide-react';
import PageHeader from '../../components/layout/PageHeader';
import PageContainer from '../../components/layout/PageContainer';
import DataTable from '../../components/tables/DataTable';
import TableActions from '../../components/tables/TableActions';
import PrimaryButton from '../../components/buttons/PrimaryButton';
import FormModal from '../../components/modals/FormModal';
import Modal from '../../components/modals/Modal';
import ConfirmModal from '../../components/modals/ConfirmModal';
import { showToast } from '../../components/feedback/Toast';
import { useAppointments } from '../../hooks/useAppointments';
import StatusBadge from '../../components/data-display/StatusBadge';
import { formatDate, formatTime } from '../../utils/dateUtils';
import RutDisplay from '../../components/data-display/RutDisplay';
import AppointmentForm from '../../components/appointment/AppointmentForm';
import AppointmentCalendar from '../../components/appointment/AppointmentCalendar';
import AppointmentGroupedList from '../../components/appointment/AppointmentGroupedList';
import CalendarLegend from '../../components/appointment/CalendarLegend';
import {
    APPOINTMENT_STATUS_CONFIG,
    APPOINTMENT_EVENT_COLORS
} from '../../constants/appointmentConstants';

export default function AppointmentManagement({ defaultView = 'list' }) {
    const { appointments, loading, createAppointment, cancelAppointment } = useAppointments();

    // Estados de UI
    const [viewMode, setViewMode] = useState(defaultView); // 'list' | 'calendar'
    const [showCreateModal, setShowCreateModal] = useState(false);
    const [selectedAppointment, setSelectedAppointment] = useState(null);
    const [showCancelModal, setShowCancelModal] = useState(false);
    const [initialFormData, setInitialFormData] = useState(null);
    const [listPeriod, setListPeriod] = useState('week'); // 'day' | 'week' | 'month' | 'all'

    // Filtrar appointments por período para la lista
    const filteredAppointments = useMemo(() => {
        const now = new Date();
        const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());

        return appointments.filter(apt => {
            const aptDate = apt.startAt?.toDate ? apt.startAt.toDate() : new Date(apt.startAt);

            switch (listPeriod) {
                case 'day':
                    // Solo hoy
                    const endToday = new Date(today);
                    endToday.setDate(endToday.getDate() + 1);
                    return aptDate >= today && aptDate < endToday;

                case 'week':
                    // Esta semana (lunes a domingo)
                    const startOfWeek = new Date(today);
                    const dayOfWeek = today.getDay();
                    const diff = dayOfWeek === 0 ? 6 : dayOfWeek - 1; // Lunes como inicio
                    startOfWeek.setDate(today.getDate() - diff);
                    const endOfWeek = new Date(startOfWeek);
                    endOfWeek.setDate(startOfWeek.getDate() + 7);
                    return aptDate >= startOfWeek && aptDate < endOfWeek;

                case 'month':
                    // Este mes
                    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
                    const endOfMonth = new Date(now.getFullYear(), now.getMonth() + 1, 1);
                    return aptDate >= startOfMonth && aptDate < endOfMonth;

                default: // 'all'
                    return true;
            }
        });
    }, [appointments, listPeriod]);

    // Transformar appointments al formato de FullCalendar
    const calendarEvents = useMemo(() => {
        return appointments.map(apt => {
            // Determinar colores: si está cancelada, siempre gris, sino por tipo
            const colors = apt.status === 'cancelled'
                ? APPOINTMENT_EVENT_COLORS.cancelled
                : (APPOINTMENT_EVENT_COLORS[apt.type] || APPOINTMENT_EVENT_COLORS.consulta);

            // Convertir Timestamps de Firestore a Date
            const startDate = apt.startAt?.toDate ? apt.startAt.toDate() : new Date(apt.startAt);
            const endDate = apt.endAt?.toDate ? apt.endAt.toDate() : new Date(apt.endAt);

            return {
                id: apt.id,
                title: `${apt.patientName} - Dr. ${apt.doctorName}`,
                start: startDate,
                end: endDate,
                backgroundColor: colors.backgroundColor,
                borderColor: colors.borderColor,
                textColor: '#FFFFFF',
                extendedProps: apt,
            };
        });
    }, [appointments]);

    // Handlers para el Calendario
    const handleDateSelect = (selectInfo) => {
        setInitialFormData({ startAt: selectInfo.start });
        setShowCreateModal(true);
    };

    const handleEventClick = (clickInfo) => {
        // clickInfo.event.extendedProps contiene el objeto completo de la cita
        const appointment = clickInfo.event.extendedProps;
        // Por ahora solo mostraremos detalles en consola o podríamos abrir un modal de detalle
        // Para este MVP, si quieren editar/cancelar, mejor usar la vista de lista o implementar modal de detalle
        console.log('Cita seleccionada:', appointment);
        // Opcional: Mostrar modal de detalle aquí
    };

    const closeCreateModal = () => {
        setShowCreateModal(false);
        setInitialFormData(null);
    };

    const handleFormSubmit = async (data) => {
        try {
            await createAppointment(data);
            // showToast se maneja en el hook
            closeCreateModal();
        } catch (error) {
            // Error manejado en hook
        }
    };

    const handleCancelClick = (appointment) => {
        setSelectedAppointment(appointment);
        setShowCancelModal(true);
    };

    const handleCancelConfirm = async () => {
        try {
            await cancelAppointment(selectedAppointment.id);
            setShowCancelModal(false);
            setSelectedAppointment(null);
        } catch (error) {
            // Error manejado en hook
        }
    };

    // Columnas de la tabla
    const columns = [
        {
            accessorKey: 'startAt',
            header: 'Fecha',
            cell: ({ row }) => formatDate(row.original.startAt),
        },
        {
            accessorKey: 'time',
            header: 'Hora',
            cell: ({ row }) => `${formatTime(row.original.startAt)} - ${formatTime(row.original.endAt)}`,
        },
        {
            accessorKey: 'patientName',
            header: 'Paciente',
            cell: ({ row }) => (
                <div>
                    <div className="font-medium">{row.original.patientName}</div>
                    <div className="text-xs text-gray-500"><RutDisplay value={row.original.patientRut} /></div>
                </div>
            ),
        },
        {
            accessorKey: 'doctorName',
            header: 'Doctor',
        },
        {
            accessorKey: 'type',
            header: 'Tipo',
            cell: ({ getValue }) => getValue()?.charAt(0).toUpperCase() + getValue()?.slice(1) || '-',
        },
        {
            accessorKey: 'status',
            header: 'Estado',
            cell: ({ getValue }) => {
                const status = getValue();
                const config = APPOINTMENT_STATUS_CONFIG[status] || { label: status, variant: 'default' };
                return <StatusBadge status={config.label} variant={config.variant} />;
            },
        },
        {
            id: 'actions',
            header: 'Acciones',
            cell: ({ row }) => (
                <TableActions
                    onDelete={() => handleCancelClick(row.original)}
                    deleteLabel="Cancelar"
                // onView y onEdit pendientes para siguiente iteración
                />
            ),
        },
    ];

    return (
        <PageContainer
            header={
                <PageHeader
                    title="Gestión de Citas"
                    subtitle="Administra y agenda las citas médicas"
                    actions={
                        <div className="flex gap-2">
                            <button
                                onClick={() => setViewMode(viewMode === 'list' ? 'calendar' : 'list')}
                                className="inline-flex items-center px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                            >
                                {viewMode === 'list' ? (
                                    <>
                                        <CalendarIcon className="w-4 h-4 mr-2" />
                                        Ver Calendario
                                    </>
                                ) : (
                                    <>
                                        <ListIcon className="w-4 h-4 mr-2" />
                                        Ver Lista
                                    </>
                                )}
                            </button>
                            <PrimaryButton
                                icon={<Plus className="w-4 h-4" />}
                                onClick={() => setShowCreateModal(true)}
                            >
                                Nueva Cita
                            </PrimaryButton>
                        </div>
                    }
                />
            }
        >
            {viewMode === 'list' ? (
                <div className="space-y-3">
                    {/* Filtros de período */}
                    <div className="flex items-center gap-2 bg-white p-3 rounded-lg shadow-sm">
                        <span className="text-sm text-gray-500 mr-2">Mostrar:</span>
                        {[
                            { value: 'day', label: 'Hoy' },
                            { value: 'week', label: 'Esta Semana' },
                            { value: 'month', label: 'Este Mes' },
                            { value: 'all', label: 'Todas' },
                        ].map(option => (
                            <button
                                key={option.value}
                                onClick={() => setListPeriod(option.value)}
                                className={`px-3 py-1.5 text-sm font-medium rounded-md transition-colors ${listPeriod === option.value
                                    ? 'bg-blue-600 text-white'
                                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                    }`}
                            >
                                {option.label}
                            </button>
                        ))}
                        <span className="ml-auto text-sm text-gray-500">
                            {filteredAppointments.length} cita{filteredAppointments.length !== 1 ? 's' : ''}
                        </span>
                    </div>

                    <AppointmentGroupedList
                        appointments={filteredAppointments}
                        onCancel={handleCancelClick}
                        loading={loading}
                    />
                </div>
            ) : (
                <div className="space-y-3">
                    <CalendarLegend />
                    <div className="card p-4">
                        <AppointmentCalendar
                            events={calendarEvents}
                            onDateSelect={handleDateSelect}
                            onEventClick={handleEventClick}
                        />
                    </div>
                </div>
            )}

            {/* Modal de Creación - Usando Modal simple porque AppointmentForm tiene su propio form */}
            <Modal
                isOpen={showCreateModal}
                onClose={closeCreateModal}
                title="Agendar Nueva Cita"
                size="lg"
            >
                <AppointmentForm
                    onSubmit={handleFormSubmit}
                    onCancel={closeCreateModal}
                    initialData={initialFormData}
                />
            </Modal>

            {/* Modal de Cancelación */}
            <ConfirmModal
                isOpen={showCancelModal}
                onClose={() => setShowCancelModal(false)}
                onConfirm={handleCancelConfirm}
                title="¿Cancelar Cita?"
                message={`¿Estás seguro de cancelar la cita de ${selectedAppointment?.patientName} con Dr. ${selectedAppointment?.doctorName}?`}
                confirmText="Sí, cancelar cita"
                variant="danger"
            />
        </PageContainer>
    );
}
