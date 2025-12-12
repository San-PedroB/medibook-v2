import Input from '../forms/Input';
import RutInput from '../forms/RutInput';
import PhoneInput from '../forms/PhoneInput';
import DatePicker from '../forms/DatePicker';
import Select from '../forms/Select';
import FormGroup from '../forms/FormGroup';

export default function PatientForm({ formData, setFormData, errors, genders, previsionTypes, comunasRM }) {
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

            <DatePicker
                label="Fecha de Nacimiento"
                value={formData.birthDate}
                onChange={(date) => setFormData({ ...formData, birthDate: date })}
                maxDate={new Date()}
                error={errors.birthDate}
                required
            />

            <Select
                label="Género"
                value={formData.gender}
                onChange={(gender) => setFormData({ ...formData, gender })}
                options={genders}
                displayValue={(opt) => opt?.name}
                error={errors.gender}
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

            <Input
                label="Nombre Contacto de Emergencia"
                value={formData.emergencyContact.name}
                onChange={(e) => setFormData({
                    ...formData,
                    emergencyContact: { ...formData.emergencyContact, name: e.target.value }
                })}
                placeholder="Ej: María González"
                error={errors.emergencyContactName}
            />

            <PhoneInput
                label="Teléfono Contacto de Emergencia"
                value={formData.emergencyContact.phone}
                onChange={(phone) => setFormData({
                    ...formData,
                    emergencyContact: { ...formData.emergencyContact, phone }
                })}
                error={errors.emergencyContactPhone}
            />

            {/* Previsión */}
            <Select
                label="Tipo de Previsión"
                value={formData.previsionType}
                onChange={(previsionType) => setFormData({ ...formData, previsionType })}
                options={previsionTypes}
                displayValue={(opt) => opt?.name}
                error={errors.previsionType}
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

            {/* Información Médica */}
            <Input
                label="Alergias"
                value={formData.allergies}
                onChange={(e) => setFormData({ ...formData, allergies: e.target.value })}
                placeholder="Ej: Penicilina, Polen"
                error={errors.allergies}
            />
        </FormGroup>
    );
}
