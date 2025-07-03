import { useState, useEffect } from 'react';
import { MdEdit, MdDelete } from 'react-icons/md';
import examinationIcon from '../../images/services/examination.svg';
import surgicalIcon from '../../images/services/surgical.svg';
import protectionIcon from '../../images/services/protection.svg';
import petVaccinationIcon from '../../images/services/pet-vaccine.svg';
import servicePawIcon from '../../images/services/servicePaws.svg';
import consultationIcon from '../../images/services/consultation.svg';

import surgeryIcon from '../../images/serviceIcons/surgery.svg'
import physiotherapistIcon from '../../images/serviceIcons/physiotherapist.svg'
import othersIcon from '../../images/serviceIcons/others.svg'
import cardiologistIcon from '../../images/serviceIcons/cardiologist.svg'
import dentistIcon from '../../images/serviceIcons/dentist.svg'
import neurologicIcon from '../../images/serviceIcons/neurologic.svg'
import heartSrokeIcon from '../../images/serviceIcons/heart-stroke-icon.webp'
import { apiPOST, apiPUT, apiDELETE } from '../../utils/apiHelper';
import { toast } from 'react-toastify';
import { useSelector } from 'react-redux';

export const ServiceCard = ({
  _id,
  title,
  duration,
  description,
  icon,
  isSelected,
  selectService,
  editMode,
  isAdditional,
  onEdit,
  onDelete
}) => {
  const isDisabled = !editMode;

  const handleClick = () => {
    if (!isDisabled) {
      selectService(_id);
    }
  };

  const handleEdit = (e) => {
    e.stopPropagation();
    onEdit({ _id, title, description });
  };

  const handleDelete = (e) => {
    e.stopPropagation();
    onDelete(_id, title);
  };

  return (
    <div
      onClick={handleClick}
      className={`relative flex items-start gap-4 p-4 rounded-xl transition-all border-2
        ${isSelected ? "border-[#0bd7ec] bg-[#e5fcff]" : "border-transparent bg-bg2 hover:border-gray-300"}
        ${isDisabled ? "opacity-90 cursor-not-allowed pointer-events-none" : "cursor-pointer"}
      `}
    >
      <div className="absolute top-4 right-4">
        <span className="relative block w-5 h-5">
          <input
            type="radio"
            checked={isSelected}
            readOnly
            className="opacity-0 w-full h-full absolute inset-0 cursor-pointer"
            disabled={isDisabled}
          />
          <span
            className={`w-4 h-4 rounded-full border-2 flex items-center justify-center transition-all
              ${isSelected ? "border-[#0bd7ec]" : "border-gray-400"}
            `}
          >
            {isSelected && (
              <span className="w-2 h-2 bg-[#0bd7ec] rounded-full" />
            )}
          </span>
        </span>
      </div>

      {isAdditional && editMode && (
        <div className="absolute top-4 right-12 flex gap-2">
          <button
            onClick={handleEdit}
            className="flex items-center justify-center transition-colors"
            title="Edit Service"
          >
            <MdEdit size={18} />
          </button>
          <button
            onClick={handleDelete}
            className=" flex items-center justify-center transition-colors"
            title="Delete Service"
          >
            <MdDelete size={18} />
          </button>
        </div>
      )}

      <img
        src={
          title === "Examination Treatment" ? physiotherapistIcon
            : title === "Surgical consultation" ? surgeryIcon
              : title === "Others" || title === "Surger" ? othersIcon
                : title === "Annual vaccination" ? cardiologistIcon
                  : title === "Cardiologist" ? heartSrokeIcon
                    : title === "Initial Vaccination/ Consultation" ? dentistIcon
                      : title === "Geriatric examination" ? neurologicIcon
                        : othersIcon
        }
        alt=""
        className={`${title === "Others" || title === "Surger" ? "w-6 h-6" : "w-9 h-9"} object-contain`}
      />

      <div>
        <h3 className="text-sm font-medium text-gray-900">{title}</h3>
        <p className="text-[0.7rem] mt-1 text-gray-500">{duration}</p>
        <p className="text-xs mt-2 text-gray-700">{description}</p>
      </div>
    </div>
  );
};


