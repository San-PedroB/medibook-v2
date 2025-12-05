import { Navigate } from 'react-router-dom';
import { useAuthContext } from '../../context/AuthContext';
import Loader from '../feedback/Loader';

export default function ProtectedRoute({ children, role }) {
    const { user, loading, isAuthenticated } = useAuthContext();

    // Mostrar loader mientras se verifica la autenticación
    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <Loader size="lg" text="Verificando sesión..." />
            </div>
        );
    }

    // Si no está autenticado, redirigir a login
    if (!isAuthenticated) {
        return <Navigate to="/login" replace />;
    }

    // Si está autenticado pero el rol no coincide, redirigir al dashboard correcto
    if (role && user.role !== role) {
        const redirectPath = user.role === 'admin' ? '/admin/dashboard' : '/agent/dashboard';
        return <Navigate to={redirectPath} replace />;
    }

    // Si todo está bien, renderizar los children
    return children;
}
