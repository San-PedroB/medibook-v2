import { db } from "../firebase/firebaseConfig";
import { collection, getDocs, addDoc, Timestamp, query, where, doc, getDoc, updateDoc, deleteDoc } from "firebase/firestore";




/**
 * Trae solo las citas de la empresa actual (filtrando por companyId)
 */
export async function getAppointmentsByCompany(companyId) {
  const q = query(
    collection(db, "appointments"),
    where("companyId", "==", companyId)
  );
  const snapshot = await getDocs(q);
  return snapshot.docs.map(doc => {
    const data = doc.data();

    let start = data.start;
    let end = data.end;

    if (start && typeof start.toDate === "function") {
      start = start.toDate().toISOString();
    }
    if (end && typeof end.toDate === "function") {
      end = end.toDate().toISOString();
    }

    return {
      id: doc.id,
      title: `${data.patientName || "Paciente"} - ${data.doctorName || "Médico"}`,
      start,
      end,
      doctorName: data.doctorName,
      patientName: data.patientName,
      specialties: data.specialties, // <-- Array de especialidades o string
      notes: data.notes,
      status: data.status,
      extendedProps: {
        ...data,
        id: doc.id,
        start,
        end
      }
    };
  });
}


/**
 * Crea una nueva cita en Firestore
 */
export async function createAppointment({
  patientId,
  patientName,
  doctorId,
  doctorName,
  appointmentDate,
  status = "scheduled",
  reason = "",
  notes = "",
  companyId,
  createdBy
}) {
  // Convertir fecha a Timestamp de Firebase
  const appointmentTimestamp = Timestamp.fromDate(new Date(appointmentDate));

  // Obtener las especialidades del doctor
  let specialties = [];
  try {
    const doctorRef = doc(db, "doctors", doctorId);
    const doctorSnap = await getDoc(doctorRef);
    if (doctorSnap.exists()) {
      specialties = doctorSnap.data().specialties || [];
    }
  } catch (error) {
    specialties = [];
  }

  // Crear el objeto de la cita
  const newAppointment = {
    patientId,
    patientName,
    doctorId,
    doctorName,
    specialties,
    appointmentDate: appointmentTimestamp,
    status,
    reason,
    notes,
    companyId,
    createdBy,
    createdAt: Timestamp.now()
  };

  const docRef = await addDoc(collection(db, "appointments"), newAppointment);
  return docRef.id;
}

/**
 * Actualiza el estado de una cita por su ID
 */
export async function updateAppointmentStatus(appointmentId, newStatus) {
  const appointmentRef = doc(db, "appointments", appointmentId);
  await updateDoc(appointmentRef, { status: newStatus });
}

/**
 * Elimina una cita por su ID
 */
export async function deleteAppointment(appointmentId) {
  const appointmentRef = doc(db, "appointments", appointmentId);
  await deleteDoc(appointmentRef);
}







