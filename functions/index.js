// functions/index.js
const functions = require("firebase-functions");
const admin = require("firebase-admin");
const express = require("express");
const cors = require("cors");

// Inicializa Firebase Admin
admin.initializeApp();

// Configuración de Express
const app = express();
app.use(cors({ origin: true }));
app.use(express.json());

/**
 * Ruta: POST /
 * Descripción: Crea un nuevo agente. Requiere token Bearer con rol 'admin'.
 */
app.post("/", async (req, res) => {
    console.log("📥 [Server] req.body:", req.body);

    // Verificación de token
    const authHeader = req.headers.authorization;
    if (!authHeader?.startsWith("Bearer ")) {
        return res.status(401).json({ error: "No autorizado" });
    }
    const idToken = authHeader.split("Bearer ")[1];

    let decoded;
    try {
        decoded = await admin.auth().verifyIdToken(idToken);
    } catch (err) {
        return res.status(401).json({ error: "Token inválido" });
    }

    // Verificar rol admin
    const requesterSnap = await admin.firestore().collection("users").doc(decoded.uid).get();
    console.log("📥 [Server] Datos del admin (requesterSnap):", requesterSnap.data());

    if (!requesterSnap.exists || requesterSnap.data().role !== "admin") {
        return res.status(403).json({ error: "No tienes permiso" });
    }

    // Validar que el admin tenga un companyId válido
    const adminData = requesterSnap.data();
    if (!adminData.companyId || !adminData.companyName) {
        return res.status(400).json({
            error: "El admin no tiene una compañía asignada. Contacta al soporte."
        });
    }

    // Desestructurar campos actualizados
    const { firstName, lastNameP, lastNameM, rut, phone, email, password } = req.body;

    // Validación de campos obligatorios
    const required = ["firstName", "lastNameP", "lastNameM", "rut", "phone", "email", "password"];
    for (const field of required) {
        if (typeof req.body[field] === "undefined") {
            console.warn(`⚠️ Falta campo ${field}`);
            return res.status(400).json({ error: `Campo obligatorio "${field}" no provisto` });
        }
    }

    // Validación simple: verificar que no estén vacíos
    if ([firstName, lastNameP, lastNameM, rut, phone, email, password].some(v => !v || v.trim() === "")) {
        return res.status(400).json({ error: "Algún campo obligatorio está vacío" });
    }

    try {
        // Crear usuario en Auth
        const userRecord = await admin.auth().createUser({
            email,
            password,
            displayName: `${firstName} ${lastNameP} ${lastNameM}`
        });

        // Construir userData
        const userData = {
            firstName,
            lastNameP,
            lastNameM,
            email,
            rut,
            phone,
            role: "agent",
            adminId: decoded.uid,  // ✅ MANTENER: ID del admin que creó al agente
            companyId: adminData.companyId,
            companyName: adminData.companyName,
            createdAt: admin.firestore.FieldValue.serverTimestamp()
        };

        // Eliminar campos undefined
        Object.keys(userData).forEach(key => {
            if (userData[key] === undefined) {
                console.warn(`⚠️ Eliminando campo undefined: ${key}`);
                delete userData[key];
            }
        });

        // Guardar en Firestore
        await admin.firestore().collection("users").doc(userRecord.uid).set(userData);

        console.log(`✅ Agente creado: ${userRecord.uid} para compañía ${adminData.companyId}`);

        return res.status(201).json({ success: true, uid: userRecord.uid });
    } catch (error) {
        console.error("Error al crear agente:", error);
        return res.status(500).json({ error: error.message || "Error al crear agente" });
    }
});


/**
 * Ruta: POST /update
 * Descripción: Actualiza datos de un agente.
 */
