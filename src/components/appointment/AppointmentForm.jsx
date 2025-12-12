import { useState, useEffect } from "react";
import DatePicker, { registerLocale } from "react-datepicker";
import { es } from "date-fns/locale";
import "react-datepicker/dist/react-datepicker.css";
import { User, Stethoscope, Calendar, Clock, FileText, MessageSquare } from "lucide-react";

// Registrar locale español
registerLocale("es", es);

// Componentes reutilizables
import PrimaryButton from "../buttons/PrimaryButton";
import SecondaryButton from "../buttons/SecondaryButton";
import Input from "../forms/Input";
import PillSelector from "../forms/PillSelector";

// Hooks
import { useDoctors } from "../../hooks/useDoctors";
import { usePatients } from "../../hooks/usePatients";

// Constantes y Validación
import {
    APPOINTMENT_TYPES,
    APPOINTMENT_DURATIONS,
    APPOINTMENT_DEFAULT_VALUES
} from "../../constants/appointmentConstants";
import { validateAppointmentForm } from "../../utils/validationSchemas";

export default function AppointmentForm({
    onSubmit,
    initialData = null,
    onCancel,
    isLoading = false
}) {
    const { doctors } = useDoctors();
    const { patients } = usePatients();

    const [formData, setFormData] = useState({
        ...APPOINTMENT_DEFAULT_VALUES,
        startAt: new Date()
    });

    const [errors, setErrors] = useState({});

    useEffect(() => {
        if (initialData) {
            setFormData(prev => ({
                ...prev,
                ...initialData,
                startAt: initialData.startAt ? new Date(initialData.startAt) : new Date(),
            }));
        }
    }, [initialData]);

    // Handlers genéricos
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        if (errors[name]) setErrors(prev => ({ ...prev, [name]: null }));
    };

    const handleFieldChange = (name, value) => {
        setFormData(prev => ({ ...prev, [name]: value }));
        if (errors[name]) setErrors(prev => ({ ...prev, [name]: null }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        // Usar validación centralizada
        const validationErrors = validateAppointmentForm(formData);
        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
            return;
        }

        // Buscar objetos completos para denormalizar
        const selectedPatient = patients.find(p => p.id === formData.patientId);
        const selectedDoctor = doctors.find(d => d.id === formData.doctorId);

        onSubmit({
            ...formData,
            patientName: `${selectedPatient?.firstName} ${selectedPatient?.lastNameP}`,
            patientRut: selectedPatient?.rut,
            doctorName: `${selectedDoctor?.firstName} ${selectedDoctor?.lastNameP}`,
            specialties: selectedDoctor?.specialties || [],
        });
    };

    // Estilos compartidos
    const sectionTitle = "text-xs font-semibold text-gray-400 uppercase tracking-wider";
    const selectBase = "w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-gray-900 text-sm transition-all duration-200 focus:bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none";
    const labelBase = "flex items-center gap-2 text-sm font-medium text-gray-700 mb-2";

    // Preparar opciones para selects
    const patientOptions = patients.map(p => ({
        value: p.id,
        label: `${p.firstName} ${p.lastNameP} · ${p.rut}`
    }));

    const doctorOptions = doctors.map(d => ({
        value: d.id,
        label: `Dr. ${d.firstName} ${d.lastNameP}`
    }));

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            {/* ═══════════════════════════════════════════════════════════════
                SECCIÓN: Participantes
            ═══════════════════════════════════════════════════════════════ */}
            <div className="space-y-4">
                <h3 className={sectionTitle}>Participantes</h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Paciente */}
                    <div>
                        <label className={labelBase}>
                            <User className="w-4 h-4 text-gray-400" />
                            Paciente <span className="text-red-400">*</span>
                        </label>
                        <select
                            name="patientId"
                            value={formData.patientId}
                            onChange={handleChange}
                            className={`${selectBase} ${errors.patientId ? 'border-red-300 bg-red-50' : ''}`}
                        >
                            <option value="">Seleccione un paciente...</option>
                            {patientOptions.map(opt => (
                                <option key={opt.value} value={opt.value}>{opt.label}</option>
                            ))}
                        </select>
                        {errors.patientId && (
                            <p className="text-red-500 text-xs mt-1.5">{errors.patientId}</p>
                        )}
                    </div>

                    {/* Doctor */}
                    <div>
                        <label className={labelBase}>
                            <Stethoscope className="w-4 h-4 text-gray-400" />
                            Doctor <span className="text-red-400">*</span>
                        </label>
                        <select
                            name="doctorId"
                            value={formData.doctorId}
                            onChange={handleChange}
                            className={`${selectBase} ${errors.doctorId ? 'border-red-300 bg-red-50' : ''}`}
                        >
                            <option value="">Seleccione un doctor...</option>
                            {doctorOptions.map(opt => (
                                <option key={opt.value} value={opt.value}>{opt.label}</option>
                            ))}
                        </select>
                        {errors.doctorId && (
                            <p className="text-red-500 text-xs mt-1.5">{errors.doctorId}</p>
                        )}
                    </div>
                </div>
            </div>

            <div className="border-t border-gray-100"></div>

            {/* ═══════════════════════════════════════════════════════════════
                SECCIÓN: Fecha y Hora
            ═══════════════════════════════════════════════════════════════ */}
            <div className="space-y-4">
                <h3 className={sectionTitle}>Fecha y Hora</h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* DatePicker */}
                    <div>
                        <label className={labelBase}>
                            <Calendar className="w-4 h-4 text-gray-400" />
                            Fecha y Hora <span className="text-red-400">*</span>
                        </label>
                        <DatePicker
                            selected={formData.startAt}
                            onChange={(date) => handleFieldChange('startAt', date)}
                            showTimeSelect
                            timeFormat="HH:mm"
                            timeIntervals={15}
                            dateFormat="dd/MM/yyyy HH:mm"
                            className={selectBase}
                            calendarClassName="shadow-lg border-0 rounded-xl"
                            minDate={new Date()}
                            locale="es"
                        />
                        {errors.startAt && (
                            <p className="text-red-500 text-xs mt-1.5">{errors.startAt}</p>
                        )}
                    </div>

                    {/* Duración con PillSelector */}
                    <PillSelector
                        label="Duración"
                        icon={Clock}
                        options={APPOINTMENT_DURATIONS}
                        value={formData.duration}
                        onChange={(val) => handleFieldChange('duration', val)}
                    />
                </div>
            </div>

            <div className="border-t border-gray-100"></div>

            {/* ═══════════════════════════════════════════════════════════════
                SECCIÓN: Detalles
            ═══════════════════════════════════════════════════════════════ */}
            <div className="space-y-4">
                <h3 className={sectionTitle}>Detalles de la Cita</h3>

                {/* Tipo de Cita con PillSelector colorizado */}
                <PillSelector
                    label="Tipo de Cita"
                    icon={FileText}
                    options={APPOINTMENT_TYPES}
                    value={formData.type}
                    onChange={(val) => handleFieldChange('type', val)}
                    colorized
                />

                {/* Motivo - usando Input existente sería ideal, pero necesitamos icon support */}
                <div>
                    <label className={labelBase}>
                        <MessageSquare className="w-4 h-4 text-gray-400" />
                        Motivo de la consulta
                    </label>
                    <input
                        type="text"
                        name="reason"
                        value={formData.reason}
                        onChange={handleChange}
                        placeholder="Ej: Dolor de cabeza, control mensual..."
                        className={selectBase}
                    />
                </div>

                {/* Notas */}
                <div>
                    <label className={labelBase}>
                        <FileText className="w-4 h-4 text-gray-400" />
                        Notas adicionales
                        <span className="text-gray-400 font-normal text-xs">(opcional)</span>
                    </label>
                    <textarea
                        name="notes"
                        value={formData.notes}
                        onChange={handleChange}
                        rows="2"
                        placeholder="Información adicional relevante..."
                        className={`${selectBase} resize-none`}
                    />
                </div>
            </div>

            {/* ═══════════════════════════════════════════════════════════════
                FOOTER: Botones
            ═══════════════════════════════════════════════════════════════ */}
            <div className="flex justify-end gap-3 pt-4 border-t border-gray-100">
                <SecondaryButton onClick={onCancel} type="button">
                    Cancelar
                </SecondaryButton>
                <PrimaryButton type="submit" disabled={isLoading}>
                    {isLoading ? (
                        <span className="flex items-center gap-2">
                            <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                            </svg>
                            Guardando...
                        </span>
                    ) : 'Agendar Cita'}
                </PrimaryButton>
            </div>
        </form>
    );
}
