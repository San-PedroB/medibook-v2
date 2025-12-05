import { useState, useEffect } from 'react';
import { useAuthContext } from '../context/AuthContext';
import {
    getDoctorsByCompanyId,
    createDoctor as createDoctorService,
    updateDoctor as updateDoctorService,
    deleteDoctor as deleteDoctorService
} from '../services/doctorService';
import { showToast } from '../components/feedback/Toast';

export function useDoctors() {
    const { companyId } = useAuthContext();
    const [doctors, setDoctors] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        if (!companyId) {
            setLoading(false);
            return;
        }

        loadDoctors();
    }, [companyId]);

    const loadDoctors = async () => {
        try {
            setLoading(true);
            setError(null);
            const data = await getDoctorsByCompanyId(companyId);
            setDoctors(data);
        } catch (err) {
            console.error('Error cargando médicos:', err);
            setError(err.message);
            showToast.error('Error al cargar médicos');
        } finally {
            setLoading(false);
        }
    };

    const createDoctor = async (doctorData) => {
        try {
            const newDoctor = await createDoctorService({
                ...doctorData,
                companyId,
            });

            setDoctors(prev => [...prev, newDoctor]);
            showToast.success('Médico creado exitosamente');
            return newDoctor;
        } catch (err) {
            console.error('Error creando médico:', err);
            showToast.error('Error al crear médico');
            throw err;
        }
    };

    const updateDoctor = async (doctorId, doctorData) => {
        try {
            await updateDoctorService(doctorId, doctorData);

            setDoctors(prev =>
                prev.map(d => d.id === doctorId ? { ...d, ...doctorData } : d)
            );
            showToast.success('Médico actualizado exitosamente');
        } catch (err) {
            console.error('Error actualizando médico:', err);
            showToast.error('Error al actualizar médico');
            throw err;
        }
    };

    const deleteDoctor = async (doctorId) => {
        try {
            await deleteDoctorService(doctorId);

            setDoctors(prev => prev.filter(d => d.id !== doctorId));
            showToast.success('Médico eliminado exitosamente');
        } catch (err) {
            console.error('Error eliminando médico:', err);
            showToast.error('Error al eliminar médico');
            throw err;
        }
    };

    return {
        doctors,
        loading,
        error,
        createDoctor,
        updateDoctor,
        deleteDoctor,
        refresh: loadDoctors,
    };
}
