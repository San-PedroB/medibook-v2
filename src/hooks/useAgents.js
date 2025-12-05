import { useState, useEffect } from 'react';
import { useAuthContext } from '../context/AuthContext';
import {
    getAgentsByCompanyId,
    registerAgent,
    updateAgentById,
    deleteAgentById,
    updateAgentPassword
} from '../services/userService';
import { showToast } from '../components/feedback/Toast';

export function useAgents() {
    const { companyId } = useAuthContext();
    const [agents, setAgents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        if (!companyId) {
            setLoading(false);
            return;
        }

        loadAgents();
    }, [companyId]);

    const loadAgents = async () => {
        try {
            setLoading(true);
            setError(null);
            const data = await getAgentsByCompanyId(companyId);
            setAgents(data);
        } catch (err) {
            console.error('Error cargando agentes:', err);
            setError(err.message);
            showToast.error('Error al cargar agentes');
        } finally {
            setLoading(false);
        }
    };

    const createAgent = async (agentData) => {
        try {
            const result = await registerAgent(agentData);

            // Recargar lista para obtener el agente recién creado
            await loadAgents();
            showToast.success('Agente creado exitosamente');
            return result;
        } catch (err) {
            console.error('Error creando agente:', err);
            showToast.error('Error al crear agente');
            throw err;
        }
    };

    const updateAgent = async (agentId, agentData) => {
        try {
            await updateAgentById(agentId, agentData);

            setAgents(prev =>
                prev.map(a => a.id === agentId ? { ...a, ...agentData } : a)
            );
            showToast.success('Agente actualizado exitosamente');
        } catch (err) {
            console.error('Error actualizando agente:', err);
            showToast.error('Error al actualizar agente');
            throw err;
        }
    };

    const deleteAgent = async (agentId) => {
        try {
            await deleteAgentById(agentId);

            setAgents(prev => prev.filter(a => a.id !== agentId));
            showToast.success('Agente eliminado exitosamente');
        } catch (err) {
            console.error('Error eliminando agente:', err);
            showToast.error('Error al eliminar agente');
            throw err;
        }
    };

    const changePassword = async (agentId, newPassword) => {
        try {
            await updateAgentPassword({ agentId, newPassword });
            showToast.success('Contraseña actualizada exitosamente');
        } catch (err) {
            console.error('Error actualizando contraseña:', err);
            showToast.error('Error al actualizar contraseña');
            throw err;
        }
    };

    return {
        agents,
        loading,
        error,
        createAgent,
        updateAgent,
        deleteAgent,
        changePassword,
        refresh: loadAgents,
    };
}
