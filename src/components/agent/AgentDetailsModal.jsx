import Modal from '../modals/Modal';
import PrimaryButton from '../buttons/PrimaryButton';
import SecondaryButton from '../buttons/SecondaryButton';
import AgentDetails from './AgentDetails';
import AgentForm from './AgentForm';

export default function AgentDetailsModal({
    isOpen,
    onClose,
    agent,
    isEditMode,
    onToggleEdit,
    onSave,
    formData,
    setFormData,
    errors,
    loading = false
}) {
    return (
        <Modal
            isOpen={isOpen}
            onClose={onClose}
            title={isEditMode ? 'Editar Agente' : 'Detalles del Agente'}
            size="lg"
        >
            {/* Contenido del Modal */}
            <div className="mb-6">
                {isEditMode ? (
                    <AgentForm
                        formData={formData}
                        setFormData={setFormData}
                        errors={errors}
                        showPasswordFields={false}
                    />
                ) : (
                    <AgentDetails agent={agent} />
                )}
            </div>

            {/* Footer con Botones */}
            <div className="flex gap-3 justify-end border-t border-gray-200 pt-4">
                {isEditMode ? (
                    <>
                        <SecondaryButton onClick={onToggleEdit} disabled={loading}>
                            Cancelar
                        </SecondaryButton>
                        <PrimaryButton onClick={onSave} loading={loading}>
                            Guardar Cambios
                        </PrimaryButton>
                    </>
                ) : (
                    <>
                        <SecondaryButton onClick={onClose}>
                            Cerrar
                        </SecondaryButton>
                        <PrimaryButton onClick={onToggleEdit}>
                            Editar
                        </PrimaryButton>
                    </>
                )}
            </div>
        </Modal>
    );
}
