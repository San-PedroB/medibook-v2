import { useAuth } from '../../hooks/useAuth';

export default function DashboardLayout({ role, children }) {
  const { user, logout } = useAuth();
  
  // El resto del componente permanece igual
  // Solo necesitamos usar user y logout del hook en lugar de props
  
  return (
    // ... código existente del DashboardLayout
  );
}
