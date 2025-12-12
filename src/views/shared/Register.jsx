import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Input from '../../components/forms/Input';
import RutInput from '../../components/forms/RutInput';
import PhoneInput from '../../components/forms/PhoneInput';
import PrimaryButton from '../../components/buttons/PrimaryButton';
import { showToast } from '../../components/feedback/Toast';
import { isValidRut, cleanRut } from '../../utils/rutUtils';
import { registerCompanyAndAdmin } from '../../services/userService';

export default function Register() {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        // Datos de la Compañía
        companyName: '',
        businessName: '',
        companyRut: '',
        companyPhone: '',
        industry: '',
        city: '',
        street: '',
        number: '',
        office: '',
        website: '',
        // Datos del Admin
        firstName: '',
        lastNameP: '',
        lastNameM: '',
        adminRut: '',
        adminPhone: '',
        email: '',
        password: '',
        confirmPassword: '',
    });
    const [errors, setErrors] = useState({});

    const validateForm = () => {
        const newErrors = {};

        // Validar Compañía
        if (!formData.companyName.trim()) {
            newErrors.companyName = 'El nombre de la compañía es obligatorio';
        }

        if (!formData.businessName.trim()) {
            newErrors.businessName = 'La razón social es obligatoria';
        }

        if (!formData.companyRut) {
            newErrors.companyRut = 'El RUT de la empresa es obligatorio';
        } else if (!isValidRut(formData.companyRut)) {
            newErrors.companyRut = 'RUT inválido. Verifica el dígito verificador';
        }

        if (!formData.companyPhone) {
            newErrors.companyPhone = 'El teléfono de la empresa es obligatorio';
        }

        if (!formData.industry) {
            newErrors.industry = 'La industria es obligatoria';
        }

        if (!formData.city.trim()) {
            newErrors.city = 'La ciudad es obligatoria';
        }

        if (!formData.street.trim()) {
            newErrors.street = 'La calle es obligatoria';
        }

        if (!formData.number.trim()) {
            newErrors.number = 'El número es obligatorio';
        }

        // Validar Admin
        if (!formData.firstName.trim()) {
            newErrors.firstName = 'El nombre es obligatorio';
        }

        if (!formData.lastNameP.trim()) {
            newErrors.lastNameP = 'El apellido paterno es obligatorio';
        }

        if (!formData.lastNameM.trim()) {
            newErrors.lastNameM = 'El apellido materno es obligatorio';
        }

        if (!formData.adminRut) {
            newErrors.adminRut = 'El RUT es obligatorio';
        } else if (!isValidRut(formData.adminRut)) {
            newErrors.adminRut = 'RUT inválido. Verifica el dígito verificador';
        }

        if (!formData.adminPhone) {
            newErrors.adminPhone = 'El teléfono es obligatorio';
        }

        if (!formData.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            newErrors.email = 'Email inválido';
        }

        if (!formData.password) {
            newErrors.password = 'La contraseña es obligatoria';
        } else if (formData.password.length < 6) {
            newErrors.password = 'La contraseña debe tener al menos 6 caracteres';
        }

        if (formData.password && formData.password !== formData.confirmPassword) {
            newErrors.confirmPassword = 'Las contraseñas no coinciden';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();


        if (!validateForm()) {

            showToast.error('Por favor corrige los errores del formulario');
            return;
        }


        setLoading(true);

        try {

            await registerCompanyAndAdmin({
                // Datos de la Compañía
                company: {
                    name: formData.companyName,
                    businessName: formData.businessName,
                    rut: cleanRut(formData.companyRut), // ✅ Limpiar RUT antes de guardar
                    phone: formData.companyPhone,
                    industry: formData.industry,
                    address: {
                        city: formData.city,
                        street: formData.street,
                        number: formData.number,
                        office: formData.office || '',
                    },
                    website: formData.website || '',
                },
                // Datos del Admin
                admin: {
                    firstName: formData.firstName,
                    lastNameP: formData.lastNameP,
                    lastNameM: formData.lastNameM,
                    rut: cleanRut(formData.adminRut), // ✅ Limpiar RUT antes de guardar
                    phone: formData.adminPhone,
                    email: formData.email,
                    password: formData.password,
                },
            });


            showToast.success('Compañía y administrador creados exitosamente');
            navigate('/login');
        } catch (error) {

            showToast.error(error.message || 'Error al registrar la compañía');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl w-full space-y-8">
                <div>
                    <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
                        Registro de Compañía
                    </h2>
                    <p className="mt-2 text-center text-sm text-gray-600">
                        Crea tu compañía y cuenta de administrador
                    </p>
                </div>

                <form onSubmit={handleSubmit} className="mt-8 space-y-6">
                    <div className="card">
                        {/* Datos de la Compañía */}
                        <h3 className="text-lg font-semibold text-gray-900 mb-4">
                            Datos de la Compañía
                        </h3>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <Input
                                label="Nombre Comercial"
                                value={formData.companyName}
                                onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                                placeholder="MediCal H"
                                error={errors.companyName}
                                maxLength={100}
                                required
                            />

                            <Input
                                label="Razón Social"
                                value={formData.businessName}
                                onChange={(e) => setFormData({ ...formData, businessName: e.target.value })}
                                placeholder="MediCal"
                                error={errors.businessName}
                                maxLength={150}
                                required
                            />

                            <RutInput
                                label="RUT Empresa"
                                value={formData.companyRut}
                                onChange={(e) => setFormData({ ...formData, companyRut: e.target.value })}
                                error={errors.companyRut}
                                required
                            />

                            <PhoneInput
                                label="Teléfono Empresa"
                                value={formData.companyPhone}
                                onChange={(phone) => setFormData({ ...formData, companyPhone: phone })}
                                error={errors.companyPhone}
                                required
                            />

                            {/* ✅ FIXED: Usar select nativo en lugar de Listbox */}
                            <div className="form-group">
                                <label className="form-label">
                                    Industria
                                    <span className="text-red-500 ml-1">*</span>
                                </label>
                                <select
                                    value={formData.industry}
                                    onChange={(e) => setFormData({ ...formData, industry: e.target.value })}
                                    className={`form-input ${errors.industry ? 'border-red-500' : ''}`}
                                >
                                    <option value="">Seleccionar...</option>
                                    <option value="salud">Salud</option>
                                    <option value="clinica">Clínica</option>
                                    <option value="hospital">Hospital</option>
                                    <option value="consultorio">Consultorio</option>
                                    <option value="otro">Otro</option>
                                </select>
                                {errors.industry && <p className="form-error">{errors.industry}</p>}
                            </div>

                            <Input
                                label="Sitio Web"
                                value={formData.website}
                                onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                                placeholder="www.ejemplo.cl (opcional)"
                                error={errors.website}
                                maxLength={100}
                            />
                        </div>

                        <h4 className="text-md font-semibold text-gray-900 mt-6 mb-4">
                            Dirección
                        </h4>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <Input
                                label="Ciudad"
                                value={formData.city}
                                onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                                placeholder="Santiago"
                                error={errors.city}
                                maxLength={50}
                                required
                            />

                            <Input
                                label="Calle"
                                value={formData.street}
                                onChange={(e) => setFormData({ ...formData, street: e.target.value })}
                                placeholder="Arreola"
                                error={errors.street}
                                maxLength={100}
                                required
                            />

                            <Input
                                label="Número"
                                value={formData.number}
                                onChange={(e) => setFormData({ ...formData, number: e.target.value })}
                                placeholder="1420"
                                error={errors.number}
                                maxLength={10}
                                required
                            />

                            <Input
                                label="Oficina"
                                value={formData.office}
                                onChange={(e) => setFormData({ ...formData, office: e.target.value })}
                                placeholder="Piso 3 (opcional)"
                                error={errors.office}
                                maxLength={50}
                            />
                        </div>
                    </div>

                    <div className="card">
                        {/* Datos del Administrador */}
                        <h3 className="text-lg font-semibold text-gray-900 mb-4">
                            Datos del Administrador
                        </h3>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <Input
                                label="Nombre"
                                value={formData.firstName}
                                onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                                placeholder="Pedro"
                                error={errors.firstName}
                                maxLength={50}
                                required
                            />

                            <Input
                                label="Apellido Paterno"
                                value={formData.lastNameP}
                                onChange={(e) => setFormData({ ...formData, lastNameP: e.target.value })}
                                placeholder="Beltrán"
                                error={errors.lastNameP}
                                maxLength={50}
                                required
                            />

                            <Input
                                label="Apellido Materno"
                                value={formData.lastNameM}
                                onChange={(e) => setFormData({ ...formData, lastNameM: e.target.value })}
                                placeholder="Carrasco"
                                error={errors.lastNameM}
                                maxLength={50}
                                required
                            />

                            <RutInput
                                label="RUT"
                                value={formData.adminRut}
                                onChange={(e) => setFormData({ ...formData, adminRut: e.target.value })}
                                error={errors.adminRut}
                                required
                            />

                            <PhoneInput
                                label="Teléfono"
                                value={formData.adminPhone}
                                onChange={(phone) => setFormData({ ...formData, adminPhone: phone })}
                                error={errors.adminPhone}
                                required
                            />

                            <Input
                                label="Email"
                                type="email"
                                value={formData.email}
                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                placeholder="admin@ejemplo.cl"
                                error={errors.email}
                                maxLength={100}
                                required
                            />

                            <Input
                                label="Contraseña"
                                type="password"
                                value={formData.password}
                                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                placeholder="Mínimo 6 caracteres"
                                error={errors.password}
                                maxLength={50}
                                required
                            />

                            <Input
                                label="Confirmar Contraseña"
                                type="password"
                                value={formData.confirmPassword}
                                onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                                placeholder="Repite la contraseña"
                                error={errors.confirmPassword}
                                maxLength={50}
                                required
                            />
                        </div>
                    </div>

                    <div className="flex items-center justify-between">
                        <button
                            type="button"
                            onClick={() => navigate('/login')}
                            className="text-sm text-blue-600 hover:text-blue-500"
                        >
                            ¿Ya tienes cuenta? Inicia sesión
                        </button>

                        <PrimaryButton
                            type="submit"
                            disabled={loading}
                        >
                            {loading ? 'Registrando...' : 'Registrar Compañía'}
                        </PrimaryButton>
                    </div>
                </form>
            </div>
        </div>
    );
}
