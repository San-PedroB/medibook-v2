// src/services/userService.js
import { auth, db } from "../firebase/firebaseConfig";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut
} from "firebase/auth";
import {
  doc,
  setDoc,
  getDoc,
  updateDoc,
  serverTimestamp,
  query,
  collection,
  where,
  orderBy,
  getDocs
} from "firebase/firestore";

export async function getAdminsByCompanyId(companyId) {
  const q = query(
    collection(db, "users"),
    where("role", "==", "admin"),
    where("companyId", "==", companyId)
  );
  const snapshot = await getDocs(q);
  return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
}


/**
 * Registra un nuevo agente usando Cloud Function protegida
 */
export async function registerAgent({ firstName, lastNameP, lastNameM, rut, phone, email, password }) {
  const currentUser = auth.currentUser;
  if (!currentUser) throw new Error("No hay usuario autenticado.");

  const token = await currentUser.getIdToken(true);
  const response = await fetch(
    "https://us-central1-medibook-60739.cloudfunctions.net/createAgentUserHttp",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({ firstName, lastNameP, lastNameM, rut, phone, email, password })
    }
  );
  const result = await response.json();
  if (!response.ok) {
    console.error("❌ Error desde el backend:", result);
    throw new Error("Error al crear agente");
  }
  return result;
}

/**
 * Login de usuario (admin o agente)
 */
export async function loginUser({ email, password }) {
  const userCredential = await signInWithEmailAndPassword(auth, email, password);
  return userCredential.user;
}

/**
 * Obtiene datos del usuario actual desde Firestore
 */
export async function getCurrentUserData() {
  const user = auth.currentUser;
  if (!user) return null;
  const userRef = doc(db, "users", user.uid);
  const userSnap = await getDoc(userRef);
  if (!userSnap.exists()) return null;
  return { uid: user.uid, ...userSnap.data() };
}

/**
 * Logout
 */
export async function logoutUser() {
  await signOut(auth);
}


/**
 * Elimina un agente usando tu Cloud Function
 */
export async function deleteAgentById(agentId) {
  const currentUser = auth.currentUser;
  if (!currentUser) throw new Error("No hay usuario autenticado");
  const token = await currentUser.getIdToken(true);

  const response = await fetch(
    "https://us-central1-medibook-60739.cloudfunctions.net/createAgentUserHttp/delete",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ agentId }),
    }
  );
  const result = await response.json();
  if (!response.ok) {
    console.error("❌ Error desde el backend:", result.error);
    throw new Error(result.error || "Error al eliminar agente");
  }
  return result;
}

/**
 * Obtiene agentes por companyId
 */
export async function getAgentsByCompanyId(companyId) {
  const q = query(
    collection(db, "users"),
    where("role", "==", "agent"),
    where("companyId", "==", companyId),
    orderBy("createdAt", "desc")
  );
  const snapshot = await getDocs(q);
  return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
}

/**
 * Actualiza campos de un agente
 */
export async function updateAgentById(agentId, updatedFields) {
  const token = await auth.currentUser.getIdToken(true);
  const response = await fetch(
    "https://us-central1-medibook-60739.cloudfunctions.net/createAgentUserHttp/update",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ agentId, ...updatedFields }),
    }
  );
  const result = await response.json();
  if (!response.ok) throw new Error(result.error || "Error al actualizar agente");
  return result;
}


/**
 * Actualiza contraseña de agente via tu Cloud Function
 */
export async function updateAgentPassword({ agentId, newPassword }) {
  const currentUser = auth.currentUser;
  if (!currentUser) throw new Error("No hay usuario autenticado");
  const token = await currentUser.getIdToken(true);

  const response = await fetch(
    "https://us-central1-medibook-60739.cloudfunctions.net/createAgentUserHttp/update-password",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ agentId, newPassword }),
    }
  );
  const result = await response.json();
  if (!response.ok) {
    console.error("❌ Error desde el backend:", result.error);
    throw new Error(result.error || "Error al actualizar la contraseña");
  }
  return result;
}

/**
 * ✅ NUEVO: Registra una compañía y su administrador
 * Estructura actualizada según Firestore
 */
export async function registerCompanyAndAdmin({ company, admin }) {
  try {

    // 1. Crear usuario admin en Firebase Auth

    const userCredential = await createUserWithEmailAndPassword(
      auth,
      admin.email,
      admin.password
    );
    const uid = userCredential.user.uid;


    // 2. Crear ID de compañía
    const companyId = `company-${uid}`;


    // 3. Crear documento de compañía
    await setDoc(doc(db, "companies", companyId), {
      name: company.name,
      businessName: company.businessName,
      rut: company.rut,
      phone: company.phone,
      industry: company.industry,
      address: {
        city: company.address.city,
        street: company.address.street,
        number: company.address.number,
        office: company.address.office || "",
      },
      website: company.website || "",
      createdAt: serverTimestamp(),
    });


    // 4. Crear documento de usuario admin

    await setDoc(doc(db, "users", uid), {
      companyId,
      companyName: company.name,
      email: admin.email,
      firstName: admin.firstName,
      lastNameP: admin.lastNameP,
      lastNameM: admin.lastNameM,
      rut: admin.rut,
      phone: admin.phone,
      role: "admin",
      createdAt: serverTimestamp(),
    });


    return { uid, companyId };
  } catch (error) {
    console.error("❌ Error registrando compañía y admin:", error);

    throw new Error(error.message || "Error al registrar la compañía");
  }
}

/**
 * ✅ NUEVO: Marca al usuario como online
 */
export async function setUserOnline(userId) {
  try {
    const userRef = doc(db, "users", userId);
    await updateDoc(userRef, {
      isOnline: true,
      lastSeen: serverTimestamp()
    });
  } catch (error) {
    console.error("Error setting user online:", error);
  }
}

/**
 * ✅ NUEVO: Marca al usuario como offline
 */
export async function setUserOffline(userId) {
  try {
    const userRef = doc(db, "users", userId);
    await updateDoc(userRef, {
      isOnline: false,
      lastSeen: serverTimestamp()
    });
  } catch (error) {
    console.error("Error setting user offline:", error);
  }
}
