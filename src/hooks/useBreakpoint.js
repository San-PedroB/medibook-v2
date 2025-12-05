import { useMediaQuery } from './useMediaQuery';

/**
 * Hook para detectar breakpoints de Tailwind CSS
 * Breakpoints basados en Tailwind v4:
 * - mobile: < 768px
 * - tablet: 768px - 1023px
 * - desktop: >= 1024px
 * 
 * @returns {object} - Objeto con flags booleanos para cada breakpoint
 * 
 * @example
 * const { isMobile, isTablet, isDesktop } = useBreakpoint();
 * 
 * if (isMobile) {
 *   return <MobileMenu />;
 * }
 */
export function useBreakpoint() {
    const isMobile = useMediaQuery('(max-width: 767px)');
    const isTablet = useMediaQuery('(min-width: 768px) and (max-width: 1023px)');
    const isDesktop = useMediaQuery('(min-width: 1024px)');

    return {
        isMobile,
        isTablet,
        isDesktop,
        // Helpers adicionales
        isTabletOrMobile: isMobile || isTablet,
        isTabletOrDesktop: isTablet || isDesktop,
    };
}
