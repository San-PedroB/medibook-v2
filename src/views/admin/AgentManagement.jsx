import { useState } from 'react';
import { Plus } from 'lucide-react';
import PageHeader from '../../components/layout/PageHeader';
import PageContainer from '../../components/layout/PageContainer';
import DataTable from '../../components/tables/DataTable';
import TableActions from '../../components/tables/TableActions';
import PrimaryButton from '../../components/buttons/PrimaryButton';
import FormModal from '../../components/modals/FormModal';
import ConfirmModal from '../../components/modals/ConfirmModal';
import AgentDetailsModal from '../../components/agent/AgentDetailsModal';
import AgentForm from '../../components/agent/AgentForm';
import StatusBadge from '../../components/data-display/StatusBadge';
import { showToast } from '../../components/feedback/Toast';
import { isValidRut, cleanRut } from '../../utils/rutUtils';
import { useAgents } from '../../hooks/useAgents';

export default function AgentManagement() {
    // ✅ NUEVO: Conectar con Firebase
    const { agents, loading, createAgent, updateAgent, deleteAgent, changeAgentPassword } = useAgents();

    const [showCreateModal, setShowCreateModal] = useState(false);
    const [showDetailsModal, setShowDetailsModal] = useState(false);
    const [isEditMode, setIsEditMode] = useState(false);
    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [selectedAgent, setSelectedAgent] = useState(null);
    const [formData, setFormData] = useState({
        firstName: '',
        lastNameP: '',
        lastNameM: '',
        rut: '',
        phone: '',
        email: '',
        password: '',
        confirmPassword: '',
    });
    const [errors, setErrors] = useState({});


    const columns = [
        {
            accessorKey: 'firstName',
            header: 'Nombre',
            cell: ({ row }) => {
                const { firstName, lastNameP, lastNameM } = row.original;
                return `${firstName || ''} ${lastNameP || ''} ${lastNameM || ''}`.trim();
            },
        },
        {
            accessorKey: 'email',
            header: 'Email',
        },
        {
            accessorKey: 'isOnline',
            header: 'Estado',
            cell: ({ row }) => {
                const isOnline = row.original.isOnline;
                return (
                    <StatusBadge
                        status={isOnline ? 'active' : 'inactive'}
                        customLabels={{
                            active: 'En línea',
                            inactive: 'Desconectado'
                        }}
                    />
                );
            },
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

    const handleView = (agent) => {
        setSelectedAgent(agent);
        loadAgentDataToForm(agent);
        setIsEditMode(false);
        setShowDetailsModal(true);
    };

    const handleEdit = (agent) => {
        setSelectedAgent(agent);
        loadAgentDataToForm(agent);
        setIsEditMode(true);
        setShowDetailsModal(true);
    };

    const toggleEditMode = () => {
        if (isEditMode) {
            // Cancelar edición: recargar datos originales
            loadAgentDataToForm(selectedAgent);
            setErrors({});
        }
        setIsEditMode(!isEditMode);
    };

    const loadAgentDataToForm = (agent) => {
        setFormData({
            firstName: agent.firstName || '',
            lastNameP: agent.lastNameP || '',
            lastNameM: agent.lastNameM || '',
            rut: agent.rut ? cleanRut(agent.rut) : '',
            phone: agent.phone || '',
            email: agent.email || '',
            password: '',
            confirmPassword: '',
        });
    };

    const handleDeleteClick = (agent) => {
        setSelectedAgent(agent);
        setShowDeleteModal(true);
    };

    const handleDelete = async () => {
        try {
            await deleteAgent(selectedAgent.id);
            setShowDeleteModal(false);
            setSelectedAgent(null);
        } catch (error) {
            // El error ya se maneja en el hook con toast
        }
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

        // Validación de RUT estandarizada
        if (!formData.rut.trim()) {
            newErrors.rut = 'El RUT es obligatorio';
        } else if (!isValidRut(formData.rut)) {
            newErrors.rut = 'RUT inválido';
        }

        if (!formData.phone) {
            newErrors.phone = 'El teléfono es obligatorio';
        }

        if (!formData.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            newErrors.email = 'Email inválido';
        }

        // Validación de contraseña mejorada
        if (!isEditMode && !formData.password) {
            newErrors.password = 'La contraseña es obligatoria';
        } else if (formData.password && formData.password.length > 0 && formData.password.length < 6) {
            newErrors.password = 'La contraseña debe tener al menos 6 caracteres';
        }

        // ✅ NUEVO: Validar que las contraseñas coincidan
        if (!isEditMode && formData.password && formData.password !== formData.confirmPassword) {
            newErrors.confirmPassword = 'Las contraseñas no coinciden';
        } else if (isEditMode && formData.password && formData.password !== formData.confirmPassword) {
            newErrors.confirmPassword = 'Las contraseñas no coinciden';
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
            // ✅ NUEVO: Llamar a Firebase
            await createAgent({
                firstName: formData.firstName,
                lastNameP: formData.lastNameP,
                lastNameM: formData.lastNameM,
                rut: cleanRut(formData.rut), // ✅ Limpiar RUT antes de guardar
                phone: formData.phone,
                email: formData.email,
                password: formData.password
            });

            showToast.success('Agente creado exitosamente');
            setShowCreateModal(false);
            resetForm();
        } catch (error) {
            showToast.error(error.message || 'Error al crear agente');
        }
    };

    const handleEditSubmit = async () => {
        if (!validateForm()) {
            showToast.error('Por favor corrige los errores del formulario');
            return;
        }

        try {
            // ✅ Actualizar agente
            await updateAgent(selectedAgent.id, {
                firstName: formData.firstName,
                lastNameP: formData.lastNameP,
                lastNameM: formData.lastNameM,
                rut: cleanRut(formData.rut),
                phone: formData.phone,
                email: formData.email
            });

            // Si hay nueva contraseña, actualizarla
            if (formData.password) {
                await changeAgentPassword(selectedAgent.id, formData.password);
            }

            // Actualizar el agente seleccionado con los nuevos datos
            setSelectedAgent({
                ...selectedAgent,
                firstName: formData.firstName,
                lastNameP: formData.lastNameP,
                lastNameM: formData.lastNameM,
                rut: cleanRut(formData.rut),
                phone: formData.phone,
                email: formData.email
            });

            showToast.success('Agente actualizado exitosamente');
            setIsEditMode(false); // Volver a modo lectura
            setErrors({});
        } catch (error) {
            showToast.error(error.message || 'Error al actualizar agente');
        }
    };

    const resetForm = () => {
        setFormData({
            firstName: '',
            lastNameP: '',
            lastNameM: '',
            rut: '',
            phone: '',
            email: '',
            password: '',
            confirmPassword: '',
        });
        setErrors({});
        setSelectedAgent(null);
    };


    return (
        <PageContainer
            header={
                <PageHeader
                    title="Gestión de Agentes"
                    subtitle="Administra los agentes operadores de la empresa"
                    actions={
                        <PrimaryButton
                            icon={<Plus className="w-4 h-4" />}
                            onClick={() => setShowCreateModal(true)}
                        >
                            Nuevo Agente
                        </PrimaryButton>
                    }
                />
            }
        >
            <div className="card overflow-x-auto">
                <DataTable data={agents} columns={columns} pageSize={10} />
            </div>

            {/* Create Modal */}
            <FormModal
                isOpen={showCreateModal}
                onClose={() => {
                    setShowCreateModal(false);
                    resetForm();
                }}
                onSubmit={handleCreateSubmit}
                title="Crear Nuevo Agente"
                submitText="Crear Agente"
                size="md"
            >
                <AgentForm
                    formData={formData}
                    setFormData={setFormData}
                    errors={errors}
                    showPasswordFields={true}
                />
            </FormModal>

            {/* Details/Edit Modal Unificado */}
            {selectedAgent && (
                <AgentDetailsModal
                    isOpen={showDetailsModal}
                    onClose={() => {
                        setShowDetailsModal(false);
                        setIsEditMode(false);
                        setSelectedAgent(null);
                        resetForm();
                    }}
                    agent={selectedAgent}
                    isEditMode={isEditMode}
                    onToggleEdit={toggleEditMode}
                    onSave={handleEditSubmit}
                    formData={formData}
                    setFormData={setFormData}
                    errors={errors}
                />
            )}

            {/* Delete Confirmation */}
            <ConfirmModal
                isOpen={showDeleteModal}
                onClose={() => {
                    setShowDeleteModal(false);
                    setSelectedAgent(null);
                }}
                onConfirm={handleDelete}
                title="¿Eliminar agente?"
                message={`¿Estás seguro de eliminar a ${selectedAgent?.firstName} ${selectedAgent?.lastNameP}? Esta acción no se puede deshacer y el agente perderá acceso al sistema.`}
                confirmText="Eliminar"
                variant="danger"
            />
        </PageContainer>
    );
}
