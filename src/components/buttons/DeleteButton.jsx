import { Trash2, Loader2 } from 'lucide-react';
import { useState } from 'react';
export default function DeleteButton({
    onClick,
    children = "Eliminar",
    size = "sm",
    disabled = false,
    loading = false,
    confirmText = "¿Estás seguro de eliminar este elemento?",
    className = "",
    ...props
}) {
    const [showConfirm, setShowConfirm] = useState(false);
    const handleClick = () => {
        if (confirmText) {
            if (window.confirm(confirmText)) {
                onClick();
            }
        } else {
            onClick();
        }
    };
    const sizeClasses = {
        sm: 'btn-sm',
        md: 'btn-md',
        lg: 'btn-lg',
    };
    return (
        <button
            onClick={handleClick}
            disabled={disabled || loading}
            className={`btn-delete ${sizeClasses[size]} inline-flex items-center gap-2 ${className}`}
            {...props}
        >
            {loading ? (
                <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Eliminando...
                </>
            ) : (
                <>
                    <Trash2 className="w-4 h-4" />
                    {children}
                </>
            )}
        </button>
    );
}