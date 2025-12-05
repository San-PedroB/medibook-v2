import { AlertTriangle } from 'lucide-react';
import Modal from './Modal';
import PrimaryButton from '../buttons/PrimaryButton';
import SecondaryButton from '../buttons/SecondaryButton';

export default function ConfirmModal({
    isOpen,
    onClose,
    onConfirm,
    title = '¿Estás seguro?',
    message,
    confirmText = 'Confirmar',
    cancelText = 'Cancelar',
    variant = 'danger', // danger, warning, info
    loading = false,
}) {
    const variantStyles = {
        danger: 'text-red-600',
        warning: 'text-yellow-600',
        info: 'text-blue-600',
    };

    const handleConfirm = () => {
        onConfirm();
        if (!loading) {
            onClose();
        }
    };

    return (
        <Modal isOpen={isOpen} onClose={onClose} size="sm" showCloseButton={false}>
            <div className="text-center">
                {/* Icon */}
                <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-red-100 mb-4">
                    <AlertTriangle className={`h-6 w-6 ${variantStyles[variant]}`} />
                </div>

                {/* Title */}
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{title}</h3>

                {/* Message */}
                {message && <p className="text-sm text-gray-600 mb-6">{message}</p>}

                {/* Actions */}
                <div className="flex gap-3 justify-center">
                    <SecondaryButton onClick={onClose} disabled={loading}>
                        {cancelText}
                    </SecondaryButton>
                    <PrimaryButton
                        onClick={handleConfirm}
                        variant={variant === 'danger' ? 'danger' : 'primary'}
                        loading={loading}
                    >
                        {confirmText}
                    </PrimaryButton>
                </div>
            </div>
        </Modal>
    );
}
