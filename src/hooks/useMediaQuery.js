import { useState, useEffect } from 'react';

/**
 * Hook genérico para media queries
 * @param {string} query - Media query CSS (ej: '(max-width: 768px)')
 * @returns {boolean} - true si la media query coincide
 * 
 * @example
 * const isMobile = useMediaQuery('(max-width: 768px)');
 * const isDarkMode = useMediaQuery('(prefers-color-scheme: dark)');
 */
export function useMediaQuery(query) {
    const [matches, setMatches] = useState(false);

    useEffect(() => {
        // Crear media query
        const media = window.matchMedia(query);

        // Establecer estado inicial
        setMatches(media.matches);

        // Listener para cambios
        const listener = (event) => setMatches(event.matches);

        // Agregar listener
        media.addEventListener('change', listener);

        // Cleanup
        return () => media.removeEventListener('change', listener);
    }, [query]);

    return matches;
}
