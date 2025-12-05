// src/services/authService.js
// Wrapper para las funciones de autenticación del userService
// Mantiene una interfaz limpia y simple para el hook useAuth

import {
    loginUser,
    logoutUser,
    getCurrentUserData
} from './userService';

export const authService = {
    /**
     * Inicia sesión con email y contraseña
     * @param {string} email 
     * @param {string} password 
     * @returns {Promise<Object>} Datos del usuario autenticado
     */
    async login(email, password) {
        // 1. Autenticar con Firebase Auth
        await loginUser({ email, password });

        // 2. Obtener datos completos del usuario desde Firestore
        const userData = await getCurrentUserData();

        if (!userData) {
            throw new Error('No se pudieron obtener los datos del usuario');
        }

        // 3. Formatear datos para el contexto
        return {
            uid: userData.uid,
            email: userData.email,
            displayName: `${userData.firstName} ${userData.lastNameP}`,
            role: userData.role,
            companyId: userData.companyId,
            companyName: userData.companyName,
            firstName: userData.firstName,
            lastNameP: userData.lastNameP,
            lastNameM: userData.lastNameM,
            rut: userData.rut,
            phone: userData.phone,
        };
    },

    /**
     * Cierra la sesión del usuario actual
     * @returns {Promise<void>}
     */
    async logout() {
        await logoutUser();
    },

    /**
     * Obtiene los datos del usuario actualmente autenticado
     * @returns {Promise<Object|null>} Datos del usuario o null si no está autenticado
     */
    async getCurrentUser() {
        const userData = await getCurrentUserData();

        if (!userData) {
            return null;
        }

        return {
            uid: userData.uid,
            email: userData.email,
            displayName: `${userData.firstName} ${userData.lastNameP}`,
            role: userData.role,
            companyId: userData.companyId,
            companyName: userData.companyName,
            firstName: userData.firstName,
            lastNameP: userData.lastNameP,
            lastNameM: userData.lastNameM,
            rut: userData.rut,
            phone: userData.phone,
        };
    },
};
