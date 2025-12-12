# MediBook v2

![Estado](https://img.shields.io/badge/Estado-En%20Desarrollo-yellow)
![Versión](https://img.shields.io/badge/Versión-0.0.0-blue)
![React](https://img.shields.io/badge/React-19.2.0-61DAFB?logo=react)
![Vite](https://img.shields.io/badge/Vite-7.2.4-646CFF?logo=vite)
![Firebase](https://img.shields.io/badge/Firebase-12.6.0-FFCA28?logo=firebase)

> ⚠️ **Este proyecto se encuentra actualmente en desarrollo activo.**

## 📋 Descripción

MediBook v2 es un sistema de gestión médica que permite administrar citas, pacientes, doctores y agentes de una clínica o centro médico. Construido con tecnologías modernas para ofrecer una experiencia de usuario fluida y eficiente.

## 🛠️ Stack Tecnológico

- **Frontend:** React 19 + Vite
- **Estilos:** TailwindCSS
- **Backend/BaaS:** Firebase (Firestore, Authentication)
- **Calendario:** FullCalendar
- **UI Components:** Headless UI, Lucide React
- **Animaciones:** Framer Motion
- **Tablas:** TanStack Table
- **Otros:** date-fns, react-datepicker, jsPDF, html2canvas

## 🚀 Características (En Desarrollo)

- [ ] Gestión de pacientes
- [ ] Gestión de doctores
- [ ] Gestión de agentes/personal
- [ ] Sistema de citas y calendario
- [ ] Autenticación de usuarios
- [ ] Dashboard administrativo
- [ ] Generación de reportes PDF

## 📦 Instalación

```bash
# Clonar el repositorio
git clone https://github.com/San-PedroB/medibook-v2.git

# Instalar dependencias
npm install

# Configurar variables de entorno
# Crear archivo .env con las credenciales de Firebase

# Iniciar servidor de desarrollo
npm run dev
```

## 📁 Estructura del Proyecto

```
medibook-v2/
├── src/
│   ├── components/     # Componentes reutilizables
│   ├── views/          # Vistas/páginas de la aplicación
│   ├── hooks/          # Custom hooks
│   ├── services/       # Servicios (Firebase, API)
│   ├── utils/          # Utilidades y helpers
│   ├── context/        # Contextos de React
│   ├── constants/      # Constantes de la aplicación
│   └── firebase/       # Configuración de Firebase
├── public/             # Archivos estáticos
└── functions/          # Cloud Functions de Firebase
```

## 🧪 Scripts Disponibles

```bash
npm run dev      # Inicia servidor de desarrollo
npm run build    # Genera build de producción
npm run preview  # Vista previa del build
npm run lint     # Ejecuta ESLint
```

## 👨‍💻 Autor

**Pedro Beltrán Carrasco**

---

*Este README se actualizará conforme avance el desarrollo del proyecto.*
