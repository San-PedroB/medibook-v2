import { useState } from 'react';
import { Plus } from 'lucide-react';
import PageHeader from '../../components/layout/PageHeader';
import PageContainer from '../../components/layout/PageContainer';
import DataTable from '../../components/tables/DataTable';
import TableActions from '../../components/tables/TableActions';
import PrimaryButton from '../../components/buttons/PrimaryButton';
import FormModal from '../../components/modals/FormModal';
import ConfirmModal from '../../components/modals/ConfirmModal';
import PatientDetailsModal from '../../components/patient/PatientDetailsModal';
import PatientForm from '../../components/patient/PatientForm';
import RutDisplay from '../../components/data-display/RutDisplay';
import PhoneNumber from '../../components/data-display/PhoneNumber';
import { showToast } from '../../components/feedback/Toast';
import { isValidRut, cleanRut } from '../../utils/rutUtils';
import { genders } from '../../utils/genders';
import { comunasRM } from '../../utils/comunasRM';
import { previsionTypes } from '../../utils/previsionTypes';
import { usePatients } from '../../hooks/usePatients';
import { firestoreTimestampToDate } from '../../utils/dateUtils';

export default function PatientManagement() {
    const [showCreateModal, setShowCreateModal] = useState(false);
    const [showDetailsModal, setShowDetailsModal] = useState(false);
    const [isEditMode, setIsEditMode] = useState(false);
    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [selectedPatient, setSelectedPatient] = useState(null);
    const [formData, setFormData] = useState({
        firstName: '',
        lastNameP: '',
        lastNameM: '',
        rut: '',
        phone: '',
        birthDate: null,
        gender: null,
        email: '',
        previsionType: null,
        address: {
            street: '',
            number: '',
            apartment: '',
            comuna: null,
        },
        emergencyContact: {
            name: '',
            phone: '',
        },
        allergies: '',
    });
    const [errors, setErrors] = useState({});

    // Hook para gestionar pacientes
    const { patients, loading, createPatient, updatePatient, deletePatient } = usePatients();




    const columns = [
        {
            accessorKey: 'firstName',
            header: 'Nombre',
            cell: ({ row }) => {
                const { firstName, lastNameP, lastNameM } = row.original;
                return `${firstName} ${lastNameP} ${lastNameM}`;
            },
        },
        {
            accessorKey: 'rut',
            header: 'RUT',
            cell: ({ row }) => <RutDisplay value={row.original.rut} />,
        },
        {
            accessorKey: 'birthDate',
            header: 'Edad',
            cell: ({ row }) => {
                const birthDate = row.original.birthDate;
                if (!birthDate) return '-';

                // Convertir Timestamp de Firestore a Date si es necesario
                const date = birthDate.toDate ? birthDate.toDate() : new Date(birthDate);
                const today = new Date();
                let age = today.getFullYear() - date.getFullYear();
                const monthDiff = today.getMonth() - date.getMonth();

                if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < date.getDate())) {
                    age--;
                }

                return `${age} años`;
            },
        },
        {
            accessorKey: 'phone',
            header: 'Teléfono',
            cell: ({ row }) => <PhoneNumber value={row.original.phone} />,
        },
        {
            accessorKey: 'email',
            header: 'Email',
        },
        {
            id: 'actions',
            header: 'Acciones',
            cell: ({ row }) => (
                <TableActions
                    onView={() => handleView(row.original)}
                    onEdit={() => handleEdit(row.original)}
                    onDelete={() => handleDeleteClick(row.original)}
                />
            ),
        },
    ];

    const handleView = (patient) => {
        setSelectedPatient(patient);
        loadPatientDataToForm(patient);
        setIsEditMode(false);
        setShowDetailsModal(true);
    };

    const handleEdit = (patient) => {
        setSelectedPatient(patient);
        loadPatientDataToForm(patient);
        setIsEditMode(true);
        setShowDetailsModal(true);
    };

    const toggleEditMode = () => {
        if (isEditMode) {
            loadPatientDataToForm(selectedPatient);
            setErrors({});
        }
        setIsEditMode(!isEditMode);
    };

    const loadPatientDataToForm = (patient) => {
        // Función helper para encontrar objetos en arrays de opciones
        // Soporta AMBOS formatos: viejo (objetos/nombres) y nuevo (IDs)
        const findGender = (gender) => {
            if (!gender) return null;
            // Si es un objeto con id, buscar por ese id
            if (typeof gender === 'object' && gender.id) {
                return genders.find(g => g.id === gender.id) || null;
            }
            // Si es un string (ID), buscar directamente
            return genders.find(g => g.id === gender) || null;
        };

        const findPrevisionType = (previsionType) => {
            if (!previsionType) return null;
            if (typeof previsionType === 'object' && previsionType.id) {
                return previsionTypes.find(p => p.id === previsionType.id) || null;
            }
            return previsionTypes.find(p => p.id === previsionType) || null;
        };

        const findComuna = (comuna) => {
            if (!comuna) return null;
            // Si es un objeto con id
            if (typeof comuna === 'object' && comuna.id) {
                return comunasRM.find(c => c.id === comuna.id) || null;
            }
            // Si es un string, intentar buscar por id primero, luego por nombre
            if (typeof comuna === 'string') {
                // Buscar por ID
                let found = comunasRM.find(c => c.id === comuna);
                if (found) return found;
                // Buscar por nombre (formato viejo)
                found = comunasRM.find(c => c.name === comuna);
                if (found) return found;
            }
            return null;
        };

        setFormData({
            firstName: patient.firstName || '',
            lastNameP: patient.lastNameP || '',
            lastNameM: patient.lastNameM || '',
            rut: patient.rut ? cleanRut(patient.rut) : '',
            phone: patient.phone || '',
            birthDate: firestoreTimestampToDate(patient.birthDate),
            gender: findGender(patient.gender),
            email: patient.email || '',
            previsionType: findPrevisionType(patient.previsionType),
            address: {
                street: patient.address?.street || '',
                number: patient.address?.number || '',
                apartment: patient.address?.apartment || '',
                comuna: findComuna(patient.address?.comuna),
            },
            emergencyContact: patient.emergencyContact || {
                name: '',
                phone: '',
            },
            allergies: patient.allergies || '',
        });
    };

    const handleDeleteClick = (patient) => {
        setSelectedPatient(patient);
        setShowDeleteModal(true);
    };

    const handleDelete = async () => {
        try {
            await deletePatient(selectedPatient.id);
            setShowDeleteModal(false);
            setSelectedPatient(null);
        } catch (error) {
            // El error ya se maneja en el hook con toast
        }
    };

    const validateForm = () => {
        const newErrors = {};

        if (!formData.firstName.trim()) {
            newErrors.firstName = 'El nombre es obligatorio';
        }

        if (!formData.lastNameP.trim()) {
            newErrors.lastNameP = 'El apellido paterno es obligatorio';
        }

        if (!formData.lastNameM.trim()) {
            newErrors.lastNameM = 'El apellido materno es obligatorio';
        }

        // Validar RUT
        if (!formData.rut.trim()) {
            newErrors.rut = 'El RUT es obligatorio';
        } else if (!isValidRut(formData.rut)) {
            newErrors.rut = 'RUT inválido';
        }

        if (!formData.phone) {
            newErrors.phone = 'El teléfono es obligatorio';
        }

        if (!formData.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            newErrors.email = 'Email inválido';
        }

        if (!formData.birthDate) {
            newErrors.birthDate = 'La fecha de nacimiento es obligatoria';
        }

        if (!formData.gender) {
            newErrors.gender = 'El género es obligatorio';
        }

        if (!formData.previsionType) {
            newErrors.previsionType = 'El tipo de previsión es obligatorio';
        }

        if (!formData.address.street.trim()) {
            newErrors.addressStreet = 'La calle es obligatoria';
        }

        if (!formData.address.number.trim()) {
            newErrors.addressNumber = 'El número es obligatorio';
        }

        if (!formData.address.comuna) {
            newErrors.addressComuna = 'La comuna es obligatoria';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleCreateSubmit = async () => {
        if (!validateForm()) {
            showToast.error('Por favor corrige los errores del formulario');
            return;
        }

        try {
            // Guardar solo los IDs de los objetos seleccionados
            await createPatient({
                ...formData,
                gender: formData.gender?.id || formData.gender,
                previsionType: formData.previsionType?.id || formData.previsionType,
                address: {
                    ...formData.address,
                    comuna: formData.address.comuna?.id || formData.address.comuna
                }
            });
            setShowCreateModal(false);
            resetForm();
        } catch (error) {
            // El error ya se maneja en el hook con toast
        }
    };

    const handleEditSubmit = async () => {
        if (!validateForm()) {
            showToast.error('Por favor corrige los errores del formulario');
            return;
        }

        try {
            // Guardar solo los IDs de los objetos seleccionados
            const dataToUpdate = {
                ...formData,
                gender: formData.gender?.id || formData.gender,
                previsionType: formData.previsionType?.id || formData.previsionType,
                address: {
                    ...formData.address,
                    comuna: formData.address.comuna?.id || formData.address.comuna
                }
            };

            await updatePatient(selectedPatient.id, dataToUpdate);

            setSelectedPatient({
                ...selectedPatient,
                ...dataToUpdate
            });

            setIsEditMode(false);
            setErrors({});
        } catch (error) {
            // El error ya se maneja en el hook con toast
        }
    };

    const resetForm = () => {
        setFormData({
            firstName: '',
            lastNameP: '',
            lastNameM: '',
            rut: '',
            phone: '',
            birthDate: null,
            gender: null,
            email: '',
            previsionType: null,
            address: {
                street: '',
                number: '',
                apartment: '',
                comuna: null,
            },
            emergencyContact: {
                name: '',
                phone: '',
            },
            allergies: '',
        });
        setErrors({});
        setSelectedPatient(null);
    };

    // ✅ FIXED: Renderizar el formulario directamente


    return (
        <PageContainer
            header={
                <PageHeader
                    title="Gestión de Pacientes"
                    subtitle="Administra los pacientes de la empresa"
                    actions={
                        <PrimaryButton
                            icon={<Plus className="w-4 h-4" />}
                            onClick={() => setShowCreateModal(true)}
                        >
                            Nuevo Paciente
                        </PrimaryButton>
                    }
                />
            }
        >
            {/* Tabla */}
            <div className="card overflow-x-auto">
                <DataTable data={patients} columns={columns} pageSize={10} />
            </div>

            {/* Create Modal */}
            <FormModal
                isOpen={showCreateModal}
                onClose={() => {
                    setShowCreateModal(false);
                    resetForm();
                }}
                onSubmit={handleCreateSubmit}
                title="Crear Nuevo Paciente"
                submitText="Crear Paciente"
                size="lg"
            >
                <PatientForm
                    formData={formData}
                    setFormData={setFormData}
                    errors={errors}
                    genders={genders}
                    previsionTypes={previsionTypes}
                    comunasRM={comunasRM}
                />
            </FormModal>

            {/* Details/Edit Modal Unificado */}
            {selectedPatient && (
                <PatientDetailsModal
                    isOpen={showDetailsModal}
                    onClose={() => {
                        setShowDetailsModal(false);
                        setIsEditMode(false);
                        setSelectedPatient(null);
                        resetForm();
                    }}
                    patient={selectedPatient}
                    isEditMode={isEditMode}
                    onToggleEdit={toggleEditMode}
                    onSave={handleEditSubmit}
                    formData={formData}
                    setFormData={setFormData}
                    errors={errors}
                    genders={genders}
                    previsionTypes={previsionTypes}
                    comunasRM={comunasRM}
                />
            )}

            {/* Delete Confirmation */}
            <ConfirmModal
                isOpen={showDeleteModal}
                onClose={() => {
                    setShowDeleteModal(false);
                    setSelectedPatient(null);
                }}
                onConfirm={handleDelete}
                title="¿Eliminar paciente?"
                message={`¿Estás seguro de eliminar a ${selectedPatient?.firstName} ${selectedPatient?.lastNameP}? Esta acción no se puede deshacer.`}
                confirmText="Eliminar"
                variant="danger"
            />
        </PageContainer>
    );
}
