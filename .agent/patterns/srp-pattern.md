# 🎯 Patrón: Single Responsibility Principle (SRP)

## 📋 Descripción

Este documento define el patrón de responsabilidad única que debe seguirse en todo el proyecto MediBook v2.

---

## 🏗️ Arquitectura de Capas

### 1️⃣ **Capa de Servicio** (`src/services/`)

**Responsabilidad:** Operaciones CRUD de **UNA SOLA** entidad en Firebase/Firestore

**Reglas:**
- ✅ Solo accede a **su propia colección** de Firestore
- ✅ Funciones puras de base de datos (create, read, update, delete)
- ✅ No obtiene datos de otras entidades
- ✅ No contiene lógica de UI o presentación
- ❌ **NUNCA** importa otros servicios
- ❌ **NUNCA** accede a colecciones de otras entidades

**Ejemplo Correcto:**
```javascript
// ✅ doctorService.js - Solo maneja doctors
export async function getDoctorById(doctorId) {
  const docRef = doc(db, "doctors", doctorId);
  const snap = await getDoc(docRef);
  if (!snap.exists()) throw new Error("Médico no encontrado");
  return { id: snap.id, ...snap.data() };
}
```

**Ejemplo Incorrecto:**
```javascript
// ❌ appointmentService.js - NO debe acceder a doctors
export async function createAppointment({doctorId, ...}) {
  // ❌ VIOLACIÓN: Accediendo a colección de doctors
  const doctorRef = doc(db, "doctors", doctorId);
  const doctorSnap = await getDoc(doctorRef);
  const specialties = doctorSnap.data().specialties;
  // ...
}
```

---

### 2️⃣ **Capa de Hook** (`src/hooks/`)

**Responsabilidad:** Orquestación y coordinación entre servicios

**Reglas:**
- ✅ Puede importar **múltiples servicios**
- ✅ Orquesta llamadas a diferentes servicios
- ✅ Maneja estado local (loading, error, data)
- ✅ Coordina operaciones complejas
- ✅ Muestra toasts de feedback
- ❌ No contiene lógica de UI/presentación

**Ejemplo Correcto:**
```javascript
// ✅ useAppointments.js - Orquesta servicios
import { getDoctorById } from '../services/doctorService';
import { createAppointment as createAppointmentService } from '../services/appointmentService';

export function useAppointments() {
  const createAppointment = async (appointmentData) => {
    // ✅ Obtiene datos necesarios de otro servicio
    const doctor = await getDoctorById(appointmentData.doctorId);
    
    // ✅ Pasa todos los datos al servicio
    const newAppointment = await createAppointmentService({
      ...appointmentData,
      specialties: doctor.specialties || [],
      companyId,
    });
    
    return newAppointment;
  };
  
  return { createAppointment };
}
```

---

### 3️⃣ **Capa de Componente** (`src/views/`, `src/components/`)

**Responsabilidad:** UI y presentación

**Reglas:**
- ✅ Solo usa hooks (no servicios directamente)
- ✅ Maneja interacción del usuario
- ✅ Renderiza UI
- ✅ Validación de formularios
- ❌ No contiene lógica de negocio
- ❌ No hace llamadas directas a Firebase

**Ejemplo Correcto:**
```javascript
// ✅ AppointmentManagement.jsx
import { useAppointments } from '../../hooks/useAppointments';

export default function AppointmentManagement() {
  const { createAppointment } = useAppointments();
  
  const handleSubmit = async () => {
    await createAppointment(formData);
  };
  
  return <form onSubmit={handleSubmit}>...</form>;
}
```

---

## 🚨 Excepciones Permitidas

### Funciones de Orquestación Transaccional

Algunas funciones pueden tener múltiples responsabilidades si son **operaciones transaccionales** que deben ejecutarse juntas:

**Ejemplo Aceptable:**
```javascript
// ✅ userService.js - Excepción justificada
export async function registerCompanyAndAdmin({ company, admin }) {
  // 1. Crear usuario en Auth
  const userCredential = await createUserWithEmailAndPassword(...);
  
  // 2. Crear empresa en Firestore
  await setDoc(doc(db, "companies", companyId), {...});
  
  // 3. Crear perfil de usuario en Firestore
  await setDoc(doc(db, "users", uid), {...});
  
  return { uid, companyId };
}
```

**¿Por qué es aceptable?**
- Es una operación "todo o nada"
- Las 3 operaciones están relacionadas transaccionalmente
- Separarlas crearía más complejidad
- El nombre describe claramente lo que hace

---

## ✅ Checklist de Revisión SRP

Antes de hacer commit, verifica:

### Para Servicios:
- [ ] ¿La función solo accede a su propia colección?
- [ ] ¿No importa otros servicios?
- [ ] ¿No contiene lógica de orquestación?
- [ ] ¿El nombre describe claramente UNA operación?

### Para Hooks:
- [ ] ¿Orquesta correctamente entre servicios?
- [ ] ¿No contiene lógica de UI?
- [ ] ¿Maneja estados (loading, error) apropiadamente?

### Para Componentes:
- [ ] ¿Solo usa hooks, no servicios directamente?
- [ ] ¿Se enfoca en UI y presentación?
- [ ] ¿No contiene lógica de negocio?

---

## 📚 Ejemplos del Proyecto

### ✅ Servicios que Cumplen SRP
- `doctorService.js` - Solo operaciones de doctors
- `patientService.js` - Solo operaciones de patients
- `specialtyService.js` - Solo operaciones de specialties
- `appointmentService.js` - Solo operaciones de appointments

### ✅ Hooks que Orquestan Correctamente
- `useDoctors.js` - Orquesta doctorService
- `usePatients.js` - Orquesta patientService
- `useAppointments.js` - Orquesta appointmentService + doctorService

### ✅ Componentes que Usan Hooks
- `DoctorManagement.jsx` - Usa useDoctors
- `PatientManagement.jsx` - Usa usePatients
- `AppointmentManagement.jsx` - Usa useAppointments

---

## 🎓 Beneficios de Seguir este Patrón

1. **Testabilidad** - Cada capa se puede testear independientemente
2. **Mantenibilidad** - Cambios aislados a una sola capa
3. **Escalabilidad** - Fácil agregar nuevas funcionalidades
4. **Legibilidad** - Código claro y predecible
5. **Reutilización** - Servicios y hooks reutilizables

---

## 📖 Referencias

- [SOLID Principles](https://en.wikipedia.org/wiki/SOLID)
- [Single Responsibility Principle](https://en.wikipedia.org/wiki/Single-responsibility_principle)
- Auditoría SRP del proyecto: `srp_audit_report.md`
