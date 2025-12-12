import { useState } from 'react';
import { collection, getDocs, updateDoc, doc } from 'firebase/firestore';
import { db } from '../../config/firebase';
import PrimaryButton from '../../components/buttons/PrimaryButton';
import SecondaryButton from '../../components/buttons/SecondaryButton';

// Mapeo de nombres de comunas a IDs
const comunaNameToId = {
    'Santiago': 'santiago',
    'Cerrillos': 'cerrillos',
    'Cerro Navia': 'cerro-navia',
    'Conchalí': 'conchali',
    'El Bosque': 'el-bosque',
    'Estación Central': 'estacion-central',
    'Huechuraba': 'huechuraba',
    'Independencia': 'independencia',
    'La Cisterna': 'la-cisterna',
    'La Florida': 'la-florida',
    'La Granja': 'la-granja',
    'La Pintana': 'la-pintana',
    'La Reina': 'la-reina',
    'Las Condes': 'las-condes',
    'Lo Barnechea': 'lo-barnechea',
    'Lo Espejo': 'lo-espejo',
    'Lo Prado': 'lo-prado',
    'Macul': 'macul',
    'Maipú': 'maipu',
    'Ñuñoa': 'nunoa',
    'Pedro Aguirre Cerda': 'pedro-aguirre-cerda',
    'Peñalolén': 'penalolen',
    'Providencia': 'providencia',
    'Pudahuel': 'pudahuel',
    'Quilicura': 'quilicura',
    'Quinta Normal': 'quinta-normal',
    'Recoleta': 'recoleta',
    'Renca': 'renca',
    'San Joaquín': 'san-joaquin',
    'San Miguel': 'san-miguel',
    'San Ramón': 'san-ramon',
    'Vitacura': 'vitacura',
    'Puente Alto': 'puente-alto',
    'Pirque': 'pirque',
    'San José de Maipo': 'san-jose-de-maipo',
    'Colina': 'colina',
    'Lampa': 'lampa',
    'Tiltil': 'tiltil',
    'San Bernardo': 'san-bernardo',
    'Buin': 'buin',
    'Calera de Tango': 'calera-de-tango',
    'Paine': 'paine',
    'Melipilla': 'melipilla',
    'Alhué': 'alhue',
    'Curacaví': 'curacavi',
    'María Pinto': 'maria-pinto',
    'San Pedro': 'san-pedro',
    'Talagante': 'talagante',
    'El Monte': 'el-monte',
    'Isla de Maipo': 'isla-de-maipo',
    'Padre Hurtado': 'padre-hurtado',
    'Peñaflor': 'penaflor',
};

