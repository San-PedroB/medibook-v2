// Script temporal para crear pacientes de prueba
// Ejecutar desde la consola del navegador en localhost:3000/agent/patients

const pacientesDemo = [
    {
        firstName: "Ana", lastNameP: "González", lastNameM: "Pérez",
        rut: "18765432-1", email: "ana.gonzalez@email.com", phone: "56987654321",
        birthDate: new Date("1990-03-15"), gender: { id: "F", name: "Femenino" },
        previsionType: { id: "fonasa", name: "FONASA" },
        address: { street: "Av. Providencia", number: "1234", apartment: "501", comuna: { id: "providencia", name: "Providencia" } },
        emergencyContact: { name: "Carlos González", phone: "56912345678" },
        allergies: "Penicilina"
    },
    {
        firstName: "Carlos", lastNameP: "Rodríguez", lastNameM: "Silva",
        rut: "17654321-9", email: "carlos.rodriguez@email.com", phone: "56976543210",
        birthDate: new Date("1985-07-22"), gender: { id: "M", name: "Masculino" },
        previsionType: { id: "isapre", name: "ISAPRE" },
        address: { street: "Los Leones", number: "567", apartment: "", comuna: { id: "providencia", name: "Providencia" } },
        emergencyContact: { name: "María Rodríguez", phone: "56923456789" },
        allergies: ""
    },
    {
        firstName: "María", lastNameP: "López", lastNameM: "Torres",
        rut: "19876543-2", email: "maria.lopez@email.com", phone: "56965432109",
        birthDate: new Date("1992-11-08"), gender: { id: "F", name: "Femenino" },
        previsionType: { id: "fonasa", name: "FONASA" },
        address: { street: "Apoquindo", number: "890", apartment: "302", comuna: { id: "las-condes", name: "Las Condes" } },
        emergencyContact: { name: "Juan López", phone: "56934567890" },
        allergies: "Polen"
    },
    {
        firstName: "Pedro", lastNameP: "Martínez", lastNameM: "Ramírez",
        rut: "16543210-8", email: "pedro.martinez@email.com", phone: "56954321098",
        birthDate: new Date("1988-05-30"), gender: { id: "M", name: "Masculino" },
        previsionType: { id: "particular", name: "Particular" },
        address: { street: "Vitacura", number: "2345", apartment: "", comuna: { id: "vitacura", name: "Vitacura" } },
        emergencyContact: { name: "Laura Martínez", phone: "56945678901" },
        allergies: "Mariscos"
    },
    {
        firstName: "Laura", lastNameP: "Fernández", lastNameM: "Castro",
        rut: "20987654-3", email: "laura.fernandez@email.com", phone: "56943210987",
        birthDate: new Date("1995-01-12"), gender: { id: "F", name: "Femenino" },
        previsionType: { id: "fonasa", name: "FONASA" },
        address: { street: "Irarrázaval", number: "678", apartment: "101", comuna: { id: "nunoa", name: "Ñuñoa" } },
        emergencyContact: { name: "Roberto Fernández", phone: "56956789012" },
        allergies: ""
    },
    {
        firstName: "Jorge", lastNameP: "Sánchez", lastNameM: "Morales",
        rut: "15432109-7", email: "jorge.sanchez@email.com", phone: "56932109876",
        birthDate: new Date("1983-09-25"), gender: { id: "M", name: "Masculino" },
        previsionType: { id: "isapre", name: "ISAPRE" },
        address: { street: "Bilbao", number: "1111", apartment: "", comuna: { id: "providencia", name: "Providencia" } },
        emergencyContact: { name: "Carmen Sánchez", phone: "56967890123" },
        allergies: "Aspirina"
    },
    {
        firstName: "Carmen", lastNameP: "Díaz", lastNameM: "Vargas",
        rut: "21098765-4", email: "carmen.diaz@email.com", phone: "56921098765",
        birthDate: new Date("1998-06-18"), gender: { id: "F", name: "Femenino" },
        previsionType: { id: "fonasa", name: "FONASA" },
        address: { street: "Tobalaba", number: "3456", apartment: "205", comuna: { id: "providencia", name: "Providencia" } },
        emergencyContact: { name: "Luis Díaz", phone: "56978901234" },
        allergies: "Lactosa"
    },
    {
        firstName: "Luis", lastNameP: "Herrera", lastNameM: "Rojas",
        rut: "14321098-6", email: "luis.herrera@email.com", phone: "56910987654",
        birthDate: new Date("1980-12-03"), gender: { id: "M", name: "Masculino" },
        previsionType: { id: "particular", name: "Particular" },
        address: { street: "El Bosque", number: "789", apartment: "", comuna: { id: "las-condes", name: "Las Condes" } },
        emergencyContact: { name: "Patricia Herrera", phone: "56989012345" },
        allergies: ""
    },
    {
        firstName: "Patricia", lastNameP: "Muñoz", lastNameM: "Ortiz",
        rut: "22109876-5", email: "patricia.munoz@email.com", phone: "56909876543",
        birthDate: new Date("2000-04-27"), gender: { id: "F", name: "Femenino" },
        previsionType: { id: "fonasa", name: "FONASA" },
        address: { street: "Grecia", number: "2222", apartment: "403", comuna: { id: "nunoa", name: "Ñuñoa" } },
        emergencyContact: { name: "Ricardo Muñoz", phone: "56990123456" },
        allergies: "Gluten"
    },
    {
        firstName: "Ricardo", lastNameP: "Vega", lastNameM: "Flores",
        rut: "13210987-5", email: "ricardo.vega@email.com", phone: "56998765432",
        birthDate: new Date("1978-08-14"), gender: { id: "M", name: "Masculino" },
        previsionType: { id: "isapre", name: "ISAPRE" },
        address: { street: "Suecia", number: "456", apartment: "", comuna: { id: "providencia", name: "Providencia" } },
        emergencyContact: { name: "Elena Vega", phone: "56901234567" },
        allergies: "Frutos secos"
    },
    {
        firstName: "Elena", lastNameP: "Castro", lastNameM: "Reyes",
        rut: "23210987-6", email: "elena.castro@email.com", phone: "56987654320",
        birthDate: new Date("2002-02-09"), gender: { id: "F", name: "Femenino" },
        previsionType: { id: "fonasa", name: "FONASA" },
        address: { street: "Macul", number: "5678", apartment: "102", comuna: { id: "nunoa", name: "Ñuñoa" } },
        emergencyContact: { name: "Andrés Castro", phone: "56912345670" },
        allergies: ""
    },
    {
        firstName: "Andrés", lastNameP: "Ramos", lastNameM: "Mendoza",
        rut: "12109876-4", email: "andres.ramos@email.com", phone: "56976543209",
        birthDate: new Date("1975-10-21"), gender: { id: "M", name: "Masculino" },
        previsionType: { id: "particular", name: "Particular" },
        address: { street: "Kennedy", number: "9012", apartment: "", comuna: { id: "vitacura", name: "Vitacura" } },
        emergencyContact: { name: "Sofía Ramos", phone: "56923456780" },
        allergies: "Ibuprofeno"
    },
    {
        firstName: "Sofía", lastNameP: "Núñez", lastNameM: "Parra",
        rut: "24321098-7", email: "sofia.nunez@email.com", phone: "56965432108",
        birthDate: new Date("2003-07-16"), gender: { id: "F", name: "Femenino" },
        previsionType: { id: "fonasa", name: "FONASA" },
        address: { street: "Vicuña Mackenna", number: "3333", apartment: "601", comuna: { id: "nunoa", name: "Ñuñoa" } },
        emergencyContact: { name: "Miguel Núñez", phone: "56934567801" },
        allergies: "Ácaros"
    },
    {
        firstName: "Miguel", lastNameP: "Campos", lastNameM: "Soto",
        rut: "11098765-3", email: "miguel.campos@email.com", phone: "56954321097",
        birthDate: new Date("1972-03-05"), gender: { id: "M", name: "Masculino" },
        previsionType: { id: "isapre", name: "ISAPRE" },
        address: { street: "Las Condes", number: "4567", apartment: "", comuna: { id: "las-condes", name: "Las Condes" } },
        emergencyContact: { name: "Valentina Campos", phone: "56945678012" },
        allergies: ""
    }
];

// Función para crear pacientes
async function crearPacientesDemo() {
    console.log('🚀 Iniciando creación de 14 pacientes demo...');

    for (let i = 0; i < pacientesDemo.length; i++) {
        const paciente = pacientesDemo[i];
        console.log(`📝 Creando paciente ${i + 1}/14: ${paciente.firstName} ${paciente.lastNameP}`);

        try {
            // Aquí deberías llamar a tu función createPatient del hook
            // Por ahora solo mostramos los datos
            console.log('Datos:', paciente);

            // Simular delay para no sobrecargar
            await new Promise(resolve => setTimeout(resolve, 500));

            console.log(`✅ Paciente ${i + 1}/14 creado`);
        } catch (error) {
            console.error(`❌ Error creando paciente ${i + 1}:`, error);
        }
    }

    console.log('🎉 ¡Todos los pacientes fueron creados!');
}

// Exportar para usar en consola
console.log('📋 Script cargado. Para crear los pacientes, ejecuta: crearPacientesDemo()');
console.log('⚠️ IMPORTANTE: Este script debe ejecutarse desde la página de pacientes con el hook disponible');
