import { useState, useEffect } from 'react';
import { useAuthContext } from '../context/AuthContext';
import {
    getPatientsByCompanyId,
    createPatient as createPatientService,
    updatePatient as updatePatientService,
    deletePatient as deletePatientService
} from '../services/patientService';
import { showToast } from '../components/feedback/Toast';

export function usePatients() {
    const { companyId } = useAuthContext();
    const [patients, setPatients] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // Cargar pacientes al montar el componente
    useEffect(() => {
        if (!companyId) {
            setLoading(false);
            return;
        }

        loadPatients();
    }, [companyId]);

    const loadPatients = async () => {
        try {
            setLoading(true);
            setError(null);
            const data = await getPatientsByCompanyId(companyId);
            setPatients(data);
        } catch (err) {
            console.error('Error cargando pacientes:', err);
            setError(err.message);
            showToast.error('Error al cargar pacientes');
        } finally {
            setLoading(false);
        }
    };

    const createPatient = async (patientData) => {
        try {
            console.log('🔵 usePatients - createPatient llamado con:', patientData);
            console.log('🔵 companyId:', companyId);

            const dataToSend = {
                ...patientData,
                companyId,
                createdBy: companyId, // TODO: usar uid del usuario actual
            };

            console.log('🔵 Datos a enviar al servicio:', dataToSend);

            const newPatient = await createPatientService(dataToSend);

            console.log('✅ Paciente creado:', newPatient);

            // Actualizar lista local
            setPatients(prev => [...prev, newPatient]);
            showToast.success('Paciente creado exitosamente');
            return newPatient;
        } catch (err) {
            console.error('❌ Error creando paciente:', err);
            console.error('❌ Error message:', err.message);
            showToast.error('Error al crear paciente');
            throw err;
        }
    };

    const updatePatient = async (patientId, patientData) => {
        try {
            await updatePatientService(patientId, patientData);

            // Actualizar lista local
            setPatients(prev =>
                prev.map(p => p.id === patientId ? { ...p, ...patientData } : p)
            );
            showToast.success('Paciente actualizado exitosamente');
        } catch (err) {
            console.error('Error actualizando paciente:', err);
            showToast.error('Error al actualizar paciente');
            throw err;
        }
    };

    const deletePatient = async (patientId) => {
        try {
            await deletePatientService(patientId);

            // Actualizar lista local
            setPatients(prev => prev.filter(p => p.id !== patientId));
            showToast.success('Paciente eliminado exitosamente');
        } catch (err) {
            console.error('Error eliminando paciente:', err);
            showToast.error('Error al eliminar paciente');
            throw err;
        }
    };

    return {
        patients,
        loading,
        error,
        createPatient,
        updatePatient,
        deletePatient,
        refresh: loadPatients,
    };
}
