import PageHeader from '../../components/layout/PageHeader';
import PageContainer from '../../components/layout/PageContainer';

export default function AgentDashboard() {
    return (
        <PageContainer
            header={
                <PageHeader
                    title="Dashboard del Agente"
                    subtitle="Bienvenido, aquí está el resumen de hoy"
                />
            }
        >
            {/* Contenido del dashboard - Por implementar */}
            <div className="text-center py-12">
                <p className="text-gray-500">Dashboard en construcción</p>
            </div>
        </PageContainer>
    );
}
