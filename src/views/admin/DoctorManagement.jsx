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
import SearchInput from '../../components/forms/SearchInput';
import FormGroup from '../../components/forms/FormGroup';
import { showToast } from '../../components/feedback/Toast';
import { isValidRut } from '../../utils/rutUtils';
import { comunasRM } from '../../utils/comunasRM';

export default function DoctorManagement() {
    const [showCreateModal, setShowCreateModal] = useState(false);
    const [showEditModal, setShowEditModal] = useState(false);
    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [selectedDoctor, setSelectedDoctor] = useState(null);
    const [formData, setFormData] = useState({
        firstName: '',
        lastNameP: '',
        lastNameM: '',
        rut: '',
        phone: '',
        email: '',
        specialties: [],
        address: {
            street: '',
            number: '',
            apartment: '',
            comuna: null,
        },
    });
    const [errors, setErrors] = useState({});

    // Datos de ejemplo - en producción vendrían de Firebase
    const doctors = [
        { id: 1, name: 'María González', rut: '12.345.678-9', phone: '+56 9 8888 7777', email: 'maria.g@hospital.cl', specialties: 'Cardiología' },
        { id: 2, name: 'Carlos Rojas', rut: '98.765.432-1', phone: '+56 9 7777 6666', email: 'carlos.r@hospital.cl', specialties: 'Pediatría' },
        { id: 3, name: 'Laura Martínez', rut: '11.222.333-4', phone: '+56 9 6666 5555', email: 'laura.m@hospital.cl', specialties: 'Traumatología' },
        { id: 4, name: 'Pedro Sánchez', rut: '55.666.777-8', phone: '+56 9 5555 4444', email: 'pedro.s@hospital.cl', specialties: 'Dermatología' },
        { id: 5, name: 'Ana Fernández', rut: '22.333.444-5', phone: '+56 9 4444 3333', email: 'ana.f@hospital.cl', specialties: 'Oftalmología / Neurología' },
    ];

    const availableSpecialties = [
        { id: 1, name: 'Cardiología' },
        { id: 2, name: 'Pediatría' },
        { id: 3, name: 'Traumatología' },
        { id: 4, name: 'Dermatología' },
        { id: 5, name: 'Oftalmología' },
        { id: 6, name: 'Neurología' },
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
            accessorKey: 'phone',
            header: 'Teléfono',
        },
        {
            accessorKey: 'email',
            header: 'Email',
        },
        {
            accessorKey: 'specialties',
            header: 'Especialidades',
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

    const handleView = (doctor) => {
        showToast.success(`Ver detalles de Dr. ${doctor.name}`);
    };

    const handleEdit = (doctor) => {
        setSelectedDoctor(doctor);
        setFormData({
            firstName: doctor.name.split(' ')[0],
            lastNameP: doctor.name.split(' ')[1] || '',
            lastNameM: doctor.name.split(' ')[2] || '',
            rut: doctor.rut,
            phone: doctor.phone,
            email: doctor.email,
            specialties: doctor.specialties.split(' / ').map(s =>
                availableSpecialties.find(spec => spec.name === s.trim())
            ).filter(Boolean),
            address: {
                street: '',
                number: '',
                apartment: '',
                comuna: null,
            },
        });
        setShowEditModal(true);
    };

    const handleDeleteClick = (doctor) => {
        setSelectedDoctor(doctor);
        setShowDeleteModal(true);
    };

    const handleDelete = () => {
        showToast.success(`Dr. ${selectedDoctor.name} eliminado`);
        setShowDeleteModal(false);
        setSelectedDoctor(null);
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

        if (!formData.specialties || formData.specialties.length === 0) {
            newErrors.specialties = 'Debe seleccionar al menos una especialidad';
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

        showToast.success('Médico creado exitosamente');
        setShowCreateModal(false);
        resetForm();
    };

    const handleEditSubmit = () => {
        if (!validateForm()) {
            showToast.error('Por favor corrige los errores del formulario');
            return;
        }

        showToast.success(`Dr. ${selectedDoctor.name} actualizado`);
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
            email: '',
            specialties: [],
            address: {
                street: '',
                number: '',
                apartment: '',
                comuna: null,
            },
        });
        setErrors({});
        setSelectedDoctor(null);
    };

    // ✅ FIXED: Renderizar el formulario directamente
    const renderDoctorForm = () => (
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

            {/* Especialidades */}
            <SearchInput
                label="Especialidades"
                value={formData.specialties}
                onChange={(specialties) => setFormData({ ...formData, specialties })}
                options={availableSpecialties}
                displayValue={(opt) => opt?.name}
                multiple
                error={errors.specialties}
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
        </FormGroup>
    );

    return (
        <div>
            <PageHeader
                title="Gestión de Médicos"
                subtitle="Administra los médicos y sus especialidades"
                actions={
                    <PrimaryButton
                        icon={<Plus className="w-4 h-4" />}
                        onClick={() => setShowCreateModal(true)}
                    >
                        Nuevo Médico
                    </PrimaryButton>
                }
            />

            <div className="card">
                <DataTable data={doctors} columns={columns} pageSize={10} />
            </div>

            {/* Create Modal */}
            <FormModal
                isOpen={showCreateModal}
                onClose={() => {
                    setShowCreateModal(false);
                    resetForm();
                }}
                onSubmit={handleCreateSubmit}
                title="Crear Nuevo Médico"
                submitText="Crear Médico"
                size="lg"
            >
                {renderDoctorForm()}
            </FormModal>

            {/* Edit Modal */}
            <FormModal
                isOpen={showEditModal}
                onClose={() => {
                    setShowEditModal(false);
                    resetForm();
                }}
                onSubmit={handleEditSubmit}
                title="Editar Médico"
                submitText="Guardar Cambios"
                size="lg"
            >
                {renderDoctorForm()}
            </FormModal>

            {/* Delete Confirmation */}
            <ConfirmModal
                isOpen={showDeleteModal}
                onClose={() => {
                    setShowDeleteModal(false);
                    setSelectedDoctor(null);
                }}
                onConfirm={handleDelete}
                title="¿Eliminar médico?"
                message={`¿Estás seguro de eliminar a Dr. ${selectedDoctor?.name}? Esta acción no se puede deshacer.`}
                confirmText="Eliminar"
                variant="danger"
            />
        </div>
    );
}
