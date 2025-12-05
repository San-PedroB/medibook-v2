import { Toaster } from 'react-hot-toast';

/**
 * Componente Toast - Configuración global de react-hot-toast
 * Debe ser incluido una sola vez en el layout principal (ej: App.jsx o DashboardLayout.jsx)
 */
export default function Toast() {
    return (
        <Toaster
            position="top-right"
            reverseOrder={false}
            gutter={8}
            toastOptions={{
                // Estilos por defecto
                duration: 4000,
                style: {
                    background: '#fff',
                    color: '#363636',
                    padding: '16px',
                    borderRadius: '8px',
                    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
                },
                // Success
                success: {
                    duration: 3000,
                    iconTheme: {
                        primary: '#10b981',
                        secondary: '#fff',
                    },
                },
                // Error
                error: {
                    duration: 5000,
                    iconTheme: {
                        primary: '#ef4444',
                        secondary: '#fff',
                    },
                },
                // Loading
                loading: {
                    iconTheme: {
                        primary: '#3b82f6',
                        secondary: '#fff',
                    },
                },
            }}
        />
    );
}

/**
 * Helper functions para usar toast en cualquier componente
 * 
 * Uso:
 * import { showToast } from '@/components/feedback/Toast';
 * 
 * showToast.success('Paciente creado exitosamente');
 * showToast.error('Error al guardar');
 * const loadingId = showToast.loading('Guardando...');
 * showToast.dismiss(loadingId);
 */
import toast from 'react-hot-toast';

export const showToast = {
    success: (message) => {
        toast.success(message);
    },

    error: (message) => {
        toast.error(message);
    },

    loading: (message) => {
        return toast.loading(message);
    },

    dismiss: (toastId) => {
        toast.dismiss(toastId);
    },

    promise: (promise, messages) => {
        return toast.promise(promise, {
            loading: messages.loading || 'Cargando...',
            success: messages.success || 'Completado',
            error: messages.error || 'Error',
        });
    },
};
