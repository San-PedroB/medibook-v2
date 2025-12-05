export default function IconButton({
    icon,
    onClick,
    variant = "primary",
    size = "md",
    disabled = false,
    tooltip = "",
    className = "",
    ...props
}) {
    const variantClasses = {
        primary: 'bg-blue-500 hover:bg-blue-600',
        danger: 'bg-red-500 hover:bg-red-600',
        success: 'bg-green-500 hover:bg-green-600',
        info: 'bg-cyan-500 hover:bg-cyan-600',
        secondary: 'bg-gray-500 hover:bg-gray-600',
    };
    const sizeClasses = {
        sm: 'w-8 h-8 text-sm',
        md: 'w-10 h-10 text-base',
        lg: 'w-12 h-12 text-xl',
    };
    return (
        <button
            onClick={onClick}
            disabled={disabled}
            title={tooltip}
            className={`
        btn-icon
        ${variantClasses[variant]}
        ${sizeClasses[size]}
        ${className}
      `}
            {...props}
        >
            {icon}
        </button>
    );
}