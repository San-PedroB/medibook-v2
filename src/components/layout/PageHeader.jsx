export default function PageHeader({ title, subtitle, actions, breadcrumbs }) {
    return (
        <div className="mb-6">
            {/* Breadcrumbs (opcional) */}
            {breadcrumbs && (
                <nav className="flex mb-2" aria-label="Breadcrumb">
                    <ol className="inline-flex items-center space-x-1 md:space-x-3">
                        {breadcrumbs.map((crumb, index) => (
                            <li key={index} className="inline-flex items-center">
                                {index > 0 && (
                                    <span className="mx-2 text-gray-400">/</span>
                                )}
                                <span
                                    className={
                                        index === breadcrumbs.length - 1
                                            ? 'text-gray-700 font-medium'
                                            : 'text-gray-500 hover:text-gray-700'
                                    }
                                >
                                    {crumb}
                                </span>
                            </li>
                        ))}
                    </ol>
                </nav>
            )}

            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div>
                    <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
                        {title}
                    </h1>
                    {subtitle && (
                        <p className="mt-1 text-sm text-gray-600">{subtitle}</p>
                    )}
                </div>

                {/* Actions */}
                {actions && (
                    <div className="flex items-center gap-2">
                        {actions}
                    </div>
                )}
            </div>
        </div>
    );
}
