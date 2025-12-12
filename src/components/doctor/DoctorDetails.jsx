import { User, Mail, Phone, CreditCard, MapPin, Stethoscope } from 'lucide-react';
import InfoRow from '../data-display/InfoRow';
import RutDisplay from '../data-display/RutDisplay';
import PhoneNumber from '../data-display/PhoneNumber';
import { comunasRM } from '../../utils/comunasRM';

export default function DoctorDetails({ doctor }) {
    const fullName = `${doctor.firstName || ''} ${doctor.lastNameP || ''} ${doctor.lastNameM || ''}`.trim();

    // Helper para obtener el nombre de la comuna (soporta ID o objeto)
    const getComunaName = () => {
        if (!doctor.address?.comuna) return '';
        const comuna = doctor.address.comuna;
        if (typeof comuna === 'object') return comuna.name || '';
        const found = comunasRM.find(c => c.id === comuna);
        return found?.name || '';
    };

    const fullAddress = doctor.address
        ? `${doctor.address.street} ${doctor.address.number}${doctor.address.apartment ? `, ${doctor.address.apartment}` : ''}, ${getComunaName()}`
        : '-';

    const specialtiesText = doctor.specialties && doctor.specialties.length > 0
        ? doctor.specialties.map(s => s.name).join(', ')
        : '-';

    return (
        <div className="space-y-6">
            {/* Información Personal */}
            <div>
                <h3 className="text-sm font-semibold text-gray-900 mb-3 pb-2 border-b-2 border-primary-500">
                    Información Personal
                </h3>
                <div className="space-y-0">
                    <InfoRow
                        icon={<User className="w-4 h-4" />}
                        label="Nombre Completo"
                        value={fullName}
                    />
                    <InfoRow
                        icon={<CreditCard className="w-4 h-4" />}
                        label="RUT"
                        value={<RutDisplay value={doctor.rut} />}
                    />
                    <InfoRow
                        icon={<Mail className="w-4 h-4" />}
                        label="Email"
                        value={doctor.email}
                    />
                    <InfoRow
                        icon={<Phone className="w-4 h-4" />}
                        label="Teléfono"
                        value={<PhoneNumber value={doctor.phone} />}
                    />
                </div>
            </div>

            {/* Especialidades */}
            <div>
                <h3 className="text-sm font-semibold text-gray-900 mb-3 pb-2 border-b-2 border-primary-500">
                    Especialidades Médicas
                </h3>
                <div className="space-y-0">
                    <InfoRow
                        icon={<Stethoscope className="w-4 h-4" />}
                        label="Especialidades"
                        value={specialtiesText}
                    />
                </div>
            </div>

            {/* Dirección */}
            <div>
                <h3 className="text-sm font-semibold text-gray-900 mb-3 pb-2 border-b-2 border-primary-500">
                    Dirección
                </h3>
                <div className="space-y-0">
                    <InfoRow
                        icon={<MapPin className="w-4 h-4" />}
                        label="Dirección Completa"
                        value={fullAddress}
                    />
                </div>
            </div>
        </div>
    );
}
