/**
 * Script de migración para actualizar pacientes existentes
 * Convierte los campos de selección de objetos/strings a solo IDs
 * 
 * IMPORTANTE: Ejecutar solo UNA VEZ
 */

import { collection, getDocs, updateDoc, doc } from 'firebase/firestore';
import { db } from '../config/firebase';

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

export async function migratePatientData() {
    console.log('🚀 Iniciando migración de datos de pacientes...');

    try {
        // Obtener todos los pacientes
        const patientsRef = collection(db, 'patients');
        const snapshot = await getDocs(patientsRef);

        let migratedCount = 0;
        let errorCount = 0;
        let skippedCount = 0;

        console.log(`📊 Total de pacientes encontrados: ${snapshot.size}`);

        for (const patientDoc of snapshot.docs) {
            const patient = patientDoc.data();
            const updates = {};
            let needsUpdate = false;

            // Migrar gender
            if (patient.gender) {
                if (typeof patient.gender === 'object' && patient.gender.id) {
                    // Ya es un objeto, extraer solo el ID
                    updates.gender = patient.gender.id;
                    needsUpdate = true;
                } else if (typeof patient.gender === 'string' && patient.gender.length > 2) {
                    // Es un string largo (nombre), necesita conversión manual
                    console.warn(`⚠️ Paciente ${patientDoc.id}: gender es un string largo: "${patient.gender}"`);
                    // Asumir que ya está en formato correcto si es corto
                }
            }

            // Migrar previsionType
            if (patient.previsionType) {
                if (typeof patient.previsionType === 'object' && patient.previsionType.id) {
                    // Ya es un objeto, extraer solo el ID
                    updates.previsionType = patient.previsionType.id;
                    needsUpdate = true;
                } else if (typeof patient.previsionType === 'string' && patient.previsionType.length > 10) {
                    // Es un string largo (nombre), necesita conversión manual
                    console.warn(`⚠️ Paciente ${patientDoc.id}: previsionType es un string largo: "${patient.previsionType}"`);
                }
            }

            // Migrar comuna
            if (patient.address?.comuna) {
                const comuna = patient.address.comuna;

                if (typeof comuna === 'object' && comuna.id) {
                    // Ya es un objeto, extraer solo el ID
                    updates['address.comuna'] = comuna.id;
                    needsUpdate = true;
                } else if (typeof comuna === 'string') {
                    // Es un string, convertir nombre a ID
                    const comunaId = comunaNameToId[comuna];
                    if (comunaId) {
                        updates['address.comuna'] = comunaId;
                        needsUpdate = true;
                    } else {
                        console.warn(`⚠️ Paciente ${patientDoc.id}: comuna no encontrada en mapeo: "${comuna}"`);
                    }
                }
            }

            // Aplicar actualizaciones si es necesario
            if (needsUpdate) {
                try {
                    await updateDoc(doc(db, 'patients', patientDoc.id), updates);
                    migratedCount++;
                    console.log(`✅ Paciente ${patientDoc.id} migrado exitosamente`);
                } catch (error) {
                    errorCount++;
                    console.error(`❌ Error al migrar paciente ${patientDoc.id}:`, error);
                }
            } else {
                skippedCount++;
                console.log(`⏭️ Paciente ${patientDoc.id} ya está en formato correcto`);
            }
        }

        console.log('\n📈 Resumen de migración:');
        console.log(`✅ Migrados: ${migratedCount}`);
        console.log(`⏭️ Omitidos (ya correctos): ${skippedCount}`);
        console.log(`❌ Errores: ${errorCount}`);
        console.log('✨ Migración completada!');

        return {
            success: true,
            migrated: migratedCount,
            skipped: skippedCount,
            errors: errorCount
        };

    } catch (error) {
        console.error('💥 Error fatal en la migración:', error);
        return {
            success: false,
            error: error.message
        };
    }
}

// Función helper para ejecutar desde la consola del navegador
window.migratePatients = migratePatientData;
