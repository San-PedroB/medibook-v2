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
import FormGroup from '../../components/forms/FormGroup';
import { showToast } from '../../components/feedback/Toast';
import { isValidRut } from '../../utils/rutUtils';
import useAgents from '../../hooks/useAgents'; // ✅ NUEVO

export default function AgentManagement() {
    // ✅ NUEVO: Conectar con Firebase
    const { agents, loading, createAgent, updateAgent, deleteAgent, changeAgentPassword } = useAgents();

    const [showCreateModal, setShowCreateModal] = useState(false);
    const [showEditModal, setShowEditModal] = useState(false);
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
        confirmPassword: '', // ✅ NUEVO
    });
    const [errors, setErrors] = useState({});

    // ✅ REMOVED: Datos de ejemplo eliminados

    const columns = [
        {
            accessorKey: 'name',
            header: 'Nombre',
        },
        {
            accessorKey: 'email',
            header: 'Email',
        },
        {
            accessorKey: 'createdAt',
            header: 'Fecha de Creación',
        },
        {
            accessorKey: 'status',
            header: 'Estado',
            cell: ({ row }) => (
                <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${row.original.status === 'Activo'
                    ? 'bg-green-100 text-green-800'
                    : 'bg-gray-100 text-gray-800'
                    }`}>
                    {row.original.status}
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

    const handleView = (agent) => {
        showToast.success(`Ver detalles de ${agent.name}`);
    };

    const handleEdit = (agent) => {
        setSelectedAgent(agent);
        setFormData({
            firstName: agent.name.split(' ')[0],
            lastNameP: agent.name.split(' ')[1] || '',
            lastNameM: agent.name.split(' ')[2] || '',
            rut: '',
            phone: '',
            email: agent.email,
            password: '',
        });
        setShowEditModal(true);
    };

    const handleDeleteClick = (agent) => {
        setSelectedAgent(agent);
        setShowDeleteModal(true);
    };

    const handleDelete = () => {
        showToast.success(`Agente ${selectedAgent.name} eliminado`);
        setShowDeleteModal(false);
        setSelectedAgent(null);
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

        // Validación de RUT mejorada
        if (!formData.rut) {
            newErrors.rut = 'El RUT es obligatorio';
        } else if (!isValidRut(formData.rut)) {
            newErrors.rut = 'RUT inválido. Verifica el dígito verificador';
        }

        if (!formData.phone) {
            newErrors.phone = 'El teléfono es obligatorio';
        }

        if (!formData.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            newErrors.email = 'Email inválido';
        }

        // Validación de contraseña mejorada
        if (!showEditModal && !formData.password) {
            newErrors.password = 'La contraseña es obligatoria';
        } else if (formData.password && formData.password.length > 0 && formData.password.length < 6) {
            newErrors.password = 'La contraseña debe tener al menos 6 caracteres';
        }

        // ✅ NUEVO: Validar que las contraseñas coincidan
        if (!showEditModal && formData.password && formData.password !== formData.confirmPassword) {
            newErrors.confirmPassword = 'Las contraseñas no coinciden';
        } else if (showEditModal && formData.password && formData.password !== formData.confirmPassword) {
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
                rut: formData.rut,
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
            // ✅ NUEVO: Actualizar agente
            await updateAgent(selectedAgent.id, {
                firstName: formData.firstName,
                lastNameP: formData.lastNameP,
                lastNameM: formData.lastNameM,
                rut: formData.rut,
                phone: formData.phone,
                email: formData.email
            });

            // Si hay nueva contraseña, actualizarla
            if (formData.password) {
                await changeAgentPassword(selectedAgent.id, formData.password);
            }

            showToast.success('Agente actualizado exitosamente');
            setShowEditModal(false);
            resetForm();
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
            confirmPassword: '', // ✅ NUEVO
        });
        setErrors({});
        setSelectedAgent(null);
    };

    // ✅ FIXED: Renderizar el formulario directamente en lugar de componente anidado
    const renderAgentForm = () => (
        <FormGroup>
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

            <Input
                label={showEditModal ? "Nueva Contraseña (opcional)" : "Contraseña"}
                type="password"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                placeholder="Mínimo 6 caracteres"
                error={errors.password}
                required={!showEditModal}
            />

            {/* ✅ NUEVO: Campo Confirmar Contraseña */}
            <Input
                label={showEditModal ? "Confirmar Nueva Contraseña" : "Confirmar Contraseña"}
                type="password"
                value={formData.confirmPassword}
                onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                placeholder="Repite la contraseña"
                error={errors.confirmPassword}
                required={!showEditModal}
            />

            {showEditModal && (
                <p className="text-sm text-gray-600">
                    Deja la contraseña vacía si no deseas cambiarla
                </p>
            )}
        </FormGroup>
    );

    return (
        <div>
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

            <div className="card">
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
                {renderAgentForm()}
            </FormModal>

            {/* Edit Modal */}
            <FormModal
                isOpen={showEditModal}
                onClose={() => {
                    setShowEditModal(false);
                    resetForm();
                }}
                onSubmit={handleEditSubmit}
                title="Editar Agente"
                submitText="Guardar Cambios"
                size="md"
            >
                {renderAgentForm()}
            </FormModal>

            {/* Delete Confirmation */}
            <ConfirmModal
                isOpen={showDeleteModal}
                onClose={() => {
                    setShowDeleteModal(false);
                    setSelectedAgent(null);
                }}
                onConfirm={handleDelete}
                title="¿Eliminar agente?"
                message={`¿Estás seguro de eliminar a ${selectedAgent?.name}? Esta acción no se puede deshacer y el agente perderá acceso al sistema.`}
                confirmText="Eliminar"
                variant="danger"
            />
        </div>
    );
}
