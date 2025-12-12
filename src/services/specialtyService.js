import { db } from "../firebase/firebaseConfig";
import {
  collection,
  addDoc,
  getDocs,
  deleteDoc,
  doc,
  query,
  where,
  Timestamp,
  updateDoc
} from "firebase/firestore";

// ✅ Renamed: addSpecialty → createSpecialty
// ✅ Added: description field
// ✅ Returns created specialty
export async function createSpecialty({ name, description, companyId }) {
  const trimmed = name.trim();
  if (!trimmed) throw new Error("El nombre no puede estar vacío");

  const q = query(
    collection(db, "specialties"),
    where("companyId", "==", companyId),
    where("name", "==", trimmed)
  );
  const snapshot = await getDocs(q);
  if (!snapshot.empty) throw new Error("Ya existe una especialidad con ese nombre");

  const newSpecialty = {
    name: trimmed,
    description: description?.trim() || '',
    companyId,
    createdAt: Timestamp.now(),
  };

  const docRef = await addDoc(collection(db, "specialties"), newSpecialty);
  return { id: docRef.id, ...newSpecialty };
}

// ✅ Renamed: getSpecialtiesByCompany → getSpecialtiesByCompanyId
export async function getSpecialtiesByCompanyId(companyId) {
  const q = query(collection(db, "specialties"), where("companyId", "==", companyId));
  const snapshot = await getDocs(q);
  return snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
}

export async function deleteSpecialty(id) {
  await deleteDoc(doc(db, "specialties", id));
}

// ✅ Updated to accept object with name and description
export async function updateSpecialty(specialtyId, { name, description }) {
  const trimmed = name.trim();
  if (!trimmed) throw new Error("El nombre no puede estar vacío");

  const specialtyRef = doc(db, "specialties", specialtyId);
  await updateDoc(specialtyRef, {
    name: trimmed,
    description: description?.trim() || '',
    updatedAt: Timestamp.now(),
  });
}
