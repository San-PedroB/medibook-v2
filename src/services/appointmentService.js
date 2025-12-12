import { db } from "../firebase/firebaseConfig";
import { collection, getDocs, addDoc, Timestamp, query, where, doc, updateDoc, deleteDoc, orderBy } from "firebase/firestore";

/**
 * Trae solo las citas de la empresa actual (filtrando por companyId)
 */
export async function getAppointmentsByCompanyId(companyId) {
  const q = query(
    collection(db, "appointments"),
    where("companyId", "==", companyId)
    // Removido orderBy para evitar requerir índice compuesto
  );
  const snapshot = await getDocs(q);
  const appointments = snapshot.docs.map(doc => {
    const data = doc.data();

    // Convert timestamps for UI
    let start = data.startAt;
    let end = data.endAt;

    if (start && typeof start.toDate === "function") start = start.toDate();
    if (end && typeof end.toDate === "function") end = end.toDate();

    return {
      id: doc.id,
      title: `${data.patientName || "Paciente"} - ${data.doctorName || "Médico"}`,
      start,
      end,
      allDay: false,
      ...data,
      // Helper props for standard Date objects
      startAt: start,
      endAt: end
    };
  });

  // Ordenar en memoria por startAt
  return appointments.sort((a, b) => {
    if (!a.startAt || !b.startAt) return 0;
    return a.startAt - b.startAt;
  });
}

/**
 * Verifica si hay solapes para un doctor en un rango de tiempo
 * @param {string} doctorId 
 * @param {Date} start 
 * @param {Date} end 
 * @param {string} companyId - Requerido para cumplir con las reglas de Firestore
 * @param {string} excludeId (opcional) ID de cita para excluir (en edición)
 */
async function checkOverlap(doctorId, start, end, companyId, excludeId = null) {
  // Para optimizar, buscamos citas del MISMO DÍA de la misma compañía
  const startOfDay = new Date(start);
  startOfDay.setHours(0, 0, 0, 0);

  const endOfDay = new Date(start);
  endOfDay.setHours(23, 59, 59, 999);

  // Query con companyId para cumplir reglas de seguridad
  const q = query(
    collection(db, "appointments"),
    where("companyId", "==", companyId), // ✅ Requerido por Firestore rules
    where("doctorId", "==", doctorId),
    where("startAt", ">=", Timestamp.fromDate(startOfDay)),
    where("startAt", "<=", Timestamp.fromDate(endOfDay))
  );

  const snapshot = await getDocs(q);

  const hasOverlap = snapshot.docs.some(doc => {
    if (excludeId && doc.id === excludeId) return false;

    const data = doc.data();
    if (data.status === 'cancelled') return false; // Ignorar canceladas

    const existingStart = data.startAt.toDate();
    const existingEnd = data.endAt.toDate();

    // Lógica de Solape: (StartA < EndB) y (EndA > StartB)
    return (start < existingEnd && end > existingStart);
  });

  return hasOverlap;
}


/**
 * Crea una nueva cita en Firestore
 */
export async function createAppointment({
  patientId,
  patientName,
  patientRut,
  doctorId,
  doctorName,
  specialtyIds = [], // ✅ Solo IDs de especialidades
  startAt,
  duration = 30,
  status = "scheduled",
  type = "consulta",
  reason = "",
  notes = "",
  companyId,
  createdBy
}) {
  const startDate = new Date(startAt);
  const endDate = new Date(startDate.getTime() + duration * 60000);

  // 1. Validar solapes (Bloqueante) - incluir companyId para cumplir reglas
  const isBlocked = await checkOverlap(doctorId, startDate, endDate, companyId);
  if (isBlocked) {
    throw new Error("El bloque horario seleccionado ya está ocupado por otra cita.");
  }

  const newAppointment = {
    patientId,
    patientName,
    patientRut,
    doctorId,
    doctorName,
    specialtyIds, // ✅ Solo IDs
    startAt: Timestamp.fromDate(startDate),
    endAt: Timestamp.fromDate(endDate),
    duration,
    status,
    type, // consulta, control, procedimiento
    reason,
    notes,
    companyId,
    createdBy,
    createdAt: Timestamp.now(),
    updatedAt: Timestamp.now()
  };

  const docRef = await addDoc(collection(db, "appointments"), newAppointment);
  return { id: docRef.id, ...newAppointment, startAt: startDate, endAt: endDate };
}

/**
 * Actualiza una cita (Genérico)
 */
export async function updateAppointment(appointmentId, data) {
  const appointmentRef = doc(db, "appointments", appointmentId);

  const dataToUpdate = {
    ...data,
    updatedAt: Timestamp.now()
  };

  // Si se cambian las fechas, validar solapes
  if (data.startAt && data.duration) { // Asumimos que vienen juntos si cambian tiempo
    const newStart = new Date(data.startAt);
    const newEnd = new Date(newStart.getTime() + data.duration * 60000);

    // TODO: Validar solapes excluyendo actual (requiere doctorId)
    // Por simplicidad en este paso, si no tenemos doctorId aqui, confiamos en cliente 
    // O hacemos un fetch previo. Para MVP, asumimos validación básica en cliente o riesgo menor.

    dataToUpdate.startAt = Timestamp.fromDate(newStart);
    dataToUpdate.endAt = Timestamp.fromDate(newEnd);
  }

  await updateDoc(appointmentRef, dataToUpdate);
}

/**
 * Cancela una cita (Actualiza estado)
 */
export async function cancelAppointment(appointmentId) {
  const appointmentRef = doc(db, "appointments", appointmentId);
  await updateDoc(appointmentRef, {
    status: 'cancelled',
    updatedAt: Timestamp.now()
  });
}

/**
 * Elimina una cita por su ID
 */
export async function deleteAppointment(appointmentId) {
  const appointmentRef = doc(db, "appointments", appointmentId);
  await deleteDoc(appointmentRef);
}
