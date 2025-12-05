import { Loader2 } from 'lucide-react';
export default function PrimaryButton({
    children,
    onClick,
    type = "button",
    variant = "primary",
    size = "md",
    disabled = false,
    loading = false,
    icon = null,
    className = "",
    ...props
}) {
    const variantClasses = {
        primary: 'btn-primary',
        success: 'btn-success',
        outline: 'btn-primary-outline',
    };
    const sizeClasses = {
        sm: 'btn-sm',
        md: 'btn-md',
        lg: 'btn-lg',
    };
    return (
        <button
            type={type}
            onClick={onClick}
            disabled={disabled || loading}
            className={`
        ${variantClasses[variant]}
        ${sizeClasses[size]}
        inline-flex items-center gap-2
        ${className}
      `}
            {...props}
        >
            {loading ? (
                <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Cargando...
                </>
            ) : (
                <>
                    {icon}
                    {children}
                </>
            )}
        </button>
    );
}