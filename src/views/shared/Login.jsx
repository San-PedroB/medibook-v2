import { useState } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuthContext } from '../../context/AuthContext';
import { useAuth } from '../../hooks/useAuth';
import Input from '../../components/forms/Input';
import PrimaryButton from '../../components/buttons/PrimaryButton';
import Loader from '../../components/feedback/Loader';

export default function Login() {
    const { isAuthenticated, role } = useAuthContext();
    const { login, loading } = useAuth();
    const [formData, setFormData] = useState({
        email: '',
        password: '',
    });
    const [errors, setErrors] = useState({});

    // Si ya está autenticado, redirigir al dashboard correspondiente
    if (isAuthenticated) {
        const redirectPath = role === 'admin' ? '/admin/dashboard' : '/agent/dashboard';
        return <Navigate to={redirectPath} replace />;
    }

    const validateForm = () => {
        const newErrors = {};

        if (!formData.email.trim()) {
            newErrors.email = 'El email es obligatorio';
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            newErrors.email = 'Email inválido';
        }

        if (!formData.password) {
            newErrors.password = 'La contraseña es obligatoria';
        } else if (formData.password.length < 6) {
            newErrors.password = 'La contraseña debe tener al menos 6 caracteres';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!validateForm()) {
            return;
        }

        try {
            await login(formData.email, formData.password);
        } catch (error) {
            // El error ya se maneja en useAuth con toast
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
            <div className="max-w-md w-full">
                {/* Logo y Título */}
                <div className="text-center mb-8">
                    <h1 className="text-4xl font-bold text-blue-600 mb-2">MediBook</h1>
                    <p className="text-gray-600">Sistema de Gestión Médica</p>
                </div>

                {/* Card de Login */}
                <div className="card">
                    <h2 className="text-2xl font-semibold text-gray-900 mb-6 text-center">
                        Iniciar Sesión
                    </h2>

                    {loading ? (
                        <div className="py-8">
                            <Loader size="md" text="Iniciando sesión..." />
                        </div>
                    ) : (
                        <form onSubmit={handleSubmit}>
                            <div className="space-y-4">
                                <Input
                                    label="Email"
                                    type="email"
                                    value={formData.email}
                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                    placeholder="tu@email.com"
                                    error={errors.email}
                                    required
                                    autoComplete="email"
                                />

                                <Input
                                    label="Contraseña"
                                    type="password"
                                    value={formData.password}
                                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                    placeholder="••••••••"
                                    error={errors.password}
                                    required
                                    autoComplete="current-password"
                                />

                                <PrimaryButton type="submit" className="w-full">
                                    Iniciar Sesión
                                </PrimaryButton>
                            </div>
                        </form>
                    )}
                </div>

                {/* Footer */}
                <p className="text-center text-sm text-gray-600 mt-6">
                    MediBook v2.0 - Sistema de Gestión Médica
                </p>
            </div>
        </div>
    );
}
