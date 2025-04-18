import React, { useEffect, useState } from 'react';
import dog from '../../images/dog.jpg';
import { useLocation } from 'react-router-dom';
import { apiGET, apiPOST } from '../../utils/apiHelper';
import { toast } from 'react-toastify';
import TreatmentPopup from './treatmentPopup';
import mediniceData from './medicines';
import editIcon from '../../images/icon/edit_icon.svg';

const TreatmentInfo = () => {
  const location = useLocation();
  const rowData = location.state?.rowData;
  console.log('row data', rowData);
  const [showEdit, setShowEdit] = useState(false);
  const [isNewTreatment, setIsNewTreatment] = useState(true);
  const [treatmentInfo, setTreatmentInfo] = useState({
    diseaseName: '',
    symptoms: '',
    notes: '',
    medication: '',
    treatmentNotes: '',
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await apiGET(
          `/treatment/get-treatment-by-admin/${rowData.petDetails._id}`,
        );
        if (response?.data?.code === 200) {
          setIsNewTreatment(false);
          const treatmentDetails = response.data?.data?.treatmentDetails;

          console.log('treatment data', treatmentDetails);

          setTreatmentInfo((prev) => ({
            ...prev,
            diseaseName: treatmentDetails.diseaseDetails?.name || '',
            notes: treatmentDetails.diseaseDetails?.note || rowData.notes || '',
            treatmentNotes: treatmentDetails.note || '',
          }));

          if (treatmentDetails.medication?.length > 0) {
            setMedicines(
              treatmentDetails.medication.map((med) => ({
                name: med.name,
                quantity: med.dose,
                type: med.type || '',
              })),
            );
          }
        } else {
          toast.error(response.data.data || 'Failed to fetch treatment data');
        }
      } catch (error) {
        console.log(error);
        toast.error('Failed to fetch treatment data');
      }
    };

    fetchData();
  }, [rowData.petDetails._id]);

  const [petInfo, setPetInfo] = useState({
    petName: rowData.petDetails?.petName || '',
    petBreed: rowData.petDetails?.petBreed || '',
    age: rowData.petDetails?.age || '',
    gender: rowData.petDetails?.gender || '',
  });

  const [medicines, setMedicines] = useState([]);
  const [showMedicineForm, setShowMedicineForm] = useState(false);

  const handleRemoveMedicine = (indexToRemove) => {
    setMedicines(medicines.filter((_, index) => index !== indexToRemove));
  };

  const handleMedicineSelect = (selectedMedicines) => {
    setMedicines(selectedMedicines);
    setShowMedicineForm(false);
  };

  const handleSubmitTreatment = async () => {
    try {
      const treatmentPayload = {
        vetId: rowData.vetId || '',
        ownerId: rowData.petOwnerId || '',
        petId: rowData.petDetails?._id || '',
        diseaseDetails: {
          name: treatmentInfo.diseaseName,
          age: petInfo.age,
          severity: 'high',
          note: treatmentInfo.notes,
        },
        medication: medicines.map((med) => ({
          name: med.name,
          dose: med.quantity,
        })),
        note: treatmentInfo.notes,
      };

      if (isNewTreatment) {
        const response = await apiPOST(
          '/treatment/create-treatment-by-admin',
          treatmentPayload,
        );

        if (response.data.code === 201) {
          toast.success('Treatment created successfully');
          setShowEdit(false);
          setIsNewTreatment(false);
        } else {
          toast.error(response.data.message || 'Failed to create treatment');
        }
      } else {
        //implement edit api here
        toast.info('Edit api not implemented yet');
        setShowEdit(false);
      }
    } catch (error) {
      console.error('Error submitting treatment:', error);
      toast.error('Failed to submit treatment');
    }
  };

  const handleEditClick = () => {
    if (showEdit) {
      handleSubmitTreatment();
    }
    setShowEdit(!showEdit);
  };
  // console.log('treatment length', treatmentDetails.length);

  console.log('diseaseNam', treatmentInfo.length > 0);
  console.log('medicines', medicines);
  return (
    <div className="min-h-screen bg-gray-50 p-8 space-y-6">
      <div className="flex gap-6 bg-white rounded-xl shadow-md p-8">
        <img
          src={dog}
          alt="Dog Profile"
          className="w-32 h-32 rounded-full object-cover shadow-md"
        />
        <div className="flex flex-col w-full gap-4">
          <div className="flex gap-4">
            <div className="w-1/2">
              <label className="block text-gray-600 font-semibold mb-1">
                Pet Name
              </label>
              <input
                type="text"
                name="petName"
                value={petInfo.petName}
                placeholder="Enter Pet Name"
                className="w-full h-10 border border-gray-300 rounded-lg px-4 focus:outline-none focus:ring-2 focus:bg-ring-blue-400 shadow-sm"
              />
            </div>
            <div className="w-1/2">
              <label className="block text-gray-600 font-semibold mb-1">
                Breed Name
              </label>
              <input
                type="text"
                name="petBreed"
                value={petInfo.petBreed}
                placeholder="Enter Breed Name"
                className="w-full h-10 border border-gray-300 rounded-lg px-4 focus:outline-none focus:ring-2 focus:bg-ring-blue-400 shadow-sm"
              />
            </div>
          </div>
          <div className="w-1/4">
            <label className="block text-gray-600 font-semibold mb-1">
              Age
            </label>
            <input
              type="text"
              name="age"
              value={petInfo.age}
              placeholder="Enter Age"
              className="w-full h-10 border border-gray-300 rounded-lg px-4 focus:outline-none focus:ring-2 focus:bg-ring-blue-400 shadow-sm"
            />
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-lg p-8 space-y-6 relative  ">
        <button onClick={handleEditClick} className="absolute top-4 right-4">
          <img src={editIcon} alt="Edit button" />
          <span className="sr-only bg-black">{showEdit ? 'Save' : 'Edit'}</span>
        </button>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <label className="block text-gray-600 font-semibold mb-1">
              Disease Name
            </label>
            <input
              type="text"
              value={treatmentInfo.diseaseName}
              onChange={(e) =>
                setTreatmentInfo((prev) => ({
                  ...prev,
                  diseaseName: e.target.value,
                }))
              }
              disabled={!showEdit}
              placeholder="Disease Name"
              className="w-full h-10 border border-gray-300 rounded-lg px-4 focus:outline-none focus:ring-2 focus:bg-ring-blue-400 shadow-sm"
            />
          </div>
          {/* <div>
            <label className="block text-gray-600 font-semibold mb-1">
              Symptoms
            </label>
            <input
              type="text"
              disabled={!showEdit}
              value={treatmentData.symptoms}
              onChange={(e) =>
                setTreatmentInfo((prev) => ({
                  ...prev,
                  symptoms: e.target.value,
                }))
              }
              placeholder="Symptoms"
              className="w-full h-10 border border-gray-300 rounded-lg px-4 focus:outline-none focus:ring-2 focus:bg-ring-blue-400 shadow-sm"
            />
          </div> */}
          <div>
            <label className="block text-gray-600 font-semibold mb-1">
              Notes
            </label>
            <input
              type="text"
              value={treatmentInfo.notes}
              disabled={!showEdit}
              onChange={(e) =>
                setTreatmentInfo((prev) => ({
                  ...prev,
                  notes: e.target.value,
                }))
              }
              placeholder="Enter Notes"
              className="w-full h-10 border border-gray-300 rounded-lg px-4 focus:outline-none focus:ring-2 focus:bg-ring-blue-400 shadow-sm"
            />
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-gray-700">Treatment</h2>
            <button
              onClick={() => setShowMedicineForm(true)}
              className="px-4 py-2 bg-buttonPrimary text-white rounded hover:bg-buttonPrimary transition-colors"
            >
              Add Medicine
            </button>
          </div>

          <div className="mt-4">
            <div className="flex items-center justify-between mb-3">
              <h4 className="text-lg font-medium text-gray-700">Medicines</h4>
            </div>
            {medicines.length === 0 ? (
              <p className="text-gray-500 italic">No medicines added yet</p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {medicines.map((medicine, index) => (
                  <div
                    key={index}
                    className="bg-blue-50 rounded-lg p-4 shadow-sm border border-blue-100 relative"
                  >
                    <button
                      onClick={() => handleRemoveMedicine(index)}
                      className="absolute top-2 right-2 text-red-500 hover:text-red-700"
                      title="Remove medicine"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-5 w-5"
                        viewBox="0 0 20 20"
                        fill="currentColor"
                      >
                        <path
                          fillRule="evenodd"
                          d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </button>
                    <h3 className="font-medium text-blue-800">
                      {medicine.name}
                    </h3>
                    <div className="mt-2 text-sm text-gray-600">
                      <p>
                        <span className="font-medium">Type:</span>{' '}
                        {medicine.type}
                      </p>
                      <p>
                        <span className="font-medium">Quantity:</span>{' '}
                        {medicine.quantity}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* <div>
          <label className="block text-gray-600 font-semibold mb-1">
            Treatment Notes
          </label>
          <input
            type="text"
            disabled={!showEdit}
            value={treatmentInfo.treatmentNotes}
            onChange={(e) =>
              setTreatmentInfo((prev) => ({
                ...prev,
                treatmentNotes: e.target.value,
              }))
            }
            placeholder="Enter Treatment Notes"
            className="w-full h-10 border border-gray-300 rounded-lg px-4 focus:outline-none focus:ring-2 focus:ring-blue-400 shadow-sm"
          />
        </div> */}
      </div>

      {showMedicineForm && (
        <TreatmentPopup
          data={mediniceData}
          onSelect={handleMedicineSelect}
          value={medicines}
          onClose={() => setShowMedicineForm(false)}
        />
      )}
    </div>
  );
};

export default TreatmentInfo;
