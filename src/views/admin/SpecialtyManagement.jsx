import { useState } from 'react';
import { Plus } from 'lucide-react';
import PageHeader from '../../components/layout/PageHeader';
import DataTable from '../../components/tables/DataTable';
import TableActions from '../../components/tables/TableActions';
import PrimaryButton from '../../components/buttons/PrimaryButton';
import FormModal from '../../components/modals/FormModal';
import ConfirmModal from '../../components/modals/ConfirmModal';
import Input from '../../components/forms/Input';
import FormGroup from '../../components/forms/FormGroup';
import { showToast } from '../../components/feedback/Toast';

export default function SpecialtyManagement() {
    const [showCreateModal, setShowCreateModal] = useState(false);
    const [showEditModal, setShowEditModal] = useState(false);
    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [selectedSpecialty, setSelectedSpecialty] = useState(null);
    const [formData, setFormData] = useState({
        name: '',
        description: '',
    });
    const [errors, setErrors] = useState({});

    // Datos de ejemplo - en producción vendrían de Firebase
    const specialties = [
        { id: 1, name: 'Cardiología', description: 'Especialidad médica que se encarga del estudio, diagnóstico y tratamiento de las enfermedades del corazón', doctorCount: 5 },
        { id: 2, name: 'Pediatría', description: 'Rama de la medicina que se especializa en la salud y las enfermedades de los niños', doctorCount: 3 },
        { id: 3, name: 'Traumatología', description: 'Especialidad médica que se dedica al estudio de las lesiones del aparato locomotor', doctorCount: 4 },
        { id: 4, name: 'Dermatología', description: 'Especialidad médica que se ocupa del conocimiento y estudio de la piel humana', doctorCount: 2 },
        { id: 5, name: 'Oftalmología', description: 'Especialidad médica que estudia las enfermedades de ojo y su tratamiento', doctorCount: 3 },
        { id: 6, name: 'Neurología', description: 'Especialidad médica que trata los trastornos del sistema nervioso', doctorCount: 2 },
        { id: 7, name: 'Ginecología', description: 'Especialidad médica que trata las enfermedades del sistema reproductor femenino', doctorCount: 4 },
        { id: 8, name: 'Psiquiatría', description: 'Especialidad de la medicina dedicada al estudio y tratamiento de las enfermedades mentales', doctorCount: 1 },
    ];

    const columns = [
        {
            accessorKey: 'name',
            header: 'Nombre',
        },
        {
            accessorKey: 'description',
            header: 'Descripción',
            cell: ({ row }) => (
                <span className="text-sm text-gray-600 line-clamp-2">
                    {row.original.description}
                </span>
            ),
        },
        {
            accessorKey: 'doctorCount',
            header: 'Médicos',
            cell: ({ row }) => (
                <span className="inline-flex px-2 py-1 text-xs font-medium rounded-full bg-blue-100 text-blue-800">
                    {row.original.doctorCount} médicos
                </span>
            ),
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

    const handleView = (specialty) => {
        showToast.success(`Ver detalles de ${specialty.name}`);
    };

    const handleEdit = (specialty) => {
        setSelectedSpecialty(specialty);
        setFormData({
            name: specialty.name,
            description: specialty.description,
        });
        setShowEditModal(true);
    };

    const handleDeleteClick = (specialty) => {
        if (specialty.doctorCount > 0) {
            showToast.error(`No se puede eliminar ${specialty.name} porque tiene ${specialty.doctorCount} médicos asignados`);
            return;
        }
        setSelectedSpecialty(specialty);
        setShowDeleteModal(true);
    };

    const handleDelete = () => {
        showToast.success(`Especialidad ${selectedSpecialty.name} eliminada`);
        setShowDeleteModal(false);
        setSelectedSpecialty(null);
    };

    const validateForm = () => {
        const newErrors = {};

        if (!formData.name.trim()) {
            newErrors.name = 'El nombre es obligatorio';
        }

        if (!formData.description.trim()) {
            newErrors.description = 'La descripción es obligatoria';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleCreateSubmit = () => {
        if (!validateForm()) {
            showToast.error('Por favor corrige los errores del formulario');
            return;
        }

        showToast.success('Especialidad creada exitosamente');
        setShowCreateModal(false);
        resetForm();
    };

    const handleEditSubmit = () => {
        if (!validateForm()) {
            showToast.error('Por favor corrige los errores del formulario');
            return;
        }

        showToast.success(`Especialidad ${selectedSpecialty.name} actualizada`);
        setShowEditModal(false);
        resetForm();
    };

    const resetForm = () => {
        setFormData({
            name: '',
            description: '',
        });
        setErrors({});
        setSelectedSpecialty(null);
    };

    // ✅ FIXED: Renderizar el formulario directamente
    const renderSpecialtyForm = () => (
        <FormGroup>
            <Input
                label="Nombre"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Ej: Cardiología"
                error={errors.name}
                required
            />

            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                    Descripción <span className="text-red-500">*</span>
                </label>
                <textarea
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    placeholder="Describe brevemente esta especialidad médica"
                    rows={4}
                    className={`form-input ${errors.description ? 'border-red-500' : ''}`}
                />
                {errors.description && (
                    <p className="form-error">{errors.description}</p>
                )}
            </div>
        </FormGroup>
    );

    return (
        <div>
            <PageHeader
                title="Gestión de Especialidades"
                subtitle="Administra las especialidades médicas de la empresa"
                actions={
                    <PrimaryButton
                        icon={<Plus className="w-4 h-4" />}
                        onClick={() => setShowCreateModal(true)}
                    >
                        Nueva Especialidad
                    </PrimaryButton>
                }
            />

            <div className="card">
                <DataTable data={specialties} columns={columns} pageSize={10} />
            </div>

            {/* Create Modal */}
            <FormModal
                isOpen={showCreateModal}
                onClose={() => {
                    setShowCreateModal(false);
                    resetForm();
                }}
                onSubmit={handleCreateSubmit}
                title="Crear Nueva Especialidad"
                submitText="Crear Especialidad"
                size="md"
            >
                {renderSpecialtyForm()}
            </FormModal>

            {/* Edit Modal */}
            <FormModal
                isOpen={showEditModal}
                onClose={() => {
                    setShowEditModal(false);
                    resetForm();
                }}
                onSubmit={handleEditSubmit}
                title="Editar Especialidad"
                submitText="Guardar Cambios"
                size="md"
            >
                {renderSpecialtyForm()}
            </FormModal>

            {/* Delete Confirmation */}
            <ConfirmModal
                isOpen={showDeleteModal}
                onClose={() => {
                    setShowDeleteModal(false);
                    setSelectedSpecialty(null);
                }}
                onConfirm={handleDelete}
                title="¿Eliminar especialidad?"
                message={`¿Estás seguro de eliminar ${selectedSpecialty?.name}? Esta acción no se puede deshacer.`}
                confirmText="Eliminar"
                variant="danger"
            />
        </div>
    );
}
