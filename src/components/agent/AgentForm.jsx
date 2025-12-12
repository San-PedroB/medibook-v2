import Input from '../forms/Input';
import RutInput from '../forms/RutInput';
import PhoneInput from '../forms/PhoneInput';
import FormGroup from '../forms/FormGroup';

export default function AgentForm({ formData, setFormData, errors, showPasswordFields = false }) {
    return (
        <FormGroup>
            <Input
                label="Nombre"
                value={formData.firstName}
                onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                placeholder="Ingrese el nombre"
                error={errors.firstName}
                maxLength={50}
                required
            />

            <Input
                label="Apellido Paterno"
                value={formData.lastNameP}
                onChange={(e) => setFormData({ ...formData, lastNameP: e.target.value })}
                placeholder="Ingrese el apellido paterno"
                error={errors.lastNameP}
                maxLength={50}
                required
            />

            <Input
                label="Apellido Materno"
                value={formData.lastNameM}
                onChange={(e) => setFormData({ ...formData, lastNameM: e.target.value })}
                placeholder="Ingrese el apellido materno"
                error={errors.lastNameM}
                maxLength={50}
                required
            />

            <RutInput
                label="RUT"
                value={formData.rut}
                onChange={(e) => setFormData({ ...formData, rut: e.target.value })}
                error={errors.rut}
                required
            />

            <PhoneInput
                label="Teléfono"
                value={formData.phone}
                onChange={(phone) => setFormData({ ...formData, phone })}
                error={errors.phone}
                required
            />

            <Input
                label="Email"
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="correo@ejemplo.com"
                error={errors.email}
                maxLength={100}
                required
            />

            {showPasswordFields && (
                <>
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
                </>
            )}
        </FormGroup>
    );
}
