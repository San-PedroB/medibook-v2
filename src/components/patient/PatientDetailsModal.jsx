import Modal from '../modals/Modal';
import PrimaryButton from '../buttons/PrimaryButton';
import SecondaryButton from '../buttons/SecondaryButton';
import PatientDetails from './PatientDetails';
import PatientForm from './PatientForm';

export default function PatientDetailsModal({
    isOpen,
    onClose,
    patient,
    isEditMode,
    onToggleEdit,
    onSave,
    formData,
    setFormData,
    errors,
    genders,
    previsionTypes,
    comunasRM,
    loading = false
}) {
    return (
        <Modal
            isOpen={isOpen}
            onClose={onClose}
            title={isEditMode ? 'Editar Paciente' : 'Detalles del Paciente'}
            size="lg"
        >
            {/* Contenido del Modal */}
            <div className="mb-6">
                {isEditMode ? (
                    <PatientForm
                        formData={formData}
                        setFormData={setFormData}
                        errors={errors}
                        genders={genders}
                        previsionTypes={previsionTypes}
                        comunasRM={comunasRM}
                    />
                ) : (
                    <PatientDetails patient={patient} />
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
