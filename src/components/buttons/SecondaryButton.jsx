export default function SecondaryButton({
    children,
    onClick,
    type = "button",
    size = "md",
    disabled = false,
    icon = null,
    className = "",
    ...props
}) {
    const sizeClasses = {
        sm: 'btn-sm',
        md: 'btn-md',
        lg: 'btn-lg',
    };
    return (
        <button
            type={type}
            onClick={onClick}
            disabled={disabled}
            className={`
        btn-secondary
        ${sizeClasses[size]}
        inline-flex items-center gap-2
        ${className}
      `}
            {...props}
        >
            {icon}
            {children}
        </button>
    );
}
