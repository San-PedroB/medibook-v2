import { User, Mail, Phone, CreditCard, Clock, Calendar } from 'lucide-react';
import InfoRow from '../data-display/InfoRow';
import RutDisplay from '../data-display/RutDisplay';
import PhoneNumber from '../data-display/PhoneNumber';
import StatusBadge from '../data-display/StatusBadge';
import { formatDateTime, formatLastSeen } from '../../utils/dateUtils';

export default function AgentDetails({ agent }) {
    const fullName = `${agent.firstName || ''} ${agent.lastNameP || ''} ${agent.lastNameM || ''}`.trim();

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
                        value={<RutDisplay value={agent.rut} />}
                    />
                    <InfoRow
                        icon={<Mail className="w-4 h-4" />}
                        label="Email"
                        value={agent.email}
                    />
                    <InfoRow
                        icon={<Phone className="w-4 h-4" />}
                        label="Teléfono"
                        value={<PhoneNumber value={agent.phone} />}
                    />
                </div>
            </div>

            {/* Estado de Conexión */}
            <div>
                <h3 className="text-sm font-semibold text-gray-900 mb-3 pb-2 border-b-2 border-primary-500">
                    Estado de Conexión
                </h3>
                <div className="space-y-0">
                    <InfoRow
                        label="Estado Actual"
                        value={
                            <StatusBadge
                                status={agent.isOnline ? 'active' : 'inactive'}
                                customLabels={{
                                    active: 'En línea',
                                    inactive: 'Desconectado'
                                }}
                            />
                        }
                    />
                    <InfoRow
                        icon={<Clock className="w-4 h-4" />}
                        label="Última vez visto"
                        value={formatLastSeen(agent.lastSeen, agent.isOnline)}
                    />
                </div>
            </div>

            {/* Información del Sistema */}
            <div>
                <h3 className="text-sm font-semibold text-gray-900 mb-3 pb-2 border-b-2 border-primary-500">
                    Información del Sistema
                </h3>
                <div className="space-y-0">
                    <InfoRow
                        icon={<Calendar className="w-4 h-4" />}
                        label="Fecha de Creación"
                        value={formatDateTime(agent.createdAt)}
                    />
                </div>
            </div>
        </div>
    );
}