export default function MigratePatients() {
    const [isRunning, setIsRunning] = useState(false);
    const [result, setResult] = useState(null);
    const [logs, setLogs] = useState([]);

    const addLog = (message) => {
        setLogs(prev => [...prev, message]);
        console.log(message);
    };

    const migratePatientData = async () => {
        addLog('🚀 Iniciando migración de datos de pacientes...');

        try {
            const patientsRef = collection(db, 'patients');
            const snapshot = await getDocs(patientsRef);

            let migratedCount = 0;
            let errorCount = 0;
            let skippedCount = 0;

            addLog(`📊 Total de pacientes encontrados: ${snapshot.size}`);

            for (const patientDoc of snapshot.docs) {
                const patient = patientDoc.data();
                const updates = {};
                let needsUpdate = false;

                // Migrar gender
                if (patient.gender) {
                    if (typeof patient.gender === 'object' && patient.gender.id) {
                        updates.gender = patient.gender.id;
                        needsUpdate = true;
                    }
                }

                // Migrar previsionType
                if (patient.previsionType) {
                    if (typeof patient.previsionType === 'object' && patient.previsionType.id) {
                        updates.previsionType = patient.previsionType.id;
                        needsUpdate = true;
                    }
                }

                // Migrar comuna
                if (patient.address?.comuna) {
                    const comuna = patient.address.comuna;

                    if (typeof comuna === 'object' && comuna.id) {
                        updates['address.comuna'] = comuna.id;
                        needsUpdate = true;
                    } else if (typeof comuna === 'string') {
                        const comunaId = comunaNameToId[comuna];
                        if (comunaId) {
                            updates['address.comuna'] = comunaId;
                            needsUpdate = true;
                        } else {
                            addLog(`⚠️ Paciente ${patientDoc.id}: comuna no encontrada: "${comuna}"`);
                        }
                    }
                }

                if (needsUpdate) {
                    try {
                        await updateDoc(doc(db, 'patients', patientDoc.id), updates);
                        migratedCount++;
                        addLog(`✅ Paciente ${patientDoc.id} migrado`);
                    } catch (error) {
                        errorCount++;
                        addLog(`❌ Error en ${patientDoc.id}: ${error.message}`);
                    }
                } else {
                    skippedCount++;
                }
            }

            addLog('\n📈 Resumen:');
            addLog(`✅ Migrados: ${migratedCount}`);
            addLog(`⏭️ Omitidos: ${skippedCount}`);
            addLog(`❌ Errores: ${errorCount}`);

            return {
                success: true,
                migrated: migratedCount,
                skipped: skippedCount,
                errors: errorCount
            };

        } catch (error) {
            addLog(`💥 Error fatal: ${error.message}`);
            return {
                success: false,
                error: error.message
            };
        }
    };

    const handleMigrate = async () => {
        if (!window.confirm('⚠️ ¿Estás seguro de ejecutar la migración?\n\nEsto actualizará TODOS los pacientes en Firestore.\nEsta acción es IRREVERSIBLE.')) {
            return;
        }

        setIsRunning(true);
        setResult(null);

        try {
            const migrationResult = await migratePatientData();
            setResult(migrationResult);
        } catch (error) {
            setResult({
                success: false,
                error: error.message
            });
        } finally {
            setIsRunning(false);
        }
    };

    return (
        <div className="max-w-2xl mx-auto p-6">
            <div className="card">
                <h1 className="text-2xl font-bold mb-4">Migración de Datos de Pacientes</h1>

                <div className="mb-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                    <h2 className="font-semibold text-yellow-800 mb-2">⚠️ Advertencia</h2>
                    <p className="text-sm text-yellow-700">
                        Este script actualizará los campos de selección (género, previsión, comuna)
                        de TODOS los pacientes existentes para usar el nuevo formato de IDs.
                    </p>
                    <p className="text-sm text-yellow-700 mt-2">
                        <strong>Solo ejecutar UNA VEZ.</strong> Ejecutar múltiples veces no causará problemas,
                        pero es innecesario.
                    </p>
                </div>

                <div className="mb-6">
                    <h3 className="font-semibold mb-2">¿Qué hace este script?</h3>
                    <ul className="list-disc list-inside text-sm text-gray-600 space-y-1">
                        <li>Convierte <code>gender</code> de objeto/string a solo ID</li>
                        <li>Convierte <code>previsionType</code> de objeto/string a solo ID</li>
                        <li>Convierte <code>comuna</code> de nombre completo a ID</li>
                        <li>Omite pacientes que ya están en formato correcto</li>
                    </ul>
                </div>

                <div className="flex gap-3">
                    <PrimaryButton
                        onClick={handleMigrate}
                        loading={isRunning}
                        disabled={isRunning}
                    >
                        {isRunning ? 'Migrando...' : 'Ejecutar Migración'}
                    </PrimaryButton>

                    {result && (
                        <SecondaryButton onClick={() => setResult(null)}>
                            Limpiar Resultado
                        </SecondaryButton>
                    )}
                </div>

                {result && (
                    <div className={`mt-6 p-4 rounded-lg ${result.success ? 'bg-green-50 border border-green-200' : 'bg-red-50 border border-red-200'}`}>
                        <h3 className={`font-semibold mb-2 ${result.success ? 'text-green-800' : 'text-red-800'}`}>
                            {result.success ? '✅ Migración Completada' : '❌ Error en Migración'}
                        </h3>

                        {result.success ? (
                            <div className="text-sm space-y-1">
                                <p className="text-green-700">✅ Migrados: <strong>{result.migrated}</strong></p>
                                <p className="text-green-700">⏭️ Omitidos (ya correctos): <strong>{result.skipped}</strong></p>
                                <p className="text-green-700">❌ Errores: <strong>{result.errors}</strong></p>
                            </div>
                        ) : (
                            <p className="text-sm text-red-700">{result.error}</p>
                        )}
                    </div>
                )}

                <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                    <h3 className="font-semibold text-blue-800 mb-2">💡 Consejo</h3>
                    <p className="text-sm text-blue-700">
                        Después de ejecutar la migración, verifica que los pacientes existentes
                        ahora muestren correctamente los campos de selección al editarlos.
                    </p>
                </div>
            </div>
        </div>
    );
}
