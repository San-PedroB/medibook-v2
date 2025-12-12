// Script para crear 14 pacientes de prueba en Firestore
// Ejecutar con: node crear-pacientes.js

import { initializeApp } from 'firebase/app';
import { getFirestore, collection, addDoc, Timestamp } from 'firebase/firestore';

// Configuración de Firebase (copia desde tu firebaseConfig.js)
const firebaseConfig = {
    apiKey: "AIzaSyDqgVCKCVOTXkNAQYRRKQWWBRqQDZZZZZZ", // Reemplaza con tu API Key
    authDomain: "medibook-60739.firebaseapp.com",
    projectId: "medibook-60739",
    storageBucket: "medibook-60739.firebasestorage.app",
    messagingSenderId: "123456789",
    appId: "1:123456789:web:abcdefghijk"
};

// Inicializar Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// IMPORTANTE: Cambia este ID por el de tu compañía
const COMPANY_ID = "company-Qs8ch6vTYIZiSVmNxHZOhSEu9rg1";

const pacientes = [
    {
        firstName: "Ana", lastNameP: "González", lastNameM: "Pérez",
        rut: "18765432-1", email: "ana.gonzalez@email.com", phone: "56987654321",
        birthDate: new Date("1990-03-15"), gender: "F", previsionType: "fonasa",
        address: { street: "Av. Providencia", number: "1234", apartment: "501", comuna: "Providencia" },
        emergencyContact: { name: "Carlos González", phone: "56912345678" },
        allergies: "Penicilina"
    },
    {
        firstName: "Carlos", lastNameP: "Rodríguez", lastNameM: "Silva",
        rut: "17654321-9", email: "carlos.rodriguez@email.com", phone: "56976543210",
        birthDate: new Date("1985-07-22"), gender: "M", previsionType: "isapre",
        address: { street: "Los Leones", number: "567", apartment: "", comuna: "Providencia" },
        emergencyContact: { name: "María Rodríguez", phone: "56923456789" },
        allergies: ""
    },
    {
        firstName: "María", lastNameP: "López", lastNameM: "Torres",
        rut: "19876543-2", email: "maria.lopez@email.com", phone: "56965432109",
        birthDate: new Date("1992-11-08"), gender: "F", previsionType: "fonasa",
        address: { street: "Apoquindo", number: "890", apartment: "302", comuna: "Las Condes" },
        emergencyContact: { name: "Juan López", phone: "56934567890" },
        allergies: "Polen"
    },
    {
        firstName: "Pedro", lastNameP: "Martínez", lastNameM: "Ramírez",
        rut: "16543210-8", email: "pedro.martinez@email.com", phone: "56954321098",
        birthDate: new Date("1988-05-30"), gender: "M", previsionType: "particular",
        address: { street: "Vitacura", number: "2345", apartment: "", comuna: "Vitacura" },
        emergencyContact: { name: "Laura Martínez", phone: "56945678901" },
        allergies: "Mariscos"
    },
    {
        firstName: "Laura", lastNameP: "Fernández", lastNameM: "Castro",
        rut: "20987654-3", email: "laura.fernandez@email.com", phone: "56943210987",
        birthDate: new Date("1995-01-12"), gender: "F", previsionType: "fonasa",
        address: { street: "Irarrázaval", number: "678", apartment: "101", comuna: "Ñuñoa" },
        emergencyContact: { name: "Roberto Fernández", phone: "56956789012" },
        allergies: ""
    },
    {
        firstName: "Jorge", lastNameP: "Sánchez", lastNameM: "Morales",
        rut: "15432109-7", email: "jorge.sanchez@email.com", phone: "56932109876",
        birthDate: new Date("1983-09-25"), gender: "M", previsionType: "isapre",
        address: { street: "Bilbao", number: "1111", apartment: "", comuna: "Providencia" },
        emergencyContact: { name: "Carmen Sánchez", phone: "56967890123" },
        allergies: "Aspirina"
    },
    {
        firstName: "Carmen", lastNameP: "Díaz", lastNameM: "Vargas",
        rut: "21098765-4", email: "carmen.diaz@email.com", phone: "56921098765",
        birthDate: new Date("1998-06-18"), gender: "F", previsionType: "fonasa",
        address: { street: "Tobalaba", number: "3456", apartment: "205", comuna: "Providencia" },
        emergencyContact: { name: "Luis Díaz", phone: "56978901234" },
        allergies: "Lactosa"
    },
    {
        firstName: "Luis", lastNameP: "Herrera", lastNameM: "Rojas",
        rut: "14321098-6", email: "luis.herrera@email.com", phone: "56910987654",
        birthDate: new Date("1980-12-03"), gender: "M", previsionType: "particular",
        address: { street: "El Bosque", number: "789", apartment: "", comuna: "Las Condes" },
        emergencyContact: { name: "Patricia Herrera", phone: "56989012345" },
        allergies: ""
    },
    {
        firstName: "Patricia", lastNameP: "Muñoz", lastNameM: "Ortiz",
        rut: "22109876-5", email: "patricia.munoz@email.com", phone: "56909876543",
        birthDate: new Date("2000-04-27"), gender: "F", previsionType: "fonasa",
        address: { street: "Grecia", number: "2222", apartment: "403", comuna: "Ñuñoa" },
        emergencyContact: { name: "Ricardo Muñoz", phone: "56990123456" },
        allergies: "Gluten"
    },
    {
        firstName: "Ricardo", lastNameP: "Vega", lastNameM: "Flores",
        rut: "13210987-5", email: "ricardo.vega@email.com", phone: "56998765432",
        birthDate: new Date("1978-08-14"), gender: "M", previsionType: "isapre",
        address: { street: "Suecia", number: "456", apartment: "", comuna: "Providencia" },
        emergencyContact: { name: "Elena Vega", phone: "56901234567" },
        allergies: "Frutos secos"
    },
    {
        firstName: "Elena", lastNameP: "Castro", lastNameM: "Reyes",
        rut: "23210987-6", email: "elena.castro@email.com", phone: "56987654320",
        birthDate: new Date("2002-02-09"), gender: "F", previsionType: "fonasa",
        address: { street: "Macul", number: "5678", apartment: "102", comuna: "Ñuñoa" },
        emergencyContact: { name: "Andrés Castro", phone: "56912345670" },
        allergies: ""
    },
    {
        firstName: "Andrés", lastNameP: "Ramos", lastNameM: "Mendoza",
        rut: "12109876-4", email: "andres.ramos@email.com", phone: "56976543209",
        birthDate: new Date("1975-10-21"), gender: "M", previsionType: "particular",
        address: { street: "Kennedy", number: "9012", apartment: "", comuna: "Vitacura" },
        emergencyContact: { name: "Sofía Ramos", phone: "56923456780" },
        allergies: "Ibuprofeno"
    },
    {
        firstName: "Sofía", lastNameP: "Núñez", lastNameM: "Parra",
        rut: "24321098-7", email: "sofia.nunez@email.com", phone: "56965432108",
        birthDate: new Date("2003-07-16"), gender: "F", previsionType: "fonasa",
        address: { street: "Vicuña Mackenna", number: "3333", apartment: "601", comuna: "Ñuñoa" },
        emergencyContact: { name: "Miguel Núñez", phone: "56934567801" },
        allergies: "Ácaros"
    },
    {
        firstName: "Miguel", lastNameP: "Campos", lastNameM: "Soto",
        rut: "11098765-3", email: "miguel.campos@email.com", phone: "56954321097",
        birthDate: new Date("1972-03-05"), gender: "M", previsionType: "isapre",
        address: { street: "Las Condes", number: "4567", apartment: "", comuna: "Las Condes" },
        emergencyContact: { name: "Valentina Campos", phone: "56945678012" },
        allergies: ""
    }
];

async function crearPacientes() {
    console.log('🚀 Iniciando creación de 14 pacientes...\n');

    for (let i = 0; i < pacientes.length; i++) {
        const paciente = pacientes[i];

        try {
            const docRef = await addDoc(collection(db, 'patients'), {
                ...paciente,
                birthDate: Timestamp.fromDate(paciente.birthDate),
                companyId: COMPANY_ID,
                createdBy: COMPANY_ID,
                createdAt: Timestamp.now()
            });

            console.log(`✅ ${i + 1}/14 - ${paciente.firstName} ${paciente.lastNameP} creado con ID: ${docRef.id}`);
        } catch (error) {
            console.error(`❌ Error creando paciente ${i + 1}:`, error.message);
        }
    }

    console.log('\n🎉 ¡Proceso completado!');
    process.exit(0);
}

crearPacientes();
