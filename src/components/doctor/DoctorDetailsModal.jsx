import Modal from '../modals/Modal';
import PrimaryButton from '../buttons/PrimaryButton';
import SecondaryButton from '../buttons/SecondaryButton';
import DoctorDetails from './DoctorDetails';
import DoctorForm from './DoctorForm';

export default function DoctorDetailsModal({
    isOpen,
    onClose,
    doctor,
    isEditMode,
    onToggleEdit,
    onSave,
    formData,
    setFormData,
    errors,
    availableSpecialties,
    comunasRM,
    loading = false
}) {
    return (
        <Modal
            isOpen={isOpen}
            onClose={onClose}
            title={isEditMode ? 'Editar Médico' : 'Detalles del Médico'}
            size="lg"
        >
            {/* Contenido del Modal */}
            <div className="mb-6">
                {isEditMode ? (
                    <DoctorForm
                        formData={formData}
                        setFormData={setFormData}
                        errors={errors}
                        availableSpecialties={availableSpecialties}
                        comunasRM={comunasRM}
                    />
                ) : (
                    <DoctorDetails doctor={doctor} />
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