const ClinicService = ({ services, selectedServiceIds, setSelectedServiceIds, editMode, setIsNewServiceAdded }) => {

  const { user } = useSelector((state) => state.auth);
  const hospitalId = user.hospitalDetails._id
  const [addServiceModal, setAddServiceModal] = useState(false)
  const [deleteServiceModal, setDeleteServiceModal] = useState(false)
  const [serviceToDelete, setServiceToDelete] = useState(null)
  const [isEditMode, setIsEditMode] = useState(false)
  const [editingServiceId, setEditingServiceId] = useState(null)
  const [newService, setNewService] = useState({
    title: '',
    description: '',
  });
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  
  // Local state to manage services and keep them in sync
  const [localServices, setLocalServices] = useState(services);

  // Update local services when props change
  useEffect(() => {
    setLocalServices(services);
  }, [services]);
  
  const validateForm = () => {
    const newErrors = {};
    if (!newService.title) newErrors.title = 'Title is required';
    if (!newService.description) newErrors.description = 'Description is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const selectService = (id) => {
    setSelectedServiceIds(prev =>
      prev.includes(id) ? prev.filter(sid => sid !== id) : [...prev, id]
    );
  };

  const handleClose = () => {
    setAddServiceModal(false);
    setIsEditMode(false);
    setEditingServiceId(null);
    setNewService({ title: '', description: '' });
    setErrors({});
  };

  const handleCloseDelete = () => {
    setDeleteServiceModal(false);
    setServiceToDelete(null);
  };

  const handleServiceChange = (e) => {
    const { name, value } = e.target;
    setNewService((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleEdit = (serviceData) => {
    setNewService({
      title: serviceData.title,
      description: serviceData.description,
    });
    setEditingServiceId(serviceData._id);
    setIsEditMode(true);
    setAddServiceModal(true);
  };

  const handleDelete = (serviceId, serviceTitle) => {
    setServiceToDelete({ id: serviceId, title: serviceTitle });
    setDeleteServiceModal(true);
  };

  const confirmDelete = async () => {
    try {
      setLoading(true);
      const response = await apiPOST(`/services/delete-service/${serviceToDelete.id}`);
      
      if (response.status === 200) {
        toast.success('Service deleted successfully!');
        
        // Update local services state immediately
        setLocalServices(prevServices => 
          prevServices.filter(service => service._id !== serviceToDelete.id)
        );
        
        setIsNewServiceAdded(true); // Refresh the services list
        // Remove from selected services if it was selected
        setSelectedServiceIds(prev => prev.filter(id => id !== serviceToDelete.id));
        handleCloseDelete();
      }
    } catch (error) {
      toast.error('Error deleting service!');
      handleCloseDelete();
      console.error('Error deleting service:', error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleAddService = async () => {
    if (!validateForm()) {
      toast.error('Please fill in all required fields!');
      return;
    }
    try {
      setLoading(true);
      const response = await apiPOST(`services/add-service-by-admin/${hospitalId}`, newService);

      if (response.status === 201) {
        toast.success('Service added successfully!');
        
        // Add new service to local state immediately
        const newServiceData = response.data.data || { 
          ...newService, 
          _id: Date.now().toString(), // Temporary ID until refresh
          isAdditional: true 
        };
        setLocalServices(prevServices => [...prevServices, newServiceData]);
        
        setNewService({ title: '', description: '' });
        setAddServiceModal(false);
        setIsNewServiceAdded(true)
        setErrors({});
      } else {
        toast.error(response?.data?.data || 'Failed to add service!');
      }
    } catch (error) {
      console.error('Error:', error);
      toast.error('Network or server error!');
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateService = async () => {
    if (!validateForm()) {
      toast.error('Please fill in all required fields!');
      return;
    }
    try {
      setLoading(true);
      const response = await apiPUT(`services/update-service/${editingServiceId}`, newService);

      if (response.status === 200) {
        toast.success('Service updated successfully!');
        
        // Update local services state immediately
        setLocalServices(prevServices => 
          prevServices.map(service => 
            service._id === editingServiceId 
              ? { ...service, title: newService.title, description: newService.description }
              : service
          )
        );

        setNewService({ title: '', description: '' });
        setAddServiceModal(false);
        setIsEditMode(false);
        setEditingServiceId(null);
        setIsNewServiceAdded(true);
        setErrors({});
      } else {
        toast.error(response?.data?.message || 'Failed to update service!');
      }
    } catch (error) {
      console.error('Error:', error);
      toast.error('Network or server error!');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = () => {
    if (isEditMode) {
      handleUpdateService();
    } else {
      handleAddService();
    }
  };

  return (
    <div className="mt-6">
      <div className="flex justify-between mb-4">
        <div>
          <h2 className="font-medium mb-[7px]">Services</h2>
          <p className="text-textColor2 text-sm">Select your Service</p>
        </div>
        <div>
          <div
            onClick={() => { if (editMode) setAddServiceModal(true); }}
            className={`px-5 py-2 rounded-xl text-xs font-medium  bg-secondary text-white hover:opacity-90
                  ${editMode ? 'cursor-pointer' : 'cursor-default'}
              `}
          >
            Add Your Service
          </div>
        </div>
      </div>

      {addServiceModal && (
        <div className="fixed inset-0 z-999999 flex items-center justify-center bg-black bg-opacity-50">
          <div className="bg-white p-6 rounded-xl shadow-2xl w-full max-w-lg relative">
            <button
              onClick={handleClose}
              className="absolute top-2 right-3 text-gray-500 hover:text-black text-xl font-bold"
            >
              &times;
            </button>
            <h2 className="text-xl font-semibold mb-4">
              {isEditMode ? 'Edit Service' : 'Add Your Service'}
            </h2>
            <p className="mb-2 mt-2 text-sm text-textColor2">
              <div className='flex flex-col gap-4'>
                <input
                  name="title"
                  className={`w-full border-2 rounded-xl p-2 outline-none hover:border-secondary2 ${errors.title ? 'border-red-500' : ''}`}
                  onChange={handleServiceChange}
                  value={newService.title}
                  placeholder="Enter Title"
                />
                {errors.title && <p className="text-red-500 text-xs">{errors.title}</p>}

                <textarea
                  name="description"
                  rows={4}
                  className={`w-full border-2 rounded-xl p-2 outline-none hover:border-secondary2 ${errors.description ? 'border-red-500' : ''}`}
                  onChange={handleServiceChange}
                  value={newService.description}
                  placeholder="Enter Description"
                />
                {errors.description && <p className="text-red-500 text-xs">{errors.description}</p>}

                <div
                  onClick={handleSubmit}
                  className={`px-5 py-2 rounded-xl text-sm text-center font-medium bg-secondary text-white hover:opacity-90 cursor-pointer ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}
                  disabled={loading}
                >
                  {loading ? 'Processing...' : (isEditMode ? 'Update Service' : 'Add Service')}
                </div>

              </div>

            </p>

          </div>
        </div>
      )}

      {deleteServiceModal && (
        <div className="fixed inset-0 z-999999 flex items-center justify-center bg-black bg-opacity-50">
          <div className="bg-white p-6 rounded-xl shadow-2xl w-full max-w-lg relative">
            <button
              onClick={handleCloseDelete}
              className="absolute top-2 right-3 text-gray-500 hover:text-black text-xl font-bold"
            >
              &times;
            </button>
            <h2 className="text-xl font-semibold mb-4">Delete Service</h2>
            <p className="mb-6 text-sm text-textColor2">
              Are you sure you want to delete "<span className="font-medium">{serviceToDelete?.title}</span>"? This action cannot be undone.
            </p>
            <div className='flex gap-4'>
              <div
                onClick={handleCloseDelete}
                className="flex-1 px-5 py-2 rounded-xl text-sm text-center font-medium bg-gray-300 text-gray-700 hover:bg-gray-400 cursor-pointer"
              >
                Cancel
              </div>
              <div
                onClick={confirmDelete}
                className={`flex-1 px-5 py-2 rounded-xl text-sm text-center font-medium bg-red-500 text-white hover:bg-red-600 cursor-pointer ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}
                disabled={loading}
              >
                {loading ? 'Deleting...' : 'Delete Service'}
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10">
        {localServices?.length > 0 && localServices.map((service, index) => (
          <ServiceCard
            key={service._id || index}
            {...service}
            isSelected={selectedServiceIds.includes(service._id)}
            selectService={selectService}
            editMode={editMode}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        ))}
      </div>

    </div>
  );
};

export default ClinicService;