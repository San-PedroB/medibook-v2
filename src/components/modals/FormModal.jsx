import Modal from './Modal';
import PrimaryButton from '../buttons/PrimaryButton';
import SecondaryButton from '../buttons/SecondaryButton';

export default function FormModal({
    isOpen,
    onClose,
    onSubmit,
    title,
    children,
    submitText = 'Guardar',
    cancelText = 'Cancelar',
    size = 'md',
    loading = false,
    submitDisabled = false,
}) {
    const handleSubmit = (e) => {
        e.preventDefault();
        onSubmit();
    };

    return (
        <Modal isOpen={isOpen} onClose={onClose} title={title} size={size}>
            <form onSubmit={handleSubmit}>
                {/* Form Content */}
                <div className="mb-6">{children}</div>

                {/* Actions */}
                <div className="flex gap-3 justify-end border-t border-gray-200 pt-4">
                    <SecondaryButton type="button" onClick={onClose} disabled={loading}>
                        {cancelText}
                    </SecondaryButton>
                    <PrimaryButton type="submit" loading={loading} disabled={submitDisabled}>
                        {submitText}
                    </PrimaryButton>
                </div>
            </form>
        </Modal>
    );
}
