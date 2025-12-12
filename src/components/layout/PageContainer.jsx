/**
 * PageContainer - Componente wrapper para vistas con header sticky
 * 
 * Este componente proporciona un layout consistente donde:
 * - El header (título, acciones, búsqueda) permanece fijo al hacer scroll
 * - El contenido principal hace scroll independiente
 * 
 * @param {ReactNode} header - Contenido del header (PageHeader, búsqueda, filtros)
 * @param {ReactNode} children - Contenido principal de la página
 */
export default function PageContainer({ header, children }) {
    return (
        <div className="flex flex-col h-full">
            {/* Header fijo */}
            {header && (
                <div className="flex-shrink-0 sticky top-0 bg-gray-50 z-10 pb-4">
                    {header}
                </div>
            )}

            {/* Contenido con scroll */}
            <div className="flex-1 overflow-auto">
                {children}
            </div>
        </div>
    );
}
