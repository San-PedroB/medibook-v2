import { useState, useEffect } from 'react';
import { useAuthContext } from '../context/AuthContext';
import {
    registerAgent,
    updateAgentById,
    deleteAgentById,
    updateAgentPassword
} from '../services/userService';
import { showToast } from '../components/feedback/Toast';
import { collection, query, where, orderBy, onSnapshot } from 'firebase/firestore';
import { db } from '../firebase/firebaseConfig';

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

        // ✅ Usar onSnapshot para actualizaciones en tiempo real
        const q = query(
            collection(db, "users"),
            where("role", "==", "agent"),
            where("companyId", "==", companyId),
            orderBy("createdAt", "desc")
        );

        const unsubscribe = onSnapshot(q,
            (snapshot) => {
                const agentsData = snapshot.docs.map(doc => ({
                    id: doc.id,
                    ...doc.data()
                }));
                setAgents(agentsData);
                setLoading(false);
                setError(null);
            },
            (err) => {
                console.error('Error cargando agentes:', err);
                setError(err.message);
                showToast.error('Error al cargar agentes');
                setLoading(false);
            }
        );

        // Cleanup: desuscribirse cuando el componente se desmonte
        return () => unsubscribe();
    }, [companyId]);

    const createAgent = async (agentData) => {
        try {
            const result = await registerAgent(agentData);
            // ✅ No necesitamos recargar, onSnapshot lo hará automáticamente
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
            // ✅ No necesitamos actualizar manualmente, onSnapshot lo hará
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
    };
}
