import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { authService } from '../services/authService';
import { useAuthContext } from '../context/AuthContext';
import { showToast } from '../components/feedback/Toast';

export function useAuth() {
    const navigate = useNavigate();
    const { user, role, companyId } = useAuthContext();
    const [loading, setLoading] = useState(false);

    const login = async (email, password) => {
        setLoading(true);
        try {
            const userData = await authService.login(email, password);

            showToast.success(`Bienvenido, ${userData.displayName}`);

            // Redirigir según rol
            if (userData.role === 'admin') {
                navigate('/admin/dashboard');
            } else if (userData.role === 'agent') {
                navigate('/agent/dashboard');
            }

            return userData;
        } catch (error) {
            console.error('Error en login:', error);

            // Mensajes de error amigables
            let errorMessage = 'Error al iniciar sesión';
            if (error.code === 'auth/user-not-found') {
                errorMessage = 'Usuario no encontrado';
            } else if (error.code === 'auth/wrong-password') {
                errorMessage = 'Contraseña incorrecta';
            } else if (error.code === 'auth/invalid-email') {
                errorMessage = 'Email inválido';
            } else if (error.code === 'auth/too-many-requests') {
                errorMessage = 'Demasiados intentos. Intenta más tarde';
            }

            showToast.error(errorMessage);
            throw error;
        } finally {
            setLoading(false);
        }
    };

    const logout = async () => {
        try {
            await authService.logout();
            showToast.success('Sesión cerrada exitosamente');
            navigate('/login');
        } catch (error) {
            console.error('Error en logout:', error);
            showToast.error('Error al cerrar sesión');
            throw error;
        }
    };

    return {
        user,
        role,
        companyId,
        loading,
        login,
        logout,
    };
}
