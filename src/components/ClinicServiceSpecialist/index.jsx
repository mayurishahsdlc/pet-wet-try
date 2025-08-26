import { useState, useEffect } from 'react';
import { MdEdit, MdDelete } from 'react-icons/md';

import { apiPOST, apiPUT, apiDELETE } from '../../utils/apiHelper';
import { toast } from 'react-toastify';
import { useSelector } from 'react-redux';


export const SpecialistCard = ({
  _id,
  category,
  specialist,
  isSelected,
  selectSpecialist,
  editMode,
  onEdit,
  onDelete,
  isActive = true,
  onStatusChange,
  isAdditional= false,
}) => {
  console.log('isAdditional', isAdditional)
  const isDisabled = !editMode;

  const handleClick = () => {
    if (!isDisabled) {
      selectSpecialist(_id);
    }
  };

  const handleEdit = (e) => {
    e.stopPropagation();
    onEdit({
      _id,
      category,
      specialist,
      isActive,
    });
  };

  const handleDelete = (e) => {
    e.stopPropagation();
    onDelete(_id, specialist);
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
      {/* Selection Radio */}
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
              ${isSelected ? "border-[#0bd7ec]" : "border-gray-400"}`}
          >
            {isSelected && <span className="w-2 h-2 bg-[#0bd7ec] rounded-full" />}
          </span>
        </span>
      </div>

      {/* Edit/Delete Actions - Show in edit mode for all specialists */}
      {editMode && isAdditional && (
        <div className="absolute top-3 sm:top-4 right-10 sm:right-12 flex gap-2">
          <button
            onClick={handleEdit}
            className="flex items-center justify-center transition-colors p-1  rounded"
            title="Edit Specialist"
          >
            <MdEdit size={16} className="sm:w-[16px] sm:h-[16px]" />
          </button>
          <button
            onClick={handleDelete}
            className="flex items-center justify-center transition-colors p-1  rounded"
            title="Delete Specialist"
          >
            <MdDelete size={16} className="sm:w-[16px] sm:h-[16px]" />
          </button>
        </div>
      )}

      {/* Specialist Info */}
      <div className="flex items-start gap-3 sm:gap-4">
        <div className="flex-1 pr-12 sm:pr-16">
          <h3 className="text-sm font-medium text-gray-900 leading-tight">
            {specialist}
          </h3>
          <p className="text-xs mt-2 text-gray-700 leading-relaxed">
            {category}
          </p>
        </div>
      </div>


      {/* {editMode && (
        <div className="border-t pt-3 mt-2">
          <label className="flex items-center gap-2 text-xs cursor-pointer">
            <input
              type="checkbox"
              checked={isActive}
              onChange={(e) => handleStatusChange("isActive", e.target.checked)}
              className="w-3 h-3 text-[#0bd7ec] border border-gray-300 rounded focus:ring-[#0bd7ec]"
            />
            <span className={!isActive ? "line-through text-gray-500" : ""}>
              Active
            </span>
          </label>
        </div>
      )} */}
    </div>
  );
};


const ClinicServiceSpecialist = ({
  servicesSpecialist,
  selectedServiceIds,
  setSelectedServiceIds,
  editMode,
  setIsNewServiceAdded,
}) => {
  const { user } = useSelector((state) => state.auth);
  const hospitalId = user?.hospitalDetails?._id;

  const [addModal, setAddModal] = useState(false);
  const [deleteModal, setDeleteModal] = useState(false);
  const [isEditMode, setIsEditMode] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [deletingSpecialist, setDeletingSpecialist] = useState(null);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const [localSpecialists, setLocalSpecialists] = useState(servicesSpecialist);
  const [newSpecialist, setNewSpecialist] = useState({
    category: "",
    specialist: "",
    isActive: true,
  });

  useEffect(() => {
    setLocalSpecialists(servicesSpecialist);
  }, [servicesSpecialist]);

  const validateForm = () => {
    const newErrors = {};
    if (!newSpecialist.category.trim()) newErrors.category = "Category is required";
    if (!newSpecialist.specialist.trim()) newErrors.specialist = "Specialist is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const selectSpecialist = (id) => {
    setSelectedServiceIds((prev) =>
      prev.includes(id) ? prev.filter((sid) => sid !== id) : [...prev, id]
    );
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setNewSpecialist((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleEdit = (specialistData) => {
    setNewSpecialist({
      category: specialistData.category,
      specialist: specialistData.specialist,
      isActive: specialistData.isActive ?? true,
    });
    setEditingId(specialistData._id);
    setIsEditMode(true);
    setAddModal(true);
  };

  const handleDelete = (specialistId, specialistName) => {
    setDeletingSpecialist({ id: specialistId, name: specialistName });
    setDeleteModal(true);
  };

  const confirmDelete = async () => {
    if (!deletingSpecialist?.id) return;
    
    try {
      setLoading(true);
      const response = await apiPOST(`services/delete-specialist/${deletingSpecialist.id}`, {});

      if (response.status === 200) {
        toast.success("Specialist deleted successfully!");
        setLocalSpecialists((prev) =>
          prev.filter((s) => s._id !== deletingSpecialist.id)
        );
        
        setSelectedServiceIds((prev) => 
          prev.filter((id) => id !== deletingSpecialist.id)
        );
        
        setIsNewServiceAdded(true);
      } else {
        toast.error(response?.data?.message || "Failed to delete specialist!");
      }
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data?.message || "Network or server error!");
    } finally {
      setLoading(false);
      setDeleteModal(false);
      setDeletingSpecialist(null);
    }
  };

  const handleUpdateSpecialist = async () => {
    if (!validateForm()) {
      toast.error("Please fill required fields!");
      return;
    }
    
    try {
      setLoading(true);
      const response = await apiPUT(
        `/services/update-specialist/${editingId}`,
        newSpecialist
      );

      if (response.status === 200) {
        toast.success("Specialist updated successfully!");
        setLocalSpecialists((prev) =>
          prev.map((s) =>
            s._id === editingId ? { ...s, ...response.data } : s
          )
        );
        resetForm();
        setIsNewServiceAdded(true);
      } else {
        toast.error(response?.data?.message || "Failed to update specialist!");
      }
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data?.message || "Network or server error!");
    } finally {
      setLoading(false);
    }
  };

  const handleAddSpecialist = async () => {
    if (!validateForm()) {
      toast.error("Please fill required fields!");
      return;
    }
    
    try {
      setLoading(true);
      const response = await apiPOST(
        `services/add-specialist-by-admin/${hospitalId}`, 
        newSpecialist
      );

      if (response.status === 201) {
        toast.success("Specialist added successfully!");
        setLocalSpecialists((prev) => [...prev, response.data]);
        resetForm();
        setIsNewServiceAdded(true);
      } else {
        toast.error(response?.data?.message || "Failed to add specialist!");
      }
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data?.message || "Network or server error!");
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (specialistId, statusType, value) => {
    try {
      const response = await apiPUT(`specialists/update-specialist/${specialistId}`, {
        [statusType]: value
      });

      if (response.status === 200) {
        setLocalSpecialists((prev) =>
          prev.map((s) =>
            s._id === specialistId ? { ...s, [statusType]: value } : s
          )
        );
        toast.success(`Specialist ${value ? 'activated' : 'deactivated'} successfully!`);
      } else {
        toast.error("Failed to update specialist status!");
      }
    } catch (err) {
      console.error(err);
      toast.error("Failed to update specialist status!");
    }
  };

  const handleSubmit = () => {
    if (isEditMode) {
      handleUpdateSpecialist();
    } else {
      handleAddSpecialist();
    }
  };

  const resetForm = () => {
    setNewSpecialist({ category: "", specialist: "", isActive: true });
    setAddModal(false);
    setIsEditMode(false);
    setEditingId(null);
    setErrors({});
  };

  return (
    <div className="mt-4 sm:mt-6 px-2 sm:px-0">
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-3 mb-4">
        <div>
          <h2 className="font-medium mb-[7px]">Service Specialists</h2>
          <p className="text-textColor2 text-sm">Select your specialists</p>
        </div>
        {editMode && (
          <button
            onClick={() => setAddModal(true)}
            className="px-4 sm:px-5 py-2 sm:py-2 rounded-xl text-sm text-center font-medium bg-secondary text-white hover:opacity-90 transition-all mt-2"
          >
            Add Specialist
          </button>
        )}
      </div>

      {/* Add/Edit Modal */}
      {addModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 p-4">
          <div className="bg-white p-4 sm:p-6 rounded-xl shadow-2xl w-full max-w-lg relative">
            <button
              onClick={resetForm}
              className="absolute top-2 right-3 text-gray-500 hover:text-black text-xl font-bold"
            >
              &times;
            </button>
            <h2 className="text-lg font-semibold mb-4">
              {isEditMode ? "Edit Specialist" : "Add Specialist"}
            </h2>

            <div className="flex flex-col gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">
                  Category <span className="text-red-500">*</span>
                </label>
                <input
                  name="category"
                  value={newSpecialist.category}
                  onChange={handleChange}
                  className={`w-full border-2 rounded-lg p-2 text-sm ${
                    errors.category ? "border-red-500" : "border-gray-300"
                  } focus:border-blue-500 focus:outline-none`}
                  placeholder="Enter category"
                />
                {errors.category && (
                  <p className="text-red-500 text-xs mt-1">{errors.category}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">
                  Specialist <span className="text-red-500">*</span>
                </label>
                <input
                  name="specialist"
                  value={newSpecialist.specialist}
                  onChange={handleChange}
                  className={`w-full border-2 rounded-lg p-2 text-sm ${
                    errors.specialist ? "border-red-500" : "border-gray-300"
                  } focus:border-blue-500 focus:outline-none`}
                  placeholder="Enter specialist name"
                />
                {errors.specialist && (
                  <p className="text-red-500 text-xs mt-1">{errors.specialist}</p>
                )}
              </div>

              <div className="flex gap-3">
                <button
                  onClick={resetForm}
                  className="flex-1 px-5 py-2 rounded-lg text-sm font-medium border border-gray-300 text-gray-700 hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSubmit}
                  disabled={loading}
                  className={`flex-1 px-5 py-2 rounded-lg text-sm font-medium bg-secondary text-white ${
                    loading ? "opacity-50 cursor-not-allowed" : "hover:opacity-90"
                  }`}
                >
                  {loading
                    ? "Processing..."
                    : isEditMode
                    ? "Update Specialist"
                    : "Add Specialist"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleteModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 p-4">
          <div className="bg-white p-6 rounded-xl shadow-2xl w-full max-w-md">
            <h2 className="text-lg font-semibold mb-4 text-gray-900">
              Delete Specialist
            </h2>
            <p className="text-gray-700 mb-6">
              Are you sure you want to delete <strong>{deletingSpecialist?.name}</strong>? 
              This action cannot be undone.
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => {
                  setDeleteModal(false);
                  setDeletingSpecialist(null);
                }}
                className="flex-1 px-4 py-2 rounded-lg text-sm font-medium border border-gray-300 text-gray-700 hover:bg-gray-50"
                disabled={loading}
              >
                Cancel
              </button>
              <button
                onClick={confirmDelete}
                disabled={loading}
                className={`flex-1 px-4 py-2 rounded-lg text-sm font-medium bg-red-600 text-white ${
                  loading ? "opacity-50 cursor-not-allowed" : "hover:bg-red-700"
                }`}
              >
                {loading ? "Deleting..." : "Delete"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Specialists Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {console.log('localSpecialists', localSpecialists)}
        {localSpecialists?.length > 0 ? (
          localSpecialists.map((specialist) => (
            <SpecialistCard
              key={specialist._id}
              {...specialist}
              isSelected={selectedServiceIds.includes(specialist._id)}
              selectSpecialist={selectSpecialist}
              editMode={editMode}
              onEdit={handleEdit}
              onDelete={handleDelete}
              isAdditional={specialist?.isAdditional}
              onStatusChange={handleStatusChange}
            />
          ))
        ) : (
          <div className="col-span-full text-center py-8 text-gray-500">
            No specialists found. Add some specialists to get started.
          </div>
        )}
      </div>
    </div>
  );
};



// const ClinicServiceSpecialist = ({ servicesSpecialist, selectedServiceIds, setSelectedServiceIds, editMode, setIsNewServiceAdded }) => {
//   console.log(servicesSpecialist);
  
  
//     const { user } = useSelector((state) => state.auth);
//   const hospitalId = user.hospitalDetails._id
//   const [addServiceModal, setAddServiceModal] = useState(false)
//   const [deleteServiceModal, setDeleteServiceModal] = useState(false)
//   const [serviceToDelete, setServiceToDelete] = useState(null)
//   const [isEditMode, setIsEditMode] = useState(false)
//   const [editingServiceId, setEditingServiceId] = useState(null)
//   const [newService, setNewService] = useState({
//     serviceName: '',
//     description: '',
//     standardDuration: '',
//     isOnlineBookingAvailable: false,
//     isActive: true,
//     isVisibleOnline: true,
//     isBookableOnline: false,
//     isInternalOnly: false,
//   });
//   const [loading, setLoading] = useState(false);
//   const [errors, setErrors] = useState({});

//   const [localServices, setLocalServices] = useState(servicesSpecialist);
//   const [serviceStatuses, setServiceStatuses] = useState({});

//   useEffect(() => {
//     setLocalServices(servicesSpecialist);
//     // Initialize service statuses
//     const statuses = {};
//     servicesSpecialist?.forEach(service => {
//       statuses[service._id] = {
//         isActive: service.isActive ?? true,
//         isVisibleOnline: service.isVisibleOnline ?? true,
//         isBookableOnline: service.isBookableOnline ?? service.isOnlineBookingAvailable ?? false,
//         isInternalOnly: service.isInternalOnly ?? false,
//       };
//     });
//     setServiceStatuses(statuses);
//   }, [servicesSpecialist]);

//   const validateForm = () => {
//     const newErrors = {};
//     if (!newService.serviceName) newErrors.serviceName = 'Service Name is required';
//     if (!newService.description) newErrors.description = 'Description is required';
//     if (!newService.standardDuration) newErrors.standardDuration = 'Duration is required';
//     setErrors(newErrors);
//     return Object.keys(newErrors).length === 0;
//   };

//   const selectService = (id) => {
//     setSelectedServiceIds(prev =>
//       prev.includes(id) ? prev.filter(sid => sid !== id) : [...prev, id]
//     );
//   };


//   const handleServiceChange = (e) => {
//     const { name, type, checked, value } = e.target;
//     setNewService((prev) => ({
//       ...prev,
//       [name]: type === "checkbox" ? checked : value,
//     }));
//   };

//   const handleEdit = (serviceData) => {
//     setNewService({
//       serviceName: serviceData.serviceName,
//       description: serviceData.description,
//       standardDuration: serviceData.standardDuration,
//       isOnlineBookingAvailable: serviceData.isOnlineBookingAvailable,
//       isActive: serviceData.isActive ?? true,
//       isVisibleOnline: serviceData.isVisibleOnline ?? true,
//       isBookableOnline: serviceData.isBookableOnline ?? false,
//       isInternalOnly: serviceData.isInternalOnly ?? false,
//     });
//     setEditingServiceId(serviceData._id);
//     setIsEditMode(true);
//     setAddServiceModal(true);
//   };





//   const handleUpdateService = async () => {
//     if (!validateForm()) {
//       toast.error('Please fill in all required fields!');
//       return;
//     }
//     try {
//       setLoading(true);
//       const response = await apiPUT(`services/update-service/${editingServiceId}`, newService);

//       if (response.status === 200) {
//         toast.success('Service updated successfully!');

//         setLocalServices(prevServices =>
//           prevServices.map(service =>
//             service._id === editingServiceId
//               ? { 
//                   ...service, 
//                   serviceName: newService?.serviceName, 
//                   description: newService?.description, 
//                   standardDuration: newService?.standardDuration, 
//                   isOnlineBookingAvailable: newService?.isOnlineBookingAvailable,
//                   isActive: newService?.isActive,
//                   isVisibleOnline: newService?.isVisibleOnline,
//                   isBookableOnline: newService?.isBookableOnline,
//                   isInternalOnly: newService?.isInternalOnly,
//                 }
//               : service
//           )
//         );

//         // Update service statuses
//         setServiceStatuses(prev => ({
//           ...prev,
//           [editingServiceId]: {
//             isActive: newService.isActive,
//             isVisibleOnline: newService.isVisibleOnline,
//             isBookableOnline: newService.isBookableOnline,
//             isInternalOnly: newService.isInternalOnly,
//           }
//         }));

//         setNewService({ 
//           serviceName: '', 
//           description: '', 
//           standardDuration: '', 
//           isOnlineBookingAvailable: false,
//           isActive: true,
//           isVisibleOnline: true,
//           isBookableOnline: false,
//           isInternalOnly: false,
//         });
//         setAddServiceModal(false);
//         setIsEditMode(false);
//         setEditingServiceId(null);
//         setIsNewServiceAdded(true);
//         setErrors({});
//       } else {
//         toast.error(response?.data?.message || 'Failed to update service!');
//       }
//     } catch (error) {
//       console.error('Error:', error);
//       toast.error('Network or server error!');
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleSubmit = () => {
//     if (isEditMode) {
//       handleUpdateService();
//     } else {
//       handleAddService();
//     }
//   };

//   return (
//     <div className="mt-4 sm:mt-6 px-2 sm:px-0">
//       <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-3 sm:gap-0 mb-4">
//         <div>
//           <h2 className="font-medium mb-[7px]">Specialists</h2>
//           <p className="text-textColor2 text-sm">Select your</p>
//         </div>
        
//       </div>

//       {/* Add/Edit Service Modal */}
//       {addServiceModal && (
//         <div className="fixed inset-0 z-999999 flex items-center justify-center bg-black bg-opacity-50 p-4">
//           <div className="bg-white p-4 sm:p-6 rounded-xl shadow-2xl w-full max-w-lg relative max-h-[90vh] overflow-y-auto">
//             <button
//               onClick={handleClose}
//               className="absolute top-2 right-3 text-gray-500 hover:text-black text-xl font-bold"
//             >
//               &times;
//             </button>
//             <h2 className="text-lg sm:text-xl font-semibold mb-4 pr-6">
//               {isEditMode ? 'Edit Service' : 'Add Your Service'}
//             </h2>
            
//             <div className='flex flex-col gap-4'>
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-1">
//                   Specialist Category <span className='text-red-500'>*</span>
//                 </label>
//                 <input
//                   name="serviceName"
//                   className={`w-full border-2 rounded-xl p-2 sm:p-3 outline-none hover:border-secondary2 text-sm ${errors.serviceName ? 'border-red-500' : ''}`}
//                   onChange={handleServiceChange}
//                   value={newService.serviceName}
//                   placeholder="Enter Service Name"
//                 />
//                 {errors.serviceName && <p className="text-red-500 text-xs mt-1">{errors.serviceName}</p>}
//               </div>

//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-1">
//                   Specialist <span className='text-red-500'>*</span>
//                 </label>
//                 <textarea
//                   name="description"
//                   rows={4}
//                   className={`w-full border-2 rounded-xl p-2 sm:p-3 outline-none hover:border-secondary2 text-sm resize-none ${errors.description ? 'border-red-500' : ''}`}
//                   onChange={handleServiceChange}
//                   value={newService.description}
//                   placeholder="Enter Description"
//                 />
//                 {errors.description && <p className="text-red-500 text-xs mt-1">{errors.description}</p>}
//               </div>




//               <button
//                 onClick={handleSubmit}
//                 className={`px-4 sm:px-5 py-2 sm:py-3 rounded-xl text-sm text-center font-medium bg-secondary text-white hover:opacity-90 transition-all mt-2 ${loading ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
//                 disabled={loading}
//               >
//                 {loading ? 'Processing...' : (isEditMode ? 'Update Service' : 'Add Service')}
//               </button>
//             </div>
//           </div>
//         </div>
//       )}



//       {/* Services Grid */}
//       <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 sm:gap-4 mb-8 sm:mb-10">
//         {localServices?.length > 0 && localServices.map((service, index) => (
//           <ServiceCard
//             key={service._id || index}
//             {...service}
//             isSelected={selectedServiceIds.includes(service._id)}
//             selectService={selectService}
//             editMode={editMode}
//             onEdit={handleEdit}
//             onDelete={handleDelete}
//             // Pass service status properties
//             isActive={serviceStatuses[service._id]?.isActive ?? true}
//             isVisibleOnline={serviceStatuses[service._id]?.isVisibleOnline ?? true}
//             isBookableOnline={serviceStatuses[service._id]?.isBookableOnline ?? false}
//             isInternalOnly={serviceStatuses[service._id]?.isInternalOnly ?? false}
//             onStatusChange={handleStatusChange}
//           />
//         ))}
//       </div>
//     </div>
//   );
// };

export default ClinicServiceSpecialist;