app.post("/update", async (req, res) => {
    const authHeader = req.headers.authorization;
    if (!authHeader?.startsWith("Bearer ")) {
        return res.status(401).json({ error: "No autorizado" });
    }
    const idToken = authHeader.split("Bearer ")[1];

    let decoded;
    try {
        decoded = await admin.auth().verifyIdToken(idToken);
    } catch {
        return res.status(401).json({ error: "Token inválido" });
    }

    // Sólo admin puede
    const requesterSnap = await admin.firestore().collection("users").doc(decoded.uid).get();
    if (!requesterSnap.exists || requesterSnap.data().role !== "admin") {
        return res.status(403).json({ error: "No tienes permiso" });
    }

    const adminData = requesterSnap.data();
    const adminCompanyId = adminData.companyId;

    // Campos actualizados
    const { agentId, firstName, lastNameP, lastNameM, rut, phone, email } = req.body;
    if (!agentId || !firstName || !lastNameP || !lastNameM || !rut || !phone || !email) {
        return res.status(400).json({ error: "Faltan campos obligatorios" });
    }

    // Validación simple: verificar que no estén vacíos
    if ([firstName, lastNameP, lastNameM, rut, phone, email].some(v => !v || v.trim() === "")) {
        return res.status(400).json({ error: "Algún campo obligatorio está vacío" });
    }

    try {
        // Verificar que el agente existe y pertenece a la misma compañía
        const agentSnap = await admin.firestore().collection("users").doc(agentId).get();

        if (!agentSnap.exists) {
            return res.status(404).json({ error: "Agente no encontrado" });
        }

        const agentData = agentSnap.data();
        const agentCompanyId = agentData.companyId;

        if (adminCompanyId !== agentCompanyId) {
            console.warn(`⚠️ Admin ${decoded.uid} intentó modificar agente ${agentId} de otra compañía`);
            return res.status(403).json({
                error: "No puedes modificar agentes de otra compañía"
            });
        }

        // Verificar que no se intente cambiar el rol de otro admin
        if (agentData.role !== "agent") {
            return res.status(403).json({
                error: "Solo puedes modificar agentes, no otros admins"
            });
        }

        // Actualizar email y displayName en Auth si cambió
        const authUpdates = {};
        if (email !== agentData.email) {
            authUpdates.email = email;
        }
        // ✅ MEJORA: Actualizar displayName siempre
        authUpdates.displayName = `${firstName} ${lastNameP} ${lastNameM}`;

        if (Object.keys(authUpdates).length > 0) {
            await admin.auth().updateUser(agentId, authUpdates);
        }

        // Actualizar datos en Firestore
        await admin
            .firestore()
            .collection("users")
            .doc(agentId)
            .update({
                firstName,
                lastNameP,
                lastNameM,
                rut,
                phone,
                email,
                updatedAt: admin.firestore.FieldValue.serverTimestamp()
            });

        console.log(`✅ Agente ${agentId} actualizado por admin ${decoded.uid}`);

        return res.status(200).json({ success: true });
    } catch (error) {
        console.error("Error actualizando agente:", error);
        return res.status(500).json({ error: error.message || "Error interno" });
    }
});


/**
 * Ruta: POST /delete
 * Descripción: Elimina un agente por ID.
 */
