import { useState, useEffect } from 'react';
import { useAuthContext } from '../context/AuthContext';
import {
    getSpecialtiesByCompanyId,
    createSpecialty as createSpecialtyService,
    updateSpecialty as updateSpecialtyService,
    deleteSpecialty as deleteSpecialtyService
} from '../services/specialtyService';
import { showToast } from '../components/feedback/Toast';

export function useSpecialties() {
    const { companyId } = useAuthContext();
    const [specialties, setSpecialties] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        if (!companyId) {
            setLoading(false);
            return;
        }

        loadSpecialties();
    }, [companyId]);

    const loadSpecialties = async () => {
        try {
            setLoading(true);
            setError(null);
            const data = await getSpecialtiesByCompanyId(companyId);
            setSpecialties(data);
        } catch (err) {
            console.error('Error cargando especialidades:', err);
            setError(err.message);
            showToast.error('Error al cargar especialidades');
        } finally {
            setLoading(false);
        }
    };

    const createSpecialty = async (specialtyData) => {
        try {
            const newSpecialty = await createSpecialtyService({
                ...specialtyData,
                companyId,
            });

            setSpecialties(prev => [...prev, newSpecialty]);
            showToast.success('Especialidad creada exitosamente');
            return newSpecialty;
        } catch (err) {
            console.error('Error creando especialidad:', err);
            showToast.error('Error al crear especialidad');
            throw err;
        }
    };

    const updateSpecialty = async (specialtyId, specialtyData) => {
        try {
            await updateSpecialtyService(specialtyId, specialtyData);

            setSpecialties(prev =>
                prev.map(s => s.id === specialtyId ? { ...s, ...specialtyData } : s)
            );
            showToast.success('Especialidad actualizada exitosamente');
        } catch (err) {
            console.error('Error actualizando especialidad:', err);
            showToast.error('Error al actualizar especialidad');
            throw err;
        }
    };

    const deleteSpecialty = async (specialtyId) => {
        try {
            await deleteSpecialtyService(specialtyId);

            setSpecialties(prev => prev.filter(s => s.id !== specialtyId));
            showToast.success('Especialidad eliminada exitosamente');
        } catch (err) {
            console.error('Error eliminando especialidad:', err);
            showToast.error('Error al eliminar especialidad');
            throw err;
        }
    };

    return {
        specialties,
        loading,
        error,
        createSpecialty,
        updateSpecialty,
        deleteSpecialty,
        refresh: loadSpecialties,
    };
}
