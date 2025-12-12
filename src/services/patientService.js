// src/services/patientService.js
import { db } from "../firebase/firebaseConfig";
import { collection, query, where, getDocs, addDoc, Timestamp } from "firebase/firestore";
import { validateFields } from "../utils/formUtils";
import { doc, updateDoc, deleteDoc, getDoc, orderBy } from "firebase/firestore";

/**
 * Crea un nuevo paciente en Firestore, validando campos obligatorios.
 */
// src/services/patientService.js
export async function createPatient({
  firstName,
  lastNameP,
  lastNameM,
  rut,
  phone,
  email,
  birthDate,
  previsionType,
  address,
  gender,
  emergencyContact,
  allergies,
  companyId,
  createdBy
}) {
  console.log('🟢 patientService - createPatient llamado');
  console.log('🟢 Parámetros recibidos:', { firstName, lastNameP, lastNameM, rut, phone, email, birthDate, previsionType, address, gender, emergencyContact, allergies, companyId, createdBy });

  const data = {
    firstName,
    lastNameP,
    lastNameM,
    rut,
    phone,
    email,
    birthDate,
    previsionType,
    address,
    gender,
    emergencyContact,
    allergies,
    companyId,
    createdBy,
    createdAt: Timestamp.now()
  };

  console.log('🟢 Objeto data construido:', data);

  const requiredFields = [
    "firstName",
    "lastNameP",
    "lastNameM",
    "rut",
    "phone",
    "email",
    "birthDate",
    "previsionType",
    "address",
    "gender",
    "companyId",
    "createdBy"
  ];

  // 🚩 Corregido: genera un array de valores de los campos requeridos
  const values = requiredFields.map(key => data[key]);

  console.log('🟢 Valores de campos requeridos:', values);

  if (!validateFields(values)) {
    console.error('❌ Validación falló');
    throw new Error("Complete correctamente todos los campos.");
  }

  console.log('✅ Validación pasada');

  // Verificar si ya existe un paciente con el mismo RUT en la misma compañía
  const q = query(
    collection(db, "patients"),
    where("rut", "==", rut),
    where("companyId", "==", companyId)
  );

  console.log('🟢 Verificando duplicados...');
  const querySnapshot = await getDocs(q);

  if (!querySnapshot.empty) {
    console.error('❌ RUT duplicado');
    throw new Error("Ya existe un paciente registrado con este RUT.");
  }

  console.log('✅ No hay duplicados');
  console.log('🟢 Guardando en Firestore...');

  const docRef = await addDoc(collection(db, "patients"), data);

  console.log('✅ Paciente guardado con ID:', docRef.id);

  return { id: docRef.id, ...data };
}


/**
 * Obtiene la lista de pacientes filtrados por companyId.
 */
export async function getPatientsByCompanyId(companyId) {
  const q = query(
    collection(db, "patients"),
    where("companyId", "==", companyId),
    orderBy("lastNameP", "asc"),
    orderBy("lastNameM", "asc")
  );
  const snapshot = await getDocs(q);
  return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
}



/**
 * Obtiene un paciente por su ID.
 * @param {string} patientId - ID del paciente.
 * @returns {Promise<Object>} Datos del paciente con su ID.
 * @throws Error si no se proporciona ID o paciente no existe.
 */
export async function getPatientById(patientId) {
  if (!patientId) throw new Error("No se proporcionó el ID del paciente.");

  const patientRef = doc(db, "patients", patientId);
  const snap = await getDoc(patientRef);

  if (!snap.exists()) throw new Error("Paciente no encontrado.");

  const data = snap.data();
  if (data.birthDate && typeof data.birthDate.toDate === 'function') {
    data.birthDate = data.birthDate.toDate();
  }

  return { id: snap.id, ...data };
}

/**
 * Actualiza un paciente existente en Firestore, validando campos obligatorios.
 */
export async function updatePatient(patientId, fields) {
  // Lista de campos obligatorios para edición
  const requiredFields = [
    "firstName",
    "lastNameP",
    "lastNameM",
    "rut",
    "phone",
    "email",
    "birthDate",
    "previsionType",
    "address",
    "gender"
    // companyId y createdBy normalmente NO se actualizan en update
    // emergencyContact y allergies son opcionales
  ];

  // 🚩 Genera un array de valores de los campos requeridos
  const values = requiredFields.map(key => fields[key]);

  if (!validateFields(values)) {
    throw new Error("Complete correctamente todos los campos.");
  }

  // Verificar si ya existe OTRO paciente con el mismo RUT en la misma compañía
  // Primero necesitamos obtener el companyId del paciente actual si no viene en fields
  let companyId = fields.companyId;

  if (!companyId) {
    const currentDoc = await getDoc(doc(db, "patients", patientId));
    if (currentDoc.exists()) {
      companyId = currentDoc.data().companyId;
    }
  }

  if (companyId && fields.rut) {
    const q = query(
      collection(db, "patients"),
      where("rut", "==", fields.rut),
      where("companyId", "==", companyId)
    );
    const querySnapshot = await getDocs(q);

    // Filtrar para asegurarse de que no sea el mismo paciente que estamos editando
    const duplicate = querySnapshot.docs.find(doc => doc.id !== patientId);

    if (duplicate) {
      throw new Error("Ya existe otro paciente registrado con este RUT.");
    }
  }

  const patientRef = doc(db, "patients", patientId);

  // Agrega opcionalmente updatedAt
  await updateDoc(patientRef, {
    ...fields,
    updatedAt: new Date()
  });
}

/**
 * Elimina un paciente por su ID.
 * @param {string} patientId - ID del paciente a eliminar.
 * @returns {Promise<void>}
 */
export async function deletePatient(patientId) {
  if (!patientId) {
    throw new Error("No se proporcionó el ID del paciente.");
  }
  const patientRef = doc(db, "patients", patientId);
  await deleteDoc(patientRef);
}

// src/services/patientService.js



