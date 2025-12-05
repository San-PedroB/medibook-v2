import { useState } from 'react';
import { useAuth } from '../../hooks/useAuth';
import PageHeader from '../../components/layout/PageHeader';
import Input from '../../components/forms/Input';
import PrimaryButton from '../../components/buttons/PrimaryButton';
import SecondaryButton from '../../components/buttons/SecondaryButton';
import FormGroup from '../../components/forms/FormGroup';
import ConfirmModal from '../../components/modals/ConfirmModal';
import { showToast } from '../../components/feedback/Toast';

export default function Profile() {
    const { user, logout } = useAuth();
    const [isEditing, setIsEditing] = useState(false);
    const [showLogoutModal, setShowLogoutModal] = useState(false);
    const [formData, setFormData] = useState({
        displayName: user?.displayName || '',
        email: user?.email || '',
    });

    const handleSave = () => {
        // Aquí iría la lógica para actualizar el perfil en Firebase
        showToast.success('Perfil actualizado exitosamente');
        setIsEditing(false);
    };

    const handleCancel = () => {
        setFormData({
            displayName: user?.displayName || '',
            email: user?.email || '',
        });
        setIsEditing(false);
    };

    const handleLogout = async () => {
        try {
            await logout();
        } catch (error) {
            // El error ya se maneja en useAuth
        }
    };

    return (
        <div>
            <PageHeader
                title="Mi Perfil"
                subtitle="Gestiona tu información personal"
            />

            <div className="max-w-2xl">
                {/* Información del Usuario */}
                <div className="card mb-6">
                    <h3 className="text-lg font-semibold mb-4">Información Personal</h3>

                    <FormGroup>
                        <Input
                            label="Nombre"
                            value={formData.displayName}
                            onChange={(e) => setFormData({ ...formData, displayName: e.target.value })}
                            disabled={!isEditing}
                            required
                        />

                        <Input
                            label="Email"
                            type="email"
                            value={formData.email}
                            disabled
                            required
                        />

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Rol
                            </label>
                            <div className="px-3 py-2 bg-gray-100 rounded-lg text-gray-700">
                                {user?.role === 'admin' ? 'Administrador' : 'Agente'}
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Empresa
                            </label>
                            <div className="px-3 py-2 bg-gray-100 rounded-lg text-gray-700">
                                {user?.companyId || 'N/A'}
                            </div>
                        </div>
                    </FormGroup>

                    {/* Botones de Acción */}
                    <div className="flex gap-2 justify-end mt-6">
                        {isEditing ? (
                            <>
                                <SecondaryButton onClick={handleCancel}>
                                    Cancelar
                                </SecondaryButton>
                                <PrimaryButton onClick={handleSave}>
                                    Guardar Cambios
                                </PrimaryButton>
                            </>
                        ) : (
                            <PrimaryButton onClick={() => setIsEditing(true)}>
                                Editar Perfil
                            </PrimaryButton>
                        )}
                    </div>
                </div>

                {/* Seguridad */}
                <div className="card">
                    <h3 className="text-lg font-semibold mb-4">Seguridad</h3>

                    <div className="space-y-4">
                        <div>
                            <p className="text-sm text-gray-600 mb-2">
                                Cierra tu sesión en este dispositivo
                            </p>
                            <SecondaryButton onClick={() => setShowLogoutModal(true)}>
                                Cerrar Sesión
                            </SecondaryButton>
                        </div>
                    </div>
                </div>
            </div>

            {/* Logout Confirmation */}
            <ConfirmModal
                isOpen={showLogoutModal}
                onClose={() => setShowLogoutModal(false)}
                onConfirm={handleLogout}
                title="¿Cerrar sesión?"
                message="¿Estás seguro de que deseas cerrar tu sesión?"
                confirmText="Cerrar Sesión"
                variant="warning"
            />
        </div>
    );
}
