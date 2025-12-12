import { useState } from 'react';
import { Plus } from 'lucide-react';
import PageHeader from '../../components/layout/PageHeader';
import PageContainer from '../../components/layout/PageContainer';
import DataTable from '../../components/tables/DataTable';
import TableActions from '../../components/tables/TableActions';
import PrimaryButton from '../../components/buttons/PrimaryButton';
import FormModal from '../../components/modals/FormModal';
import ConfirmModal from '../../components/modals/ConfirmModal';
import Input from '../../components/forms/Input';
import FormGroup from '../../components/forms/FormGroup';
import { showToast } from '../../components/feedback/Toast';
import { useSpecialties } from '../../hooks/useSpecialties';
export default function SpecialtyManagement() {
    const { specialties, loading, createSpecialty, updateSpecialty, deleteSpecialty } = useSpecialties();

    const [showCreateModal, setShowCreateModal] = useState(false);
    const [showEditModal, setShowEditModal] = useState(false);
    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [selectedSpecialty, setSelectedSpecialty] = useState(null);
    const [formData, setFormData] = useState({
        name: '',
        description: '',
    });
    const [errors, setErrors] = useState({});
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
                    {row.original.description || '-'}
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
        setSelectedSpecialty(specialty);
        setShowDeleteModal(true);
    };
    const handleDelete = async () => {
        try {
            await deleteSpecialty(selectedSpecialty.id);
            setShowDeleteModal(false);
            setSelectedSpecialty(null);
        } catch (error) {
            // Error already shown by hook
        }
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
    const handleCreateSubmit = async () => {
        if (!validateForm()) {
            showToast.error('Por favor corrige los errores del formulario');
            return;
        }
        try {
            await createSpecialty({
                name: formData.name,
                description: formData.description
            });
            setShowCreateModal(false);
            resetForm();
        } catch (error) {
            // Error already shown by hook
        }
    };
    const handleEditSubmit = async () => {
        if (!validateForm()) {
            showToast.error('Por favor corrige los errores del formulario');
            return;
        }
        try {
            await updateSpecialty(selectedSpecialty.id, {
                name: formData.name,
                description: formData.description
            });
            setShowEditModal(false);
            resetForm();
        } catch (error) {
            // Error already shown by hook
        }
    };
    const resetForm = () => {
        setFormData({
            name: '',
            description: '',
        });
        setErrors({});
        setSelectedSpecialty(null);
    };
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
    if (loading) {
        return (
            <PageContainer
                header={
                    <PageHeader
                        title="Gestión de Especialidades"
                        subtitle="Administra las especialidades médicas de la empresa"
                    />
                }
            >
                <div className="flex items-center justify-center h-64">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500" />
                </div>
            </PageContainer>
        );
    }
    return (
        <PageContainer
            header={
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
            }
        >
            <div className="card overflow-x-auto">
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
        </PageContainer>
    );
}