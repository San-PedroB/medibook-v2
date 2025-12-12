import { createContext, useContext, useState, useEffect } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from '../firebase/firebaseConfig';
import { authService } from '../services/authService';
import { setUserOnline, setUserOffline } from '../services/userService';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Escuchar cambios en el estado de autenticación
        const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
            if (firebaseUser) {
                try {
                    // Obtener datos completos del usuario desde Firestore
                    const userData = await authService.getCurrentUser();
                    setUser(userData);

                    // ✅ Marcar usuario como online
                    await setUserOnline(firebaseUser.uid);
                } catch (error) {
                    console.error('Error al obtener datos del usuario:', error);
                    setUser(null);
                }
            } else {
                // ✅ Marcar usuario como offline si había uno antes
                if (user?.uid) {
                    await setUserOffline(user.uid);
                }
                setUser(null);
            }
            setLoading(false);
        });

        // ✅ Marcar como offline cuando se cierra la ventana/pestaña
        const handleBeforeUnload = () => {
            if (user?.uid) {
                // Usar navigator.sendBeacon para asegurar que se envíe antes de cerrar
                setUserOffline(user.uid);
            }
        };

        window.addEventListener('beforeunload', handleBeforeUnload);

        return () => {
            unsubscribe();
            window.removeEventListener('beforeunload', handleBeforeUnload);
        };
    }, [user?.uid]);

    const value = {
        user,
        loading,
        isAuthenticated: !!user,
        role: user?.role || null,
        companyId: user?.companyId || null,
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuthContext() {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuthContext debe usarse dentro de AuthProvider');
    }
    return context;
}
