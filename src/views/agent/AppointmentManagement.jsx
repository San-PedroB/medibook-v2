import { useState } from 'react';
import { Plus, Filter } from 'lucide-react';
import PageHeader from '../../components/layout/PageHeader';
import DataTable from '../../components/tables/DataTable';
import TableActions from '../../components/tables/TableActions';
import PrimaryButton from '../../components/buttons/PrimaryButton';
import SecondaryButton from '../../components/buttons/SecondaryButton';
import FormModal from '../../components/modals/FormModal';
import ConfirmModal from '../../components/modals/ConfirmModal';
import Select from '../../components/forms/Select';
import DatePicker from '../../components/forms/DatePicker';
import Input from '../../components/forms/Input';
import FormGroup from '../../components/forms/FormGroup';
import AppointmentStatusBadge from '../../components/specialized/AppointmentStatusBadge';
import { showToast } from '../../components/feedback/Toast';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';

export default function AppointmentManagement() {
    const [showCreateModal, setShowCreateModal] = useState(false);
    const [showEditModal, setShowEditModal] = useState(false);
    const [showCancelModal, setShowCancelModal] = useState(false);
    const [selectedAppointment, setSelectedAppointment] = useState(null);
    const [formData, setFormData] = useState({
        patient: null,
        doctor: null,
        date: null,
        time: null,
        reason: '',
        notes: '',
    });

    // Datos de ejemplo - en producción vendrían de Firebase
    const appointments = [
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
            patientName: 'Carlos López',
            doctorName: 'Laura Martínez',
            specialty: 'Traumatología',
            date: '2024-12-06',
            time: '09:00',
            status: 'confirmed',
        },
        {
            id: 4,
            patientName: 'María Rodríguez',
            doctorName: 'Pedro Sánchez',
            specialty: 'Dermatología',
            date: '2024-12-06',
            time: '14:00',
            status: 'in_progress',
        },
        {
            id: 5,
            patientName: 'Luis Torres',
            doctorName: 'Ana Fernández',
            specialty: 'Oftalmología',
            date: '2024-12-04',
            time: '10:30',
            status: 'completed',
        },
        {
            id: 6,
            patientName: 'Carmen Díaz',
            doctorName: 'Jorge Muñoz',
            specialty: 'Neurología',
            date: '2024-12-03',
            time: '15:00',
            status: 'cancelled',
        },
    ];

    // Datos para los selects
    const patients = [
        { id: 1, name: 'Juan Pérez' },
        { id: 2, name: 'Ana Silva' },
        { id: 3, name: 'Carlos López' },
    ];

    const doctors = [
        { id: 1, name: 'María González', specialty: 'Cardiología' },
        { id: 2, name: 'Carlos Rojas', specialty: 'Pediatría' },
        { id: 3, name: 'Laura Martínez', specialty: 'Traumatología' },
    ];

    const timeSlots = [
        { id: '09:00', name: '09:00' },
        { id: '10:00', name: '10:00' },
        { id: '11:00', name: '11:00' },
        { id: '14:00', name: '14:00' },
        { id: '15:00', name: '15:00' },
        { id: '16:00', name: '16:00' },
    ];

    const columns = [
        {
            accessorKey: 'patientName',
            header: 'Paciente',
        },
        {
            accessorKey: 'doctorName',
            header: 'Médico',
        },
        {
            accessorKey: 'specialty',
            header: 'Especialidad',
        },
        {
            accessorKey: 'date',
            header: 'Fecha',
            cell: ({ row }) => {
                const date = new Date(row.original.date);
                return format(date, "dd/MM/yyyy", { locale: es });
            },
        },
        {
            accessorKey: 'time',
            header: 'Hora',
        },
        {
            accessorKey: 'status',
            header: 'Estado',
            cell: ({ row }) => (
                <AppointmentStatusBadge status={row.original.status} size="sm" />
            ),
        },
        {
            id: 'actions',
            header: 'Acciones',
            cell: ({ row }) => (
                <TableActions
                    onView={() => handleView(row.original)}
                    onEdit={() => handleEdit(row.original)}
                    onDelete={() => handleCancelClick(row.original)}
                />
            ),
        },
    ];

    const handleView = (appointment) => {
        showToast.success(`Ver detalles de cita con ${appointment.patientName}`);
    };

    const handleEdit = (appointment) => {
        setSelectedAppointment(appointment);
        setFormData({
            patient: patients.find(p => p.name === appointment.patientName),
            doctor: doctors.find(d => d.name === appointment.doctorName),
            date: new Date(appointment.date),
            time: timeSlots.find(t => t.id === appointment.time),
            reason: '',
            notes: '',
        });
        setShowEditModal(true);
    };

    const handleCancelClick = (appointment) => {
        setSelectedAppointment(appointment);
        setShowCancelModal(true);
    };

    const handleCancel = () => {
        showToast.success(`Cita con ${selectedAppointment.patientName} cancelada`);
        setShowCancelModal(false);
        setSelectedAppointment(null);
    };

    const handleCreateSubmit = () => {
        if (!formData.patient || !formData.doctor || !formData.date || !formData.time) {
            showToast.error('Por favor completa todos los campos obligatorios');
            return;
        }

        showToast.success('Cita creada exitosamente');
        setShowCreateModal(false);
        resetForm();
    };

    const handleEditSubmit = () => {
        if (!formData.patient || !formData.doctor || !formData.date || !formData.time) {
            showToast.error('Por favor completa todos los campos obligatorios');
            return;
        }

        showToast.success(`Cita actualizada exitosamente`);
        setShowEditModal(false);
        resetForm();
    };

    const resetForm = () => {
        setFormData({
            patient: null,
            doctor: null,
            date: null,
            time: null,
            reason: '',
            notes: '',
        });
        setSelectedAppointment(null);
    };

    // ✅ FIXED: Renderizar el formulario directamente
    const renderAppointmentForm = () => (
        <FormGroup>
            <Select
                label="Paciente"
                value={formData.patient}
                onChange={(patient) => setFormData({ ...formData, patient })}
                options={patients}
                displayValue={(opt) => opt?.name}
                required
            />

            <Select
                label="Médico"
                value={formData.doctor}
                onChange={(doctor) => setFormData({ ...formData, doctor })}
                options={doctors}
                displayValue={(opt) => opt ? `${opt.name} - ${opt.specialty}` : ''}
                required
            />

            <DatePicker
                label="Fecha"
                value={formData.date}
                onChange={(date) => setFormData({ ...formData, date })}
                minDate={new Date()}
                required
            />

            <Select
                label="Hora"
                value={formData.time}
                onChange={(time) => setFormData({ ...formData, time })}
                options={timeSlots}
                displayValue={(opt) => opt?.name}
                required
            />

            <Input
                label="Motivo de Consulta"
                value={formData.reason}
                onChange={(e) => setFormData({ ...formData, reason: e.target.value })}
                placeholder="Ej: Control de rutina, dolor de cabeza"
            />

            <Input
                label="Notas Internas"
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                placeholder="Notas adicionales sobre la cita"
            />
        </FormGroup>
    );

    return (
        <div>
            <PageHeader
                title="Gestión de Citas"
                subtitle="Administra todas las citas médicas"
                actions={
                    <div className="flex gap-2">
                        <SecondaryButton icon={<Filter className="w-4 h-4" />}>
                            Filtrar
                        </SecondaryButton>
                        <PrimaryButton
                            icon={<Plus className="w-4 h-4" />}
                            onClick={() => setShowCreateModal(true)}
                        >
                            Nueva Cita
                        </PrimaryButton>
                    </div>
                }
            />

            <div className="card">
                <DataTable data={appointments} columns={columns} pageSize={10} />
            </div>

            {/* Create Modal */}
            <FormModal
                isOpen={showCreateModal}
                onClose={() => {
                    setShowCreateModal(false);
                    resetForm();
                }}
                onSubmit={handleCreateSubmit}
                title="Crear Nueva Cita"
                submitText="Crear Cita"
                size="md"
            >
                {renderAppointmentForm()}
            </FormModal>

            {/* Edit Modal */}
            <FormModal
                isOpen={showEditModal}
                onClose={() => {
                    setShowEditModal(false);
                    resetForm();
                }}
                onSubmit={handleEditSubmit}
                title="Editar Cita"
                submitText="Guardar Cambios"
                size="md"
            >
                {renderAppointmentForm()}
            </FormModal>

            {/* Cancel Confirmation */}
            <ConfirmModal
                isOpen={showCancelModal}
                onClose={() => {
                    setShowCancelModal(false);
                    setSelectedAppointment(null);
                }}
                onConfirm={handleCancel}
                title="¿Cancelar cita?"
                message={`¿Estás seguro de cancelar la cita con ${selectedAppointment?.patientName}? Esta acción no se puede deshacer.`}
                confirmText="Cancelar Cita"
                variant="warning"
            />
        </div>
    );
}
