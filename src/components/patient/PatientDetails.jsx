import { User, Mail, Phone, CreditCard, Calendar, Heart, MapPin, Users } from 'lucide-react';
import InfoRow from '../data-display/InfoRow';
import RutDisplay from '../data-display/RutDisplay';
import PhoneNumber from '../data-display/PhoneNumber';
import { formatAge } from '../../utils/dateUtils';
import { genders } from '../../utils/genders';
import { previsionTypes } from '../../utils/previsionTypes';
import { comunasRM } from '../../utils/comunasRM';

export default function PatientDetails({ patient }) {
    const fullName = `${patient.firstName || ''} ${patient.lastNameP || ''} ${patient.lastNameM || ''}`.trim();

    // Helper para obtener el nombre del género (soporta ID o objeto)
    const getGenderName = () => {
        if (!patient.gender) return '-';
        if (typeof patient.gender === 'object') return patient.gender.name || '-';
        const found = genders.find(g => g.id === patient.gender);
        return found?.name || '-';
    };

    // Helper para obtener el nombre de la previsión (soporta ID o objeto)
    const getPrevisionName = () => {
        if (!patient.previsionType) return '-';
        if (typeof patient.previsionType === 'object') return patient.previsionType.name || '-';
        const found = previsionTypes.find(p => p.id === patient.previsionType);
        return found?.name || '-';
    };

    // Helper para obtener el nombre de la comuna (soporta ID o objeto)
    const getComunaName = () => {
        if (!patient.address?.comuna) return '';
        const comuna = patient.address.comuna;
        if (typeof comuna === 'object') return comuna.name || '';
        const found = comunasRM.find(c => c.id === comuna);
        return found?.name || '';
    };

    const fullAddress = patient.address
        ? `${patient.address.street} ${patient.address.number}${patient.address.apartment ? `, ${patient.address.apartment}` : ''}, ${getComunaName()}`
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
                        value={<RutDisplay value={patient.rut} />}
                    />
                    <InfoRow
                        icon={<Calendar className="w-4 h-4" />}
                        label="Edad"
                        value={formatAge(patient.birthDate)}
                    />
                    <InfoRow
                        label="Género"
                        value={getGenderName()}
                    />
                </div>
            </div>

            {/* Información de Contacto */}
            <div>
                <h3 className="text-sm font-semibold text-gray-900 mb-3 pb-2 border-b-2 border-primary-500">
                    Información de Contacto
                </h3>
                <div className="space-y-0">
                    <InfoRow
                        icon={<Mail className="w-4 h-4" />}
                        label="Email"
                        value={patient.email}
                    />
                    <InfoRow
                        icon={<Phone className="w-4 h-4" />}
                        label="Teléfono"
                        value={<PhoneNumber value={patient.phone} />}
                    />
                </div>
            </div>

            {/* Contacto de Emergencia */}
            {patient.emergencyContact && (patient.emergencyContact.name || patient.emergencyContact.phone) && (
                <div>
                    <h3 className="text-sm font-semibold text-gray-900 mb-3 pb-2 border-b-2 border-primary-500">
                        Contacto de Emergencia
                    </h3>
                    <div className="space-y-0">
                        <InfoRow
                            icon={<Users className="w-4 h-4" />}
                            label="Nombre"
                            value={patient.emergencyContact.name}
                        />
                        <InfoRow
                            icon={<Phone className="w-4 h-4" />}
                            label="Teléfono"
                            value={<PhoneNumber value={patient.emergencyContact.phone} />}
                        />
                    </div>
                </div>
            )}

            {/* Información Médica */}
            <div>
                <h3 className="text-sm font-semibold text-gray-900 mb-3 pb-2 border-b-2 border-primary-500">
                    Información Médica
                </h3>
                <div className="space-y-0">
                    <InfoRow
                        label="Previsión"
                        value={getPrevisionName()}
                    />
                    <InfoRow
                        icon={<Heart className="w-4 h-4" />}
                        label="Alergias"
                        value={patient.allergies || 'Ninguna registrada'}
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
