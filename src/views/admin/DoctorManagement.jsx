import { useState } from 'react';
import { Plus } from 'lucide-react';
import PageHeader from '../../components/layout/PageHeader';
import PageContainer from '../../components/layout/PageContainer';
import DataTable from '../../components/tables/DataTable';
import TableActions from '../../components/tables/TableActions';
import PrimaryButton from '../../components/buttons/PrimaryButton';
import FormModal from '../../components/modals/FormModal';
import ConfirmModal from '../../components/modals/ConfirmModal';
import DoctorDetailsModal from '../../components/doctor/DoctorDetailsModal';
import DoctorForm from '../../components/doctor/DoctorForm';
import RutDisplay from '../../components/data-display/RutDisplay';
import PhoneNumber from '../../components/data-display/PhoneNumber';
import { showToast } from '../../components/feedback/Toast';
import { isValidRut, cleanRut } from '../../utils/rutUtils';
import { comunasRM } from '../../utils/comunasRM';
import { useDoctors } from '../../hooks/useDoctors';
import { useSpecialties } from '../../hooks/useSpecialties';

export default function DoctorManagement() {
    // ✅ Conectar con Firebase
    const { doctors, loading, createDoctor, updateDoctor, deleteDoctor } = useDoctors();
    const { specialties: availableSpecialties } = useSpecialties();

    const [showCreateModal, setShowCreateModal] = useState(false);
    const [showDetailsModal, setShowDetailsModal] = useState(false);
    const [isEditMode, setIsEditMode] = useState(false);
    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [selectedDoctor, setSelectedDoctor] = useState(null);
    const [formData, setFormData] = useState({
        firstName: '',
        lastNameP: '',
        lastNameM: '',
        rut: '',
        phone: '',
        email: '',
        specialties: [],
        address: {
            street: '',
            number: '',
            apartment: '',
            comuna: null,
        },
    });
    const [errors, setErrors] = useState({});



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
            accessorKey: 'phone',
            header: 'Teléfono',
            cell: ({ row }) => <PhoneNumber value={row.original.phone} />,
        },
        {
            accessorKey: 'email',
            header: 'Email',
        },
        {
            accessorKey: 'specialties',
            header: 'Especialidades',
            cell: ({ row }) => {
                const specialties = row.original.specialties || [];
                return specialties.map(s => s.name).join(' / ') || '-';
            },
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

    const handleView = (doctor) => {
        setSelectedDoctor(doctor);
        loadDoctorDataToForm(doctor);
        setIsEditMode(false);
        setShowDetailsModal(true);
    };

    const handleEdit = (doctor) => {
        setSelectedDoctor(doctor);
        loadDoctorDataToForm(doctor);
        setIsEditMode(true);
        setShowDetailsModal(true);
    };

    const toggleEditMode = () => {
        if (isEditMode) {
            loadDoctorDataToForm(selectedDoctor);
            setErrors({});
        }
        setIsEditMode(!isEditMode);
    };

    const loadDoctorDataToForm = (doctor) => {
        // Find comuna object either by ID or name (for backward compatibility)
        const findComuna = (comuna) => {
            if (!comuna) return null;
            if (typeof comuna === 'object' && comuna.id) return comunasRM.find(c => c.id === comuna.id) || null;

            if (typeof comuna === 'string') {
                // Try ID first
                let found = comunasRM.find(c => c.id === comuna);
                if (found) return found;
                // Try name
                found = comunasRM.find(c => c.name === comuna);
                if (found) return found;
            }
            return null;
        };

        setFormData({
            firstName: doctor.firstName || '',
            lastNameP: doctor.lastNameP || '',
            lastNameM: doctor.lastNameM || '',
            rut: doctor.rut ? cleanRut(doctor.rut) : '',
            phone: doctor.phone || '',
            email: doctor.email || '',
            specialties: doctor.specialties || [],
            address: {
                street: doctor.address?.street || '',
                number: doctor.address?.number || '',
                apartment: doctor.address?.apartment || '',
                comuna: findComuna(doctor.address?.comuna),
            },
        });
    };

    const handleDeleteClick = (doctor) => {
        setSelectedDoctor(doctor);
        setShowDeleteModal(true);
    };

    const handleDelete = async () => {
        try {
            await deleteDoctor(selectedDoctor.id);
            setShowDeleteModal(false);
            setSelectedDoctor(null);
        } catch (error) {
            // Error already shown by hook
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

        if (!formData.specialties || formData.specialties.length === 0) {
            newErrors.specialties = 'Debe seleccionar al menos una especialidad';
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
            // Guardar solo ID de comuna
            const doctorData = {
                firstName: formData.firstName,
                lastNameP: formData.lastNameP,
                lastNameM: formData.lastNameM,
                rut: cleanRut(formData.rut),
                phone: formData.phone,
                email: formData.email,
                specialties: formData.specialties,
                address: {
                    ...formData.address,
                    comuna: formData.address.comuna?.id || formData.address.comuna
                }
            };

            await createDoctor(doctorData);

            setShowCreateModal(false);
            resetForm();
        } catch (error) {
            // Error already shown by hook
        }
    };

    const handleEditSubmit = async () => {
        if (!validateForm()) {
            showToast.error('Por favor corrige los errores del formulario');
            return;
        }

        try {
            // Guardar solo ID de comuna
            const doctorData = {
                firstName: formData.firstName,
                lastNameP: formData.lastNameP,
                lastNameM: formData.lastNameM,
                rut: cleanRut(formData.rut),
                phone: formData.phone,
                email: formData.email,
                specialties: formData.specialties,
                address: {
                    ...formData.address,
                    comuna: formData.address.comuna?.id || formData.address.comuna
                },
                companyId: selectedDoctor.companyId
            };

            await updateDoctor(selectedDoctor.id, doctorData);

            setSelectedDoctor({
                ...selectedDoctor,
                ...doctorData
            });

            setIsEditMode(false);
            setErrors({});
        } catch (error) {
            // Error already shown by hook
        }
    };

    const resetForm = () => {
        setFormData({
            firstName: '',
            lastNameP: '',
            lastNameM: '',
            rut: '',
            phone: '',
            email: '',
            specialties: [],
            address: {
                street: '',
                number: '',
                apartment: '',
                comuna: null,
            },
        });
        setErrors({});
        setSelectedDoctor(null);
    };



    if (loading) {
        return (
            <PageContainer
                header={
                    <PageHeader
                        title="Gestión de Médicos"
                        subtitle="Administra los médicos y sus especialidades"
                    />
                }
            >
                <div className="flex items-center justify-center h-64">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500" />
                </div>
            </PageContainer>
        );
    }

    return (
        <PageContainer
            header={
                <PageHeader
                    title="Gestión de Médicos"
                    subtitle="Administra los médicos y sus especialidades"
                    actions={
                        <PrimaryButton
                            icon={<Plus className="w-4 h-4" />}
                            onClick={() => setShowCreateModal(true)}
                        >
                            Nuevo Médico
                        </PrimaryButton>
                    }
                />
            }
        >
            <div className="card overflow-x-auto">
                <DataTable data={doctors} columns={columns} pageSize={10} />
            </div>

            {/* Create Modal */}
            <FormModal
                isOpen={showCreateModal}
                onClose={() => {
                    setShowCreateModal(false);
                    resetForm();
                }}
                onSubmit={handleCreateSubmit}
                title="Crear Nuevo Médico"
                submitText="Crear Médico"
                size="lg"
            >
                <DoctorForm
                    formData={formData}
                    setFormData={setFormData}
                    errors={errors}
                    availableSpecialties={availableSpecialties}
                    comunasRM={comunasRM}
                />
            </FormModal>

            {/* Details/Edit Modal Unificado */}
            {selectedDoctor && (
                <DoctorDetailsModal
                    isOpen={showDetailsModal}
                    onClose={() => {
                        setShowDetailsModal(false);
                        setIsEditMode(false);
                        setSelectedDoctor(null);
                        resetForm();
                    }}
                    doctor={selectedDoctor}
                    isEditMode={isEditMode}
                    onToggleEdit={toggleEditMode}
                    onSave={handleEditSubmit}
                    formData={formData}
                    setFormData={setFormData}
                    errors={errors}
                    availableSpecialties={availableSpecialties}
                    comunasRM={comunasRM}
                />
            )}

            {/* Delete Confirmation */}
            <ConfirmModal
                isOpen={showDeleteModal}
                onClose={() => {
                    setShowDeleteModal(false);
                    setSelectedDoctor(null);
                }}
                onConfirm={handleDelete}
                title="¿Eliminar médico?"
                message={`¿Estás seguro de eliminar a Dr. ${selectedDoctor?.firstName} ${selectedDoctor?.lastNameP}? Esta acción no se puede deshacer.`}
                confirmText="Eliminar"
                variant="danger"
            />
        </PageContainer>
    );
}
