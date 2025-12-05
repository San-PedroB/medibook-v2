import { useState } from 'react';
import { Plus } from 'lucide-react';
import PageHeader from '../../components/layout/PageHeader';
import DataTable from '../../components/tables/DataTable';
import TableActions from '../../components/tables/TableActions';
import PrimaryButton from '../../components/buttons/PrimaryButton';
import FormModal from '../../components/modals/FormModal';
import ConfirmModal from '../../components/modals/ConfirmModal';
import Input from '../../components/forms/Input';
import RutInput from '../../components/forms/RutInput';
import PhoneInput from '../../components/forms/PhoneInput';
import DatePicker from '../../components/forms/DatePicker';
import Select from '../../components/forms/Select';
import FormGroup from '../../components/forms/FormGroup';
import { showToast } from '../../components/feedback/Toast';
import { isValidRut } from '../../utils/rutUtils';
import { comunasRM } from '../../utils/comunasRM';
import { previsionTypes } from '../../utils/previsionTypes';

export default function PatientManagement() {
    const [showCreateModal, setShowCreateModal] = useState(false);
    const [showEditModal, setShowEditModal] = useState(false);
    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [selectedPatient, setSelectedPatient] = useState(null);
    const [formData, setFormData] = useState({
        firstName: '',
        lastNameP: '',
        lastNameM: '',
        rut: '',
        phone: '',
        birthDate: null,
        gender: null,
        email: '',
        previsionType: null,
        address: {
            street: '',
            number: '',
            apartment: '',
            comuna: null,
        },
        emergencyPhone: '',
        allergies: '',
    });
    const [errors, setErrors] = useState({});

    // Datos de ejemplo - en producción vendrían de Firebase
    const patients = [
        { id: 1, name: 'Juan Pérez', rut: '12.345.678-9', phone: '+56 9 8888 7777', email: 'juan@example.com', age: 45 },
        { id: 2, name: 'María González', rut: '98.765.432-1', phone: '+56 9 7777 6666', email: 'maria@example.com', age: 32 },
        { id: 3, name: 'Carlos Rojas', rut: '11.222.333-4', phone: '+56 9 6666 5555', email: 'carlos@example.com', age: 28 },
        { id: 4, name: 'Ana Silva', rut: '55.666.777-8', phone: '+56 9 5555 4444', email: 'ana@example.com', age: 51 },
        { id: 5, name: 'Pedro López', rut: '22.333.444-5', phone: '+56 9 4444 3333', email: 'pedro@example.com', age: 39 },
    ];

    const genders = [
        { id: 'M', name: 'Masculino' },
        { id: 'F', name: 'Femenino' },
        { id: 'O', name: 'Otro' },
    ];

    const columns = [
        {
            accessorKey: 'name',
            header: 'Nombre',
        },
        {
            accessorKey: 'rut',
            header: 'RUT',
        },
        {
            accessorKey: 'age',
            header: 'Edad',
        },
        {
            accessorKey: 'phone',
            header: 'Teléfono',
        },
        {
            accessorKey: 'email',
            header: 'Email',
        },
        {
            id: 'actions',
            header: 'Acciones',
            cell: ({ row }) => (
                <TableActions
                    onView={() => handleView(row.original)}
                    onEdit={() => handleEdit(row.original)}
                    onDelete={() => handleDeleteClick(row.original)}
                />
            ),
        },
    ];

    const handleView = (patient) => {
        showToast.success(`Ver detalles de ${patient.name}`);
    };

    const handleEdit = (patient) => {
        setSelectedPatient(patient);
        setFormData({
            firstName: patient.name.split(' ')[0],
            lastNameP: patient.name.split(' ')[1] || '',
            lastNameM: patient.name.split(' ')[2] || '',
            rut: patient.rut,
            phone: patient.phone,
            birthDate: null,
            gender: null,
            email: patient.email,
            previsionType: null,
            address: {
                street: '',
                number: '',
                apartment: '',
                comuna: null,
            },
            emergencyPhone: '',
            allergies: '',
        });
        setShowEditModal(true);
    };

    const handleDeleteClick = (patient) => {
        setSelectedPatient(patient);
        setShowDeleteModal(true);
    };

    const handleDelete = () => {
        showToast.success(`Paciente ${selectedPatient.name} eliminado`);
        setShowDeleteModal(false);
        setSelectedPatient(null);
    };

    const validateForm = () => {
        const newErrors = {};

        if (!formData.firstName.trim()) {
            newErrors.firstName = 'El nombre es obligatorio';
        }

        if (!formData.lastNameP.trim()) {
            newErrors.lastNameP = 'El apellido paterno es obligatorio';
        }

        if (!formData.lastNameM.trim()) {
            newErrors.lastNameM = 'El apellido materno es obligatorio';
        }

        if (!formData.rut || !isValidRut(formData.rut)) {
            newErrors.rut = 'RUT inválido';
        }

        if (!formData.phone) {
            newErrors.phone = 'El teléfono es obligatorio';
        }

        if (!formData.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            newErrors.email = 'Email inválido';
        }

        if (!formData.birthDate) {
            newErrors.birthDate = 'La fecha de nacimiento es obligatoria';
        }

        if (!formData.gender) {
            newErrors.gender = 'El género es obligatorio';
        }

        if (!formData.previsionType) {
            newErrors.previsionType = 'El tipo de previsión es obligatorio';
        }

        if (!formData.address.street.trim()) {
            newErrors.addressStreet = 'La calle es obligatoria';
        }

        if (!formData.address.number.trim()) {
            newErrors.addressNumber = 'El número es obligatorio';
        }

        if (!formData.address.comuna) {
            newErrors.addressComuna = 'La comuna es obligatoria';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleCreateSubmit = () => {
        if (!validateForm()) {
            showToast.error('Por favor corrige los errores del formulario');
            return;
        }

        showToast.success('Paciente creado exitosamente');
        setShowCreateModal(false);
        resetForm();
    };

    const handleEditSubmit = () => {
        if (!validateForm()) {
            showToast.error('Por favor corrige los errores del formulario');
            return;
        }

        showToast.success(`Paciente ${selectedPatient.name} actualizado`);
        setShowEditModal(false);
        resetForm();
    };

    const resetForm = () => {
        setFormData({
            firstName: '',
            lastNameP: '',
            lastNameM: '',
            rut: '',
            phone: '',
            birthDate: null,
            gender: null,
            email: '',
            previsionType: null,
            address: {
                street: '',
                number: '',
                apartment: '',
                comuna: null,
            },
            emergencyPhone: '',
            allergies: '',
        });
        setErrors({});
        setSelectedPatient(null);
    };

    // ✅ FIXED: Renderizar el formulario directamente
    const renderPatientForm = () => (
        <FormGroup>
            {/* Información Personal */}
            <Input
                label="Nombre"
                value={formData.firstName}
                onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                placeholder="Ingrese el nombre"
                error={errors.firstName}
                required
            />

            <Input
                label="Apellido Paterno"
                value={formData.lastNameP}
                onChange={(e) => setFormData({ ...formData, lastNameP: e.target.value })}
                placeholder="Ingrese el apellido paterno"
                error={errors.lastNameP}
                required
            />

            <Input
                label="Apellido Materno"
                value={formData.lastNameM}
                onChange={(e) => setFormData({ ...formData, lastNameM: e.target.value })}
                placeholder="Ingrese el apellido materno"
                error={errors.lastNameM}
                required
            />

            <RutInput
                label="RUT"
                value={formData.rut}
                onChange={(e) => setFormData({ ...formData, rut: e.target.value })}
                error={errors.rut}
                required
            />

            <DatePicker
                label="Fecha de Nacimiento"
                value={formData.birthDate}
                onChange={(date) => setFormData({ ...formData, birthDate: date })}
                maxDate={new Date()}
                error={errors.birthDate}
                required
            />

            <Select
                label="Género"
                value={formData.gender}
                onChange={(gender) => setFormData({ ...formData, gender })}
                options={genders}
                displayValue={(opt) => opt?.name}
                error={errors.gender}
                required
            />

            {/* Contacto */}
            <PhoneInput
                label="Teléfono"
                value={formData.phone}
                onChange={(phone) => setFormData({ ...formData, phone })}
                error={errors.phone}
                required
            />

            <Input
                label="Email"
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="correo@ejemplo.com"
                error={errors.email}
                required
            />

            <PhoneInput
                label="Teléfono de Emergencia"
                value={formData.emergencyPhone}
                onChange={(emergencyPhone) => setFormData({ ...formData, emergencyPhone })}
                error={errors.emergencyPhone}
            />

            {/* Previsión */}
            <Select
                label="Tipo de Previsión"
                value={formData.previsionType}
                onChange={(previsionType) => setFormData({ ...formData, previsionType })}
                options={previsionTypes}
                displayValue={(opt) => opt?.name}
                error={errors.previsionType}
                required
            />

            {/* Dirección */}
            <Input
                label="Calle"
                value={formData.address.street}
                onChange={(e) => setFormData({
                    ...formData,
                    address: { ...formData.address, street: e.target.value }
                })}
                placeholder="Ej: Av. Providencia"
                error={errors.addressStreet}
                required
            />

            <Input
                label="Número"
                value={formData.address.number}
                onChange={(e) => setFormData({
                    ...formData,
                    address: { ...formData.address, number: e.target.value }
                })}
                placeholder="Ej: 1234"
                error={errors.addressNumber}
                required
            />

            <Input
                label="Depto/Casa"
                value={formData.address.apartment}
                onChange={(e) => setFormData({
                    ...formData,
                    address: { ...formData.address, apartment: e.target.value }
                })}
                placeholder="Ej: Depto 501"
                error={errors.addressApartment}
            />

            <Select
                label="Comuna"
                value={formData.address.comuna}
                onChange={(comuna) => setFormData({
                    ...formData,
                    address: { ...formData.address, comuna }
                })}
                options={comunasRM}
                displayValue={(opt) => opt?.name}
                error={errors.addressComuna}
                required
            />

            {/* Información Médica */}
            <Input
                label="Alergias"
                value={formData.allergies}
                onChange={(e) => setFormData({ ...formData, allergies: e.target.value })}
                placeholder="Ej: Penicilina, Polen"
                error={errors.allergies}
            />
        </FormGroup>
    );

    return (
        <div>
            <PageHeader
                title="Gestión de Pacientes"
                subtitle="Administra los pacientes de la empresa"
                actions={
                    <PrimaryButton
                        icon={<Plus className="w-4 h-4" />}
                        onClick={() => setShowCreateModal(true)}
                    >
                        Nuevo Paciente
                    </PrimaryButton>
                }
            />

            <div className="card">
                <DataTable data={patients} columns={columns} pageSize={10} />
            </div>

            {/* Create Modal */}
            <FormModal
                isOpen={showCreateModal}
                onClose={() => {
                    setShowCreateModal(false);
                    resetForm();
                }}
                onSubmit={handleCreateSubmit}
                title="Crear Nuevo Paciente"
                submitText="Crear Paciente"
                size="lg"
            >
                {renderPatientForm()}
            </FormModal>

            {/* Edit Modal */}
            <FormModal
                isOpen={showEditModal}
                onClose={() => {
                    setShowEditModal(false);
                    resetForm();
                }}
                onSubmit={handleEditSubmit}
                title="Editar Paciente"
                submitText="Guardar Cambios"
                size="lg"
            >
                {renderPatientForm()}
            </FormModal>

            {/* Delete Confirmation */}
            <ConfirmModal
                isOpen={showDeleteModal}
                onClose={() => {
                    setShowDeleteModal(false);
                    setSelectedPatient(null);
                }}
                onConfirm={handleDelete}
                title="¿Eliminar paciente?"
                message={`¿Estás seguro de eliminar a ${selectedPatient?.name}? Esta acción no se puede deshacer.`}
                confirmText="Eliminar"
                variant="danger"
            />
        </div>
    );
}
