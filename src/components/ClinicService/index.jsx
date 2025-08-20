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
  serviceName,
  standardDuration,
  description,
  isOnlineBookingAvailable,
  icon,
  isSelected,
  selectService,
  editMode,
  isAdditional,
  onEdit,
  onDelete,
  // New service status properties
  isActive = true,
  isVisibleOnline = true,
  isBookableOnline = false,
  isInternalOnly = false,
  onStatusChange
}) => {
  const isDisabled = !editMode;

  const handleClick = () => {
    if (!isDisabled) {
      selectService(_id);
    }
  };

  const handleEdit = (e) => {
    e.stopPropagation();
    onEdit({ 
      _id, 
      serviceName, 
      description, 
      standardDuration, 
      isOnlineBookingAvailable,
      isActive,
      isVisibleOnline,
      isBookableOnline,
      isInternalOnly
    });
  };

  const handleDelete = (e) => {
    e.stopPropagation();
    onDelete(_id, serviceName);
  };

  const handleStatusChange = (statusType, value) => {
    onStatusChange(_id, statusType, value);
  };

  return (
    <div
      onClick={handleClick}
      className={`relative flex flex-col gap-3 sm:gap-4 p-3 sm:p-4 rounded-xl transition-all border-2
        ${isSelected ? "border-[#0bd7ec] bg-[#e5fcff]" : "border-transparent bg-bg2 hover:border-gray-300"}
        ${isDisabled ? "opacity-90 cursor-not-allowed pointer-events-none" : "cursor-pointer"}
        ${!isActive ? "opacity-60" : ""}
      `}
    >
      <div className={`absolute top-3 sm:top-4 right-3 sm:right-4 ${!editMode ? "hidden" : ""}`}>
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
        <div className="absolute top-3 sm:top-4 right-10 sm:right-12 flex gap-1 sm:gap-2">
          <button
            onClick={handleEdit}
            className="flex items-center justify-center transition-colors p-1"
            title="Edit Service"
          >
            <MdEdit size={16} className="sm:w-[18px] sm:h-[18px]" />
          </button>
          <button
            onClick={handleDelete}
            className="flex items-center justify-center transition-colors p-1"
            title="Delete Service"
          >
            <MdDelete size={16} className="sm:w-[18px] sm:h-[18px]" />
          </button>
        </div>
      )}
      
      <div className="flex items-start gap-3 sm:gap-4">
        <img
          src={
            serviceName === "General Examination" ? physiotherapistIcon
              : serviceName === "Pre-surgery consultation" ? surgeryIcon
                : serviceName === "Soft tissue surgery" ? surgeryIcon
                  : serviceName === "Bone surgery" ? surgeryIcon
                    : serviceName === "Dental surgery" ? dentistIcon
                      : serviceName === "Cat pension test" ? othersIcon
                        : serviceName === "Vaccination" ? cardiologistIcon
                          : serviceName === "Cardiological examination" ? heartSrokeIcon
                            : serviceName === "Consultation" ? physiotherapistIcon
                              : serviceName === "Parasite prophylaxis" ? neurologicIcon
                                : serviceName === "AI - supported microscopy" ? othersIcon
                                  : othersIcon
          }
          alt=""
          className={`${serviceName === "Others" || serviceName === "Surger" ? "w-5 h-5 sm:w-6 sm:h-6" : "w-7 h-7 sm:w-9 sm:h-9"} object-contain flex-shrink-0`}
        />

        <div className="flex-1 pr-12 sm:pr-16">
          <h3 className="text-sm font-medium text-gray-900 leading-tight">{serviceName}</h3>
          {standardDuration && (
            <p className="text-xs text-gray-500 mt-1">Duration: {standardDuration} minutes</p>
          )}
          <p className="text-xs mt-2 text-gray-700 leading-relaxed">{description}</p>
          {isOnlineBookingAvailable && (
            <div className="mt-2">
              <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full">
                Online Booking Available
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Service Status Controls */}
      {editMode && (
        <div className="border-t pt-3 mt-2">
          <div className="grid grid-cols-2 gap-2 text-xs">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={isActive}
                onChange={(e) => handleStatusChange('isActive', e.target.checked)}
                className="w-3 h-3 text-[#0bd7ec] border border-gray-300 rounded focus:ring-[#0bd7ec]"
              />
              <span className={!isActive ? 'line-through text-gray-500' : ''}>Active</span>
            </label>

            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={isVisibleOnline}
                onChange={(e) => handleStatusChange('isVisibleOnline', e.target.checked)}
                className="w-3 h-3 text-[#0bd7ec] border border-gray-300 rounded focus:ring-[#0bd7ec]"
                disabled={!isActive}
              />
              <span className={!isActive ? 'text-gray-400' : ''}>Visible Online</span>
            </label>

            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={isBookableOnline}
                onChange={(e) => handleStatusChange('isBookableOnline', e.target.checked)}
                className="w-3 h-3 text-[#0bd7ec] border border-gray-300 rounded focus:ring-[#0bd7ec]"
                disabled={!isActive || !isVisibleOnline}
              />
              <span className={!isActive || !isVisibleOnline ? 'text-gray-400' : ''}>Bookable Online</span>
            </label>

            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={isInternalOnly}
                onChange={(e) => handleStatusChange('isInternalOnly', e.target.checked)}
                className="w-3 h-3 text-[#0bd7ec] border border-gray-300 rounded focus:ring-[#0bd7ec]"
                disabled={!isActive}
              />
              <span className={!isActive ? 'text-gray-400' : ''}>Internal Only</span>
            </label>
          </div>
        </div>
      )}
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
    serviceName: '',
    description: '',
    standardDuration: '',
    isOnlineBookingAvailable: false,
    isActive: true,
    isVisibleOnline: true,
    isBookableOnline: false,
    isInternalOnly: false,
  });
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const [localServices, setLocalServices] = useState(services);
  const [serviceStatuses, setServiceStatuses] = useState({});

  useEffect(() => {
    setLocalServices(services);
    // Initialize service statuses
    const statuses = {};
    services?.forEach(service => {
      statuses[service._id] = {
        isActive: service.isActive ?? true,
        isVisibleOnline: service.isVisibleOnline ?? true,
        isBookableOnline: service.isBookableOnline ?? service.isOnlineBookingAvailable ?? false,
        isInternalOnly: service.isInternalOnly ?? false,
      };
    });
    setServiceStatuses(statuses);
  }, [services]);

  const validateForm = () => {
    const newErrors = {};
    if (!newService.serviceName) newErrors.serviceName = 'Service Name is required';
    if (!newService.description) newErrors.description = 'Description is required';
    if (!newService.standardDuration) newErrors.standardDuration = 'Duration is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const selectService = (id) => {
    setSelectedServiceIds(prev =>
      prev.includes(id) ? prev.filter(sid => sid !== id) : [...prev, id]
    );
  };

  const handleStatusChange = (serviceId, statusType, value) => {
    setServiceStatuses(prev => ({
      ...prev,
      [serviceId]: {
        ...prev[serviceId],
        [statusType]: value,
        // Auto-disable dependent options
        ...(statusType === 'isActive' && !value ? {
          isVisibleOnline: false,
          isBookableOnline: false,
          isInternalOnly: false
        } : {}),
        ...(statusType === 'isVisibleOnline' && !value ? {
          isBookableOnline: false
        } : {}),
      }
    }));
  };

  const handleClose = () => {
    setAddServiceModal(false);
    setIsEditMode(false);
    setEditingServiceId(null);
    setNewService({ 
      serviceName: '', 
      description: '', 
      standardDuration: '', 
      isOnlineBookingAvailable: false,
      isActive: true,
      isVisibleOnline: true,
      isBookableOnline: false,
      isInternalOnly: false,
    });
    setErrors({});
  };

  const handleCloseDelete = () => {
    setDeleteServiceModal(false);
    setServiceToDelete(null);
  };

  const handleServiceChange = (e) => {
    const { name, type, checked, value } = e.target;
    setNewService((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleEdit = (serviceData) => {
    setNewService({
      serviceName: serviceData.serviceName,
      description: serviceData.description,
      standardDuration: serviceData.standardDuration,
      isOnlineBookingAvailable: serviceData.isOnlineBookingAvailable,
      isActive: serviceData.isActive ?? true,
      isVisibleOnline: serviceData.isVisibleOnline ?? true,
      isBookableOnline: serviceData.isBookableOnline ?? false,
      isInternalOnly: serviceData.isInternalOnly ?? false,
    });
    setEditingServiceId(serviceData._id);
    setIsEditMode(true);
    setAddServiceModal(true);
  };

  const handleDelete = (serviceId, serviceName) => {
    setServiceToDelete({ id: serviceId, serviceName: serviceName });
    setDeleteServiceModal(true);
  };

  const confirmDelete = async () => {
    try {
      setLoading(true);
      const response = await apiPOST(`/services/delete-service/${serviceToDelete.id}`);

      if (response.status === 200) {
        toast.success('Service deleted successfully!');

        setLocalServices(prevServices =>
          prevServices.filter(service => service._id !== serviceToDelete.id)
        );

        // Remove from service statuses
        const newStatuses = { ...serviceStatuses };
        delete newStatuses[serviceToDelete.id];
        setServiceStatuses(newStatuses);

        setIsNewServiceAdded(true);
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

        const newServiceData = response.data.data || {
          ...newService,
          _id: Date.now().toString(),
          isAdditional: true
        };
        
        setLocalServices(prevServices => [...prevServices, newServiceData]);

        // Add to service statuses
        setServiceStatuses(prev => ({
          ...prev,
          [newServiceData._id]: {
            isActive: newService.isActive,
            isVisibleOnline: newService.isVisibleOnline,
            isBookableOnline: newService.isBookableOnline,
            isInternalOnly: newService.isInternalOnly,
          }
        }));

        setNewService({ 
          serviceName: '', 
          description: '', 
          standardDuration: '', 
          isOnlineBookingAvailable: false,
          isActive: true,
          isVisibleOnline: true,
          isBookableOnline: false,
          isInternalOnly: false,
        });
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

        setLocalServices(prevServices =>
          prevServices.map(service =>
            service._id === editingServiceId
              ? { 
                  ...service, 
                  serviceName: newService?.serviceName, 
                  description: newService?.description, 
                  standardDuration: newService?.standardDuration, 
                  isOnlineBookingAvailable: newService?.isOnlineBookingAvailable,
                  isActive: newService?.isActive,
                  isVisibleOnline: newService?.isVisibleOnline,
                  isBookableOnline: newService?.isBookableOnline,
                  isInternalOnly: newService?.isInternalOnly,
                }
              : service
          )
        );

        // Update service statuses
        setServiceStatuses(prev => ({
          ...prev,
          [editingServiceId]: {
            isActive: newService.isActive,
            isVisibleOnline: newService.isVisibleOnline,
            isBookableOnline: newService.isBookableOnline,
            isInternalOnly: newService.isInternalOnly,
          }
        }));

        setNewService({ 
          serviceName: '', 
          description: '', 
          standardDuration: '', 
          isOnlineBookingAvailable: false,
          isActive: true,
          isVisibleOnline: true,
          isBookableOnline: false,
          isInternalOnly: false,
        });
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
    <div className="mt-4 sm:mt-6 px-2 sm:px-0">
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-3 sm:gap-0 mb-4">
        <div>
          <h2 className="font-medium mb-[7px]">Services & Specialists</h2>
          <p className="text-textColor2 text-sm">Select your services and configure their settings</p>
        </div>
        <div className="sm:flex-shrink-0">
          <button
            onClick={() => { if (editMode) setAddServiceModal(true); }}
            className={`px-4 sm:px-5 py-2 rounded-xl text-xs font-medium transition-all
              ${editMode 
                ? 'bg-secondary text-white hover:opacity-90 cursor-pointer' 
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'}
            `}
            disabled={!editMode}
          >
            Add Your Service
          </button>
        </div>
      </div>

      {/* Add/Edit Service Modal */}
      {addServiceModal && (
        <div className="fixed inset-0 z-999999 flex items-center justify-center bg-black bg-opacity-50 p-4">
          <div className="bg-white p-4 sm:p-6 rounded-xl shadow-2xl w-full max-w-lg relative max-h-[90vh] overflow-y-auto">
            <button
              onClick={handleClose}
              className="absolute top-2 right-3 text-gray-500 hover:text-black text-xl font-bold"
            >
              &times;
            </button>
            <h2 className="text-lg sm:text-xl font-semibold mb-4 pr-6">
              {isEditMode ? 'Edit Service' : 'Add Your Service'}
            </h2>
            
            <div className='flex flex-col gap-4'>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Service Name <span className='text-red-500'>*</span>
                </label>
                <input
                  name="serviceName"
                  className={`w-full border-2 rounded-xl p-2 sm:p-3 outline-none hover:border-secondary2 text-sm ${errors.serviceName ? 'border-red-500' : ''}`}
                  onChange={handleServiceChange}
                  value={newService.serviceName}
                  placeholder="Enter Service Name"
                />
                {errors.serviceName && <p className="text-red-500 text-xs mt-1">{errors.serviceName}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Description <span className='text-red-500'>*</span>
                </label>
                <textarea
                  name="description"
                  rows={4}
                  className={`w-full border-2 rounded-xl p-2 sm:p-3 outline-none hover:border-secondary2 text-sm resize-none ${errors.description ? 'border-red-500' : ''}`}
                  onChange={handleServiceChange}
                  value={newService.description}
                  placeholder="Enter Description"
                />
                {errors.description && <p className="text-red-500 text-xs mt-1">{errors.description}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Standard Duration (minutes) <span className='text-red-500'>*</span>
                </label>
                <input
                  name="standardDuration"
                  type="number"
                  min="1"
                  className={`w-full border-2 rounded-xl p-2 sm:p-3 outline-none hover:border-[#0bd7ec] focus:border-[#0bd7ec] text-sm ${errors.standardDuration ? 'border-red-500' : 'border-gray-300'}`}
                  onChange={handleServiceChange}
                  value={newService.standardDuration}
                  placeholder="Enter duration in minutes"
                />
                {errors.standardDuration && <p className="text-red-500 text-xs mt-1">{errors.standardDuration}</p>}
              </div>

              {/* Service Status Options */}
              <div className="border-t pt-4">
                <h4 className="text-sm font-medium text-gray-700 mb-3">Service Settings</h4>
                <div className="grid grid-cols-1 gap-3">
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      name="isActive"
                      checked={newService.isActive}
                      onChange={handleServiceChange}
                      className="w-4 h-4 text-[#0bd7ec] border-2 border-gray-300 rounded focus:ring-[#0bd7ec] focus:ring-2"
                    />
                    <div>
                      <span className="text-sm font-medium text-gray-700">Active Status</span>
                      <p className="text-xs text-gray-500">Service is active and can be used</p>
                    </div>
                  </label>

                  <label className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      name="isVisibleOnline"
                      checked={newService.isVisibleOnline}
                      onChange={handleServiceChange}
                      disabled={!newService.isActive}
                      className="w-4 h-4 text-[#0bd7ec] border-2 border-gray-300 rounded focus:ring-[#0bd7ec] focus:ring-2 disabled:opacity-50"
                    />
                    <div>
                      <span className="text-sm font-medium text-gray-700">Visible Online</span>
                      <p className="text-xs text-gray-500">Customers can see this service online</p>
                    </div>
                  </label>

                  <label className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      name="isBookableOnline"
                      checked={newService.isBookableOnline}
                      onChange={handleServiceChange}
                      disabled={!newService.isActive || !newService.isVisibleOnline}
                      className="w-4 h-4 text-[#0bd7ec] border-2 border-gray-300 rounded focus:ring-[#0bd7ec] focus:ring-2 disabled:opacity-50"
                    />
                    <div>
                      <span className="text-sm font-medium text-gray-700">Bookable Online</span>
                      <p className="text-xs text-gray-500">Customers can book this service online</p>
                    </div>
                  </label>

                  <label className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      name="isInternalOnly"
                      checked={newService.isInternalOnly}
                      onChange={handleServiceChange}
                      disabled={!newService.isActive}
                      className="w-4 h-4 text-[#0bd7ec] border-2 border-gray-300 rounded focus:ring-[#0bd7ec] focus:ring-2 disabled:opacity-50"
                    />
                    <div>
                      <span className="text-sm font-medium text-gray-700">Internal Booking Only</span>
                      <p className="text-xs text-gray-500">Only staff can book this service</p>
                    </div>
                  </label>
                </div>
              </div>
              
              <button
                onClick={handleSubmit}
                className={`px-4 sm:px-5 py-2 sm:py-3 rounded-xl text-sm text-center font-medium bg-secondary text-white hover:opacity-90 transition-all mt-2 ${loading ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
                disabled={loading}
              >
                {loading ? 'Processing...' : (isEditMode ? 'Update Service' : 'Add Service')}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Service Modal */}
      {deleteServiceModal && (
        <div className="fixed inset-0 z-999999 flex items-center justify-center bg-black bg-opacity-50 p-4">
          <div className="bg-white p-4 sm:p-6 rounded-xl shadow-2xl w-full max-w-lg relative">
            <button
              onClick={handleCloseDelete}
              className="absolute top-2 right-3 text-gray-500 hover:text-black text-xl font-bold"
            >
              &times;
            </button>
            <h2 className="text-lg sm:text-xl font-semibold mb-4 pr-6">Delete Service</h2>
            <p className="mb-4 sm:mb-6 text-sm text-textColor2">
              Are you sure you want to delete "<span className="font-medium">{serviceToDelete?.serviceName}</span>"? This action cannot be undone.
            </p>
            <div className='flex flex-col sm:flex-row gap-3 sm:gap-4'>
              <button
                onClick={handleCloseDelete}
                className="flex-1 px-4 sm:px-5 py-2 rounded-xl text-sm text-center font-medium bg-gray-300 text-gray-700 hover:bg-gray-400 cursor-pointer transition-all"
              >
                Cancel
              </button>
              <button
                onClick={confirmDelete}
                className={`flex-1 px-4 sm:px-5 py-2 rounded-xl text-sm text-center font-medium bg-red-500 text-white hover:bg-red-600 transition-all ${loading ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
                disabled={loading}
              >
                {loading ? 'Deleting...' : 'Delete Service'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Services Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 sm:gap-4 mb-8 sm:mb-10">
        {localServices?.length > 0 && localServices.map((service, index) => (
          <ServiceCard
            key={service._id || index}
            {...service}
            isSelected={selectedServiceIds.includes(service._id)}
            selectService={selectService}
            editMode={editMode}
            onEdit={handleEdit}
            onDelete={handleDelete}
            // Pass service status properties
            isActive={serviceStatuses[service._id]?.isActive ?? true}
            isVisibleOnline={serviceStatuses[service._id]?.isVisibleOnline ?? true}
            isBookableOnline={serviceStatuses[service._id]?.isBookableOnline ?? false}
            isInternalOnly={serviceStatuses[service._id]?.isInternalOnly ?? false}
            onStatusChange={handleStatusChange}
          />
        ))}
      </div>
    </div>
  );
};

export default ClinicService;