app.post("/delete", async (req, res) => {
    const authHeader = req.headers.authorization;
    if (!authHeader?.startsWith("Bearer ")) {
        return res.status(401).json({ error: "No autorizado" });
    }
    const idToken = authHeader.split("Bearer ")[1];

    let decoded;
    try {
        decoded = await admin.auth().verifyIdToken(idToken);
    } catch {
        return res.status(401).json({ error: "Token inválido" });
    }

    const requesterSnap = await admin.firestore().collection("users").doc(decoded.uid).get();
    if (!requesterSnap.exists || requesterSnap.data().role !== "admin") {
        return res.status(403).json({ error: "No tienes permiso" });
    }

    const adminData = requesterSnap.data();
    const adminCompanyId = adminData.companyId;

    const { agentId } = req.body;
    if (!agentId) {
        return res.status(400).json({ error: "Falta el ID del agente" });
    }

    try {
        // Verificar que el agente existe y pertenece a la misma compañía
        const agentSnap = await admin.firestore().collection("users").doc(agentId).get();

        if (!agentSnap.exists) {
            return res.status(404).json({ error: "Agente no encontrado" });
        }

        const agentData = agentSnap.data();
        const agentCompanyId = agentData.companyId;

        if (adminCompanyId !== agentCompanyId) {
            console.warn(`⚠️ Admin ${decoded.uid} intentó eliminar agente ${agentId} de otra compañía`);
            return res.status(403).json({
                error: "No puedes eliminar agentes de otra compañía"
            });
        }

        // Verificar que no se intente eliminar a otro admin
        if (agentData.role !== "agent") {
            return res.status(403).json({
                error: "Solo puedes eliminar agentes, no otros admins"
            });
        }

        // Prevenir que el admin se elimine a sí mismo
        if (agentId === decoded.uid) {
            return res.status(403).json({
                error: "No puedes eliminarte a ti mismo"
            });
        }

        // Eliminar de Auth y Firestore
        await admin.auth().deleteUser(agentId);
        await admin.firestore().collection("users").doc(agentId).delete();

        console.log(`✅ Agente ${agentId} eliminado por admin ${decoded.uid}`);
        return res.status(200).json({ success: true });
    } catch (error) {
        console.error("Error al eliminar agente:", error);
        return res.status(500).json({ error: error.message || "Error al eliminar agente" });
    }
});

/**
 * Ruta: POST /update-password
 * Descripción: Actualiza la contraseña de un agente.
 */
app.post("/update-password", async (req, res) => {
    const authHeader = req.headers.authorization;
    if (!authHeader?.startsWith("Bearer ")) {
        return res.status(401).json({ error: "No autorizado" });
    }
    const idToken = authHeader.split("Bearer ")[1];

    let decoded;
    try {
        decoded = await admin.auth().verifyIdToken(idToken);
    } catch {
        return res.status(401).json({ error: "Token inválido" });
    }

    const requesterSnap = await admin.firestore().collection("users").doc(decoded.uid).get();
    if (!requesterSnap.exists || requesterSnap.data().role !== "admin") {
        return res.status(403).json({ error: "No tienes permiso" });
    }

    const adminData = requesterSnap.data();
    const adminCompanyId = adminData.companyId;

    const { agentId, newPassword } = req.body;
    if (!agentId || !newPassword) {
        return res.status(400).json({ error: "Faltan datos obligatorios" });
    }

    // Validar longitud mínima de contraseña
    if (newPassword.length < 6) {
        return res.status(400).json({
            error: "La contraseña debe tener al menos 6 caracteres"
        });
    }

    try {
        // Verificar que el agente existe y pertenece a la misma compañía
        const agentSnap = await admin.firestore().collection("users").doc(agentId).get();

        if (!agentSnap.exists) {
            return res.status(404).json({ error: "Agente no encontrado" });
        }

        const agentData = agentSnap.data();
        const agentCompanyId = agentData.companyId;

        if (adminCompanyId !== agentCompanyId) {
            console.warn(`⚠️ Admin ${decoded.uid} intentó cambiar contraseña de agente ${agentId} de otra compañía`);
            return res.status(403).json({
                error: "No puedes cambiar la contraseña de agentes de otra compañía"
            });
        }

        // Verificar que no se intente cambiar la contraseña de otro admin
        if (agentData.role !== "agent") {
            return res.status(403).json({
                error: "Solo puedes cambiar la contraseña de agentes, no de otros admins"
            });
        }

        // Actualizar contraseña
        await admin.auth().updateUser(agentId, { password: newPassword });

        console.log(`✅ Contraseña del agente ${agentId} actualizada por admin ${decoded.uid}`);
        return res.status(200).json({ success: true });
    } catch (error) {
        console.error("Error al actualizar contraseña:", error);
        return res.status(500).json({ error: error.message || "Error al actualizar contraseña" });
    }
});

// Exporta la app de Express como función HTTPS
exports.createAgentUserHttp = functions.https.onRequest(app);
