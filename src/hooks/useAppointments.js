import { useState, useEffect } from 'react';
import { useAuthContext } from '../context/AuthContext';
import {
    getAppointmentsByCompanyId,
    createAppointment as createAppointmentService,
    updateAppointment as updateAppointmentService,
    cancelAppointment as cancelAppointmentService
} from '../services/appointmentService';
import { showToast } from '../components/feedback/Toast';

export function useAppointments() {
    const { companyId } = useAuthContext();
    const [appointments, setAppointments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        if (!companyId) {
            setLoading(false);
            return;
        }

        loadAppointments();
    }, [companyId]);

    const loadAppointments = async () => {
        try {
            setLoading(true);
            setError(null);
            const data = await getAppointmentsByCompanyId(companyId);
            setAppointments(data);
        } catch (err) {
            console.error('Error cargando citas:', err);
            setError(err.message);
            showToast.error('Error al cargar citas');
        } finally {
            setLoading(false);
        }
    };

    const createAppointment = async (appointmentData) => {
        try {
            const newAppointment = await createAppointmentService({
                ...appointmentData,
                companyId,
            });

            setAppointments(prev => [...prev, newAppointment]);
            showToast.success('Cita creada exitosamente');
            return newAppointment;
        } catch (err) {
            console.error('Error creando cita:', err);
            showToast.error('Error al crear cita');
            throw err;
        }
    };

    const updateAppointment = async (appointmentId, appointmentData) => {
        try {
            await updateAppointmentService(appointmentId, appointmentData);

            setAppointments(prev =>
                prev.map(a => a.id === appointmentId ? { ...a, ...appointmentData } : a)
            );
            showToast.success('Cita actualizada exitosamente');
        } catch (err) {
            console.error('Error actualizando cita:', err);
            showToast.error('Error al actualizar cita');
            throw err;
        }
    };

    const cancelAppointment = async (appointmentId) => {
        try {
            await cancelAppointmentService(appointmentId);

            setAppointments(prev =>
                prev.map(a => a.id === appointmentId ? { ...a, status: 'cancelled' } : a)
            );
            showToast.success('Cita cancelada exitosamente');
        } catch (err) {
            console.error('Error cancelando cita:', err);
            showToast.error('Error al cancelar cita');
            throw err;
        }
    };

    return {
        appointments,
        loading,
        error,
        createAppointment,
        updateAppointment,
        cancelAppointment,
        refresh: loadAppointments,
    };
}
