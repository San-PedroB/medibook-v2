import Input from '../forms/Input';
import RutInput from '../forms/RutInput';
import PhoneInput from '../forms/PhoneInput';
import Select from '../forms/Select';
import FormGroup from '../forms/FormGroup';

export default function DoctorForm({ formData, setFormData, errors, availableSpecialties, comunasRM }) {
    return (
        <FormGroup>
            {/* Información Personal */}
            <Input
                label="Nombre"
                value={formData.firstName}
                onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                placeholder="Ingrese el nombre"
                error={errors.firstName}
                required
            />

            <Input
                label="Apellido Paterno"
                value={formData.lastNameP}
                onChange={(e) => setFormData({ ...formData, lastNameP: e.target.value })}
                placeholder="Ingrese el apellido paterno"
                error={errors.lastNameP}
                required
            />

            <Input
                label="Apellido Materno"
                value={formData.lastNameM}
                onChange={(e) => setFormData({ ...formData, lastNameM: e.target.value })}
                placeholder="Ingrese el apellido materno"
                error={errors.lastNameM}
                required
            />

            <RutInput
                label="RUT"
                value={formData.rut}
                onChange={(e) => setFormData({ ...formData, rut: e.target.value })}
                error={errors.rut}
                required
            />

            {/* Contacto */}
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
                required
            />

            {/* Especialidades */}
            <Select
                label="Especialidades"
                value={formData.specialties}
                onChange={(specialties) => setFormData({ ...formData, specialties })}
                options={availableSpecialties}
                displayValue={(opt) => opt?.name}
                multiple
                error={errors.specialties}
                required
            />

            {/* Dirección */}
            <Input
                label="Calle"
                value={formData.address.street}
                onChange={(e) => setFormData({
                    ...formData,
                    address: { ...formData.address, street: e.target.value }
                })}
                placeholder="Ej: Av. Providencia"
                error={errors.addressStreet}
                required
            />

            <Input
                label="Número"
                value={formData.address.number}
                onChange={(e) => setFormData({
                    ...formData,
                    address: { ...formData.address, number: e.target.value }
                })}
                placeholder="Ej: 1234"
                error={errors.addressNumber}
                required
            />

            <Input
                label="Depto/Casa"
                value={formData.address.apartment}
                onChange={(e) => setFormData({
                    ...formData,
                    address: { ...formData.address, apartment: e.target.value }
                })}
                placeholder="Ej: Depto 501"
                error={errors.addressApartment}
            />

            <Select
                label="Comuna"
                value={formData.address.comuna}
                onChange={(comuna) => setFormData({
                    ...formData,
                    address: { ...formData.address, comuna }
                })}
                options={comunasRM}
                displayValue={(opt) => opt?.name}
                error={errors.addressComuna}
                required
            />
        </FormGroup>
    );
}
