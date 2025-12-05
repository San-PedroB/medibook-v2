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
  serverTimestamp,
  query,
  collection,
  where,
  orderBy,
  getDocs
} from "firebase/firestore";

/**
 * Crea un usuario en Firebase Auth y retorna el uid
 */
async function createAuthUser(email, password) {
  const userCredential = await createUserWithEmailAndPassword(auth, email, password);
  return userCredential.user.uid;
}

/**
 * Crea un documento de empresa y retorna el companyId
 */
async function createCompany({
  name,
  businessName,
  rutCompany,
  industry,
  phoneCompany,
  street,
  number,
  office = "",
  city,
  website = ""
}, uid) {
  const companyId = `company-${uid}`;
  await setDoc(doc(db, "companies", companyId), {
    name,
    businessName,
    rut: rutCompany,
    industry,
    phone: phoneCompany,
    address: { street, number, office, city },
    website,
    createdAt: serverTimestamp()
  });
  return companyId;
}


/**
 * Crea perfil de usuario en "users" para metadata de la cuenta (admin)
 */
async function createUserProfile(uid, { email, firstName, lastNameP, lastNameM, rutAdmin, phoneAdmin }, companyId, companyName) {
  await setDoc(doc(db, "users", uid), {
    email,
    role: "admin",
    companyId,
    companyName,
    firstName,
    lastNameP,
    lastNameM,
    rut: rutAdmin,
    phone: phoneAdmin,
    createdAt: serverTimestamp()
  });
}


export async function registerAdminWithCompany({ admin, company, account }) {
  const { firstName, lastNameP, lastNameM, rutAdmin, phoneAdmin } = admin;
  const { name, businessName, rutCompany, industry, phoneCompany, street, number, office, city, website } = company;
  const { email, password } = account;

  // 1. Crear usuario en Auth
  let userCredential;
  try {
    userCredential = await createUserWithEmailAndPassword(auth, email, password);
  } catch (e) {
    console.error("Error creando usuario en Auth:", e);
    throw e;
  }
  const uid = userCredential.user.uid;

  // 2. Crear empresa
  let companyId;
  try {
    companyId = await createCompany(
      { name, businessName, rutCompany, industry, phoneCompany, street, number, office, city, website },
      uid
    );
  } catch (e) {
    console.error("Error creando empresa:", e);
    throw e;
  }

  // 3. Crear perfil de usuario en Firestore
  try {
    await createUserProfile(
      uid,
      {
        email,
        firstName,
        lastNameP,
        lastNameM,
        rutAdmin,
        phoneAdmin
      },
      companyId,
      name
    );
  } catch (e) {
    console.error("Error creando perfil de usuario en Firestore:", e);
    throw e;
  }

  return { uid, companyId };
}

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
    console.error("Error registrando compañía y admin:", error);
    throw new Error(error.message || "Error al registrar la compañía");
  }
}
