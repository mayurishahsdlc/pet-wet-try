import React, { useState, Fragment, useMemo, useEffect, useRef } from 'react';
import { Dialog, Transition } from '@headlessui/react';
import { FaTimes, FaCopy, FaPen, FaUserAlt, FaSearch, FaCheck, FaWeight } from 'react-icons/fa';
import { apiGET, apiPOST } from '../../../utils/apiHelper';
import { toast } from 'react-toastify';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';
import backArrow from "../../../images/icon/backarrow.svg"
import { ArrowBack, ArrowForward } from '@mui/icons-material';
import { TbRulerMeasure } from 'react-icons/tb';
import { useSelector } from 'react-redux';
import { CheckIcon } from '@heroicons/react/24/outline';

const Stepper = ({ currentStep, totalSteps, steps, onStepClick }) => {
  return (
    <div className="w-full px-2 sm:px-4 md:px-6 py-2 sm:py-3 md:py-4 bg-white border-b border-gray-200">
      <div className="flex items-center justify-between relative px-1 sm:px-0">
        <div 
          className="absolute top-[12px] xs:top-[14px] sm:top-[16px] md:top-[20px] h-0.5 bg-gray-300 z-0" 
          style={{
            left: '8%',
            right: '8%'
          }}
        />
        
        <div
          className="absolute top-[12px] xs:top-[14px] sm:top-[16px] md:top-[20px] h-0.5 bg-secondary2 z-0 transition-all duration-300"
          style={{
            left: '8%',
            width: `${84 * ((currentStep - 1) / (totalSteps - 1))}%`
          }}
        ></div>

        {steps.map((step, index) => {
          const stepNumber = index + 1;
          const isCompleted = stepNumber < currentStep;
          const isActive = stepNumber === currentStep;

          return (
            <div
              key={stepNumber}
              className="flex flex-col items-center relative z-10 cursor-pointer flex-1 max-w-[60px] xs:max-w-[70px] sm:max-w-[80px] md:max-w-none"
              onClick={() => onStepClick && onStepClick(stepNumber)}
            >
              <div className={`
                w-6 h-6 xs:w-7 xs:h-7 sm:w-8 sm:h-8 md:w-10 md:h-10 lg:w-12 lg:h-12 
                rounded-full flex items-center justify-center text-xs font-medium 
                transition-all duration-300 flex-shrink-0
                ${isCompleted
                  ? 'bg-secondary2 text-white'
                  : isActive
                    ? 'bg-secondary2 text-white'
                    : 'bg-gray-400 text-white'
                }
              `}>
                {isCompleted ? (
                  <CheckIcon className="w-2 h-2 xs:w-2.5 xs:h-2.5 sm:w-3 sm:h-3 md:w-4 md:h-4" />
                ) : (
                  stepNumber
                )}
              </div>

              <span className={`
                mt-1 xs:mt-1.5 sm:mt-2 
                text-[8px] xs:text-[9px] sm:text-[10px] md:text-xs lg:text-sm 
                font-medium sm:font-semibold 
                transition-all duration-300 text-center leading-tight 
                w-full px-0.5 overflow-hidden
                ${isCompleted || isActive
                  ? 'text-black'
                  : 'text-gray-500'
                }
              `}>
                <span className="block sm:hidden">
                  {step.split(' ')[0]}
                </span>
                <span className="hidden sm:block">
                  {step}
                </span>
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};


const PrevDisease = ({
  open,
  onClose,
  setStep,
  appointmentId,
  petId,
  ownerId,
  treatmentResponse,
  age,
  breed,
  sex,
  weight,
  hospitalId,
  currentStep = 4,
  totalSteps = 5,
}) => {
  const steps = [
    'Prophylaxis',
    'Feeding',
    'Symptoms',
    'Previous Diseases',
    'Other Pets'
  ];

  const handleStepClick = (stepNumber) => {
    // Map step numbers to your step values
    const stepMap = {
      1: 2,  // Prophylaxis
      2: 3,  // Feeding
      3: 4,  // Symptoms
      4: 5,  // Previous Diseases
      5: 6,  // Other Pets
    };
    
    setStep(stepMap[stepNumber]);
  };

  const { user } = useSelector((state) => state.auth);

  const bodyAreas = [
    {
      title: 'Gastro Intestinal Tract',
      diseases: [
        'Obesity',
        'Allergies',
        'Pancreatitis',
        'Gastric Torsion',
        'IBD',
        'Foreign Body',
      ],
    },
    {
      title: 'Oral Cavity',
      diseases: [
        'Dental Disease (FORL)',
        'Dental Calculus',
        'Dental Extractions',
      ],
    },
    {
      title: 'Respiratory System',
      diseases: [
        'Kernel Cough',
        'Asthma',
        'Pneumonia',
        'Tracheal Collapse',
        'Bronchial Cough',
      ],
    },
    {
      title: 'Cardiovascular System',
      diseases: [
        'Mitral Valve Insufficiency',
        'PDA',
        'Hypertensive',
        'DCM',
        'HCM',
      ],
    },
    { title: 'Eyes', diseases: ['Conjunctivitis', 'Corneal Ulcer'] },
    {
      title: 'Neurology',
      diseases: ['Epilepsy', 'Herniated Disc', 'Vestibular Syndrome'],
    },
    {
      title: 'Skeleton and Muscles',
      diseases: [
        'Arthritis',
        'Patella Luxation',
        'Cruciate Ligament Tear',
        'Bone Fracture',
      ],
    },
    { title: 'Skin', diseases: ['Alopecia', 'Ear Infection', 'Hot Spot'] },
    { title: 'Tumor', diseases: ['Tumor Type'] },
    {
      title: 'Urogenital Tract',
      diseases: ['Renal Insufficiency', 'Pyometra', 'Cystitis'],
    },
    {
      title: 'Endocrinology',
      diseases: ['Diabetes', 'Hypothyroidism', 'Hyperthyroidism'],
    },
    {
      title: 'Other Organ Systems',
      diseases: ['Parvovirus', 'Cushing', 'Addison', 'FIP', 'FIV', 'FELV'],
    },
  ];

  const [selectedDiseases, setSelectedDiseases] = useState({});
  const [editorContent, setEditorContent] = useState('');
  const [isEditing, setIsEditing] = useState(true);
  const [showPatientInfo, setShowPatientInfo] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [showSearchResults, setShowSearchResults] = useState(false);

  // Create a flat list of all diseases with their area information for searching
  const allDiseases = useMemo(() => {
    const diseases = [];
    bodyAreas.forEach(area => {
      area.diseases.forEach(disease => {
        diseases.push({
          name: disease,
          area: area.title,
          id: `${area.title}-${disease}`
        });
      });
    });
    return diseases;
  }, [bodyAreas]);

  const searchDropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchDropdownRef.current && !searchDropdownRef.current.contains(event.target)) {
        setShowSearchResults(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  // Filter diseases based on search term
  const filteredDiseases = useMemo(() => {
    if (!searchTerm.trim()) return [];

    return allDiseases.filter(disease =>
      disease.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      disease.area.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [searchTerm, allDiseases]);

  // Check if a disease is selected
  const isDiseaseSelected = (area, disease) => {
    return selectedDiseases[area]?.includes(disease) || false;
  };

  const toggleDiseaseSelection = (area, disease) => {
    setSelectedDiseases((prev) => {
      const areaDiseases = prev[area] || [];
      return {
        ...prev,
        [area]: areaDiseases.includes(disease)
          ? areaDiseases.filter((d) => d !== disease)
          : [...areaDiseases, disease],
      };
    });
  };

  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearchTerm(value);
    setShowSearchResults(value.trim().length > 0);
  };

  const handleSearchSelect = (disease) => {
    toggleDiseaseSelection(disease.area, disease.name);
    // Optional: Clear search after selection
    // setSearchTerm('');
    // setShowSearchResults(false);
  };

  const clearSearch = () => {
    setSearchTerm('');
    setShowSearchResults(false);
  };

  const handleEditorChange = (content) => {
    setEditorContent(content);
  };

  const handleCopyText = () => {
    const strippedText = editorContent.replace(/<[^>]*>/g, '');
    navigator.clipboard.writeText(strippedText);
    toast.success('Copied to clipboard!');
  };

  const toggleEditMode = () => {
    setIsEditing((prev) => !prev);
  };

  const generateAnamnesisText = () => {
    let text = '';
    Object.keys(selectedDiseases).forEach((area) => {
      const diseases = selectedDiseases[area];
      if (diseases.length > 0) {
        text += `<strong>${area}:</strong><ul>`;
        diseases.forEach((disease) => {
          text += `<li>${disease}</li>`;
        });
        text += '</ul>';
      }
    });
    setEditorContent(text);
  };

  const handleSubmit = async () => {
    const payload = {
      previousDisease: {
        areas: Object.keys(selectedDiseases).map((area) => ({
          areaName: area,
          diseases: selectedDiseases[area],
        })),
        note: editorContent,
      },
      ...(treatmentResponse?.isDataEmpty && {
    appointmentId: appointmentId,
    hospitalId: hospitalId,
    petId: petId,
    ownerId: ownerId,
  }),
    };

    try {

      const apiEndpoint = treatmentResponse?.isDataEmpty 
      ? `/treatment/create-treatment`  
      : `/treatment/update-treatment/${appointmentId}`; 

      const response = await apiPOST(
      apiEndpoint, payload
      );

      if (response.status === 200 || response.status === 201) {
        toast.success('Previous diseases information saved successfully');
        setStep(6);
      } else {
        toast.error('Failed to save previous diseases information');
      }
    } catch (error) {
      console.error('Error:', error);
      toast.error('Failed to save previous diseases information');
    }
  };

  const handleSkip = () => {
    setStep(6);
  }

  React.useEffect(() => {
    generateAnamnesisText();
  }, [selectedDiseases]);

  const togglePatientInfo = () => {
    setShowPatientInfo((prev) => !prev);
  };

  const getPetAge = (dob) => {
    if (!dob) return "-";
    const birthDate = new Date(dob);
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    const dayDiff = today.getDate() - birthDate.getDate();

    if (monthDiff < 0 || (monthDiff === 0 && dayDiff < 0)) {
      age--;
    }

    return `${age} year${age !== 1 ? "s" : ""}`;
  };

  const [ownerAndPetData, setownerAndPetData] = useState(null);

  console.log(ownerAndPetData);

  useEffect(() => {
    const fetchData = async () => {
      const response = await apiGET(`/doctor-appointment/get-owner-pet-details/${appointmentId}`);
      try {
        if (response.status === 200) {
          setownerAndPetData(response.data.data)
        }
      } catch (error) {
        console.error('Error fetching data:', error);
      }
    };

    fetchData();
  }, []);

  const [appointments, setAppointments] = useState([]);
  const [patientHistory, setPatientHistory] = useState('');

  useEffect(() => {
    const fetchAppointments = async () => {
      try {
        const response = await apiGET(`/appointments/pet/${petId}`);
        if (response.status === 200) {
          setAppointments(response.data.data);
        }
      } catch (error) {
        console.error('Error fetching appointments:', error);
      }
    };

    fetchAppointments();
  }, [petId]);

  return (
    <Transition appear show={open} as={Fragment}>
      <Dialog as="div" className="relative z-50" onClose={onClose}>
        <Transition.Child
          as={Fragment}
          enter="ease-out duration-300"
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leave="ease-in duration-200"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <div className="fixed inset-0 bg-black bg-opacity-25" />
        </Transition.Child>

        <div className="fixed inset-0 overflow-y-auto">
          <div className="flex min-h-full items-center justify-center p-4 text-center">
            <Transition.Child
              as={Fragment}
              enter="ease-out duration-300"
              enterFrom="opacity-0 scale-95"
              enterTo="opacity-100 scale-100"
              leave="ease-in duration-200"
              leaveFrom="opacity-100 scale-100"
              leaveTo="opacity-0 scale-95"
            >
              <Dialog.Panel className="w-full md:max-w-6xl h-[98vh] overflow-y-auto flex flex-col transform bg-white shadow-xl transition-all">
                <Stepper
                  currentStep={currentStep}
                  totalSteps={totalSteps}
                  steps={steps}
                  onStepClick={handleStepClick}
                />
                <div className="bg-gray-50 px-6 py-4 border-b border-gray-200">
                  <div className="flex flex-col lg:flex-row lg:justify-between gap-4">
                    {/* Top row - Back arrow, Title, Close button */}
                    <div className="flex justify-between items-center w-full lg:w-auto">
                      <span onClick={() => setStep("treatmentPopup")}>
                        <img src={backArrow} alt="backArrow" className='w-5 cursor-pointer' />
                      </span>

                      <Dialog.Title
                        as="h3"
                        className="text-lg sm:text-xl font-bold leading-6 text-gray-900 mx-4 text-center"
                      >
                        Anamnesis Process
                      </Dialog.Title>

                      <div className="relative md:hidden">
                        <button
                          onClick={onClose}
                          className="text-gray-500 hover:text-gray-700 focus:outline-none"
                        >
                          <FaTimes className="" />
                        </button>
                      </div>
                    </div>

                    {/* Content row - Owner and Pet info */}
                    <div className="flex flex-col lg:flex-row gap-4 lg:gap-6 lg:items-center">
                      {/* Owner Info */}
                      <div className="flex-shrink-0">
                        <div className="text-sm text-left text-gray-800">
                          <div>
                            <span className="font-semibold">Owner:</span>{' '}
                            <span className="break-words">
                              {ownerAndPetData?.petOwnerDetails?.surName} {ownerAndPetData?.petOwnerDetails?.firstName}
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Pet Info */}
                      <div className="flex-1 min-w-0">
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:flex lg:justify-between lg:items-center gap-2 sm:gap-4 text-sm text-gray-800 text-left">
                          <div className="break-words">
                            <span className="font-semibold">Pet Id:</span>
                            <span className="ml-1 break-all">{ownerAndPetData?.petDetails?._id}</span>
                          </div>
                          <div className="break-words">
                            <span className="font-semibold">Pet:</span>
                            <span className="ml-1">{ownerAndPetData?.petDetails?.petName}</span>
                          </div>
                          <div>
                            <span className="font-semibold">Age:</span>
                            <span className="ml-1">{getPetAge(ownerAndPetData?.petDetails?.dateOfBirth)}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <FaWeight className="text-gray-600 flex-shrink-0" />
                            <span>{ownerAndPetData?.petDetails?.weight} kg</span>
                          </div>
                          <div className="relative ">
                            <button
                              onClick={onClose}
                              className="text-gray-500 hover:text-gray-700 focus:outline-none"
                            >
                              <FaTimes className="" />
                            </button>
                          </div>
                        </div>

                        {/* View Patient Info Button - Mobile/Tablet Only */}
                        <div className="mt-3 lg:hidden">
                          <button
                            onClick={togglePatientInfo}
                            className="inline-flex items-center justify-center px-3 py-2 bg-secondary2 text-white rounded-md transition-colors text-sm hover:bg-opacity-90 w-full sm:w-auto"
                          >
                            <FaUserAlt className="mr-2 text-xs" />
                            <span className="whitespace-nowrap">
                              {showPatientInfo ? 'Hide Patient Info' : 'View Patient Info'}
                            </span>
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Patient Info Section - Mobile/Tablet Only */}
                    {showPatientInfo && (
                      <div className="lg:hidden mt-4 bg-white rounded-lg shadow-lg p-4">
                        <div className="flex justify-between items-center mb-4">
                          <h1 className="text-black font-semibold text-base">
                            Base Info
                          </h1>
                          <button
                            onClick={togglePatientInfo}
                            className="text-gray-500 hover:text-gray-700 focus:outline-none"
                          >
                            <FaTimes className="h-4 w-4" />
                          </button>
                        </div>

                        <div className="space-y-3 text-start text-sm">
                          <div>
                            <h2 className="text-black font-medium break-words">
                              Clinic Pet ID: {ownerAndPetData?.petDetails?._id}
                            </h2>
                          </div>
                          <div>
                            <h2 className="text-black font-medium break-words">
                              FitPez Pet ID: {ownerAndPetData?.petDetails?._id}
                            </h2>
                          </div>
                          <div>
                            <h2 className="text-black font-medium break-words">
                              FitPez User ID: {ownerAndPetData?.petOwnerDetails?._id}
                            </h2>
                          </div>
                          <div>
                            <h2 className="text-black font-medium">
                              Age: {getPetAge(ownerAndPetData?.petDetails?.dateOfBirth)}
                            </h2>
                          </div>
                          <div>
                            <h2 className="text-black font-medium">
                              Breed: {ownerAndPetData?.petDetails?.petBreed}
                            </h2>
                          </div>
                          <div>
                            <h2 className="text-black font-medium">
                              Sex: {ownerAndPetData?.petDetails?.gender}
                            </h2>
                          </div>
                          <div>
                            <h2 className="text-black font-medium">
                              Weight: {ownerAndPetData?.petDetails?.weight ? ownerAndPetData?.petDetails?.weight + "kg" : ""}
                            </h2>
                          </div>
                          <div>
                            <h2 className="text-black font-medium">
                              Height: {ownerAndPetData?.petDetails?.height ? ownerAndPetData?.petDetails?.height + "cm" : ""}
                            </h2>
                          </div>

                          <div className="mt-4">
                            <h2 className="text-black text-center font-medium mb-3">
                              Appointments History
                            </h2>
                            <div className="bg-gray-50 p-3 rounded-lg max-h-32 overflow-y-auto">
                              {appointments.length > 0 ? (
                                appointments.map((appointment, index) => (
                                  <div key={index} className="text-sm mb-2 p-2 bg-white rounded border-l-4 border-secondary2">
                                    <div className="flex justify-between gap-1">
                                      <span className="font-medium">{new Date(appointment.date).toLocaleDateString()}</span>
                                      <span className="text-gray-600 text-xs">{appointment.status}</span>
                                    </div>
                                    <div className="text-gray-600 text-xs mt-1">{appointment.reason || 'Regular checkup'}</div>
                                  </div>
                                ))
                              ) : (
                                <div className="text-gray-500 text-sm text-center py-2">No previous appointments</div>
                              )}
                            </div>
                          </div>

                          <div className="mt-4">
                            <h2 className="text-black text-center font-medium mb-3">
                              Patient Medical History
                            </h2>
                            <div className="bg-gray-50 p-3 rounded-lg space-y-2">
                              <div className="text-sm space-y-1">
                                <div className="flex justify-between">
                                  <span className="font-medium">Previous Visits:</span>
                                  <span className="font-medium">5</span>
                                </div>
                                <div className="flex justify-between">
                                  <span className="font-medium">Last Vaccination:</span>
                                  <span className="font-medium text-right">
                                    {ownerAndPetData?.petDetails?.lastVaccination || 'Not recorded'}
                                  </span>
                                </div>
                                <div className="flex justify-between">
                                  <span className="font-medium">Medical Conditions:</span>
                                  <span className="font-medium text-right">
                                    {ownerAndPetData?.petDetails?.medicalConditions || 'None'}
                                  </span>
                                </div>
                                <div className="flex justify-between">
                                  <span className="font-medium">Current Medications:</span>
                                  <span className="font-medium text-right">
                                    {ownerAndPetData?.petDetails?.currentMedications || 'None'}
                                  </span>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Main Content */}
                <div className="lg:overflow-y-auto flex-grow sm:px-6 py-4">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {/* Disease Selection Area */}
                    <div className="md:col-span-2 p-4 rounded-lg">
                      <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-4 gap-3 md:gap-0">
                        <h2 className="text-md font-bold text-start text-black">
                          Select Previous Diseases
                        </h2>

                        {/* Search Bar */}
                        <div
                          ref={searchDropdownRef}
                          className="relative w-full md:w-80">
                          <div className="relative">
                            <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                            <input
                              type="text"
                              placeholder="Search diseases or body areas..."
                              value={searchTerm}
                              onChange={handleSearchChange}
                              className="w-full pl-10 pr-10 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                            />
                            {searchTerm && (
                              <button
                                onClick={clearSearch}
                                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                              >
                                <FaTimes className="h-4 w-4" />
                              </button>
                            )}
                          </div>

                          {/* Search Results Dropdown */}
                          {showSearchResults && filteredDiseases.length > 0 && (
                            <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-300 rounded-lg shadow-lg max-h-60 overflow-y-auto z-10">
                              {filteredDiseases.map((disease) => (
                                <button
                                  key={disease.id}
                                  onClick={() => handleSearchSelect(disease)}
                                  className={`w-full px-4 py-2 text-left hover:bg-gray-50 border-b border-gray-100 last:border-b-0 flex items-center justify-between ${isDiseaseSelected(disease.area, disease.name)
                                    ? 'bg-blue-50 text-blue-700'
                                    : 'text-gray-700'
                                    }`}
                                >
                                  <div>
                                    <div className="font-medium text-sm">{disease.name}</div>
                                    <div className="text-xs text-gray-500">{disease.area}</div>
                                  </div>
                                  {isDiseaseSelected(disease.area, disease.name) && (
                                    <FaCheck className="h-4 w-4 text-blue-600" />
                                  )}
                                </button>
                              ))}
                            </div>
                          )}

                          {/* No Results Message */}
                          {showSearchResults && filteredDiseases.length === 0 && searchTerm.trim() && (
                            <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-300 rounded-lg shadow-lg p-4 z-10">
                              <div className="text-gray-500 text-sm text-center">
                                No diseases found matching "{searchTerm}"
                              </div>
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Disease Categories Grid */}
                      {/* Desktop Layout (md and up) - Original Design */}
                      <div className="hidden md:flex flex-wrap gap-4">
                        {bodyAreas.map((area) => (
                          <div key={area.title} className="w-[150px]">
                            <h3 className="font-semibold text-xs text-center mb-2 bg-gray-200 p-1 rounded">
                              {area.title}
                            </h3>
                            <div className="flex flex-col gap-1">
                              {area.diseases.map((disease) => (
                                <button
                                  key={disease}
                                  className={`p-1 text-xs border rounded text-left transition-colors ${selectedDiseases[area.title]?.includes(
                                    disease,
                                  )
                                    ? 'bg-[#0BD7EC] text-white border-[#0BD7EC]'
                                    : 'bg-white text-black border-[#0BD7EC] hover:bg-gray-50'
                                    }`}
                                  onClick={() =>
                                    toggleDiseaseSelection(area.title, disease)
                                  }
                                >
                                  {disease}
                                </button>
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Mobile Layout (below md) - Responsive Grid */}
                      <div className="block md:hidden">
                        <div className="grid grid-cols-2 gap-3">
                          {bodyAreas.map((area) => (
                            <div key={area.title} className="min-w-0">
                              <h3 className="font-semibold text-xs text-center mb-2 bg-gray-200 p-1 rounded" title={area.title}>
                                {area.title}
                              </h3>
                              <div className="flex flex-col gap-1">
                                {area.diseases.map((disease) => (
                                  <button
                                    key={disease}
                                    className={`p-1 text-xs border rounded text-left transition-colors break-words leading-tight ${selectedDiseases[area.title]?.includes(
                                      disease,
                                    )
                                      ? 'bg-[#0BD7EC] text-white border-[#0BD7EC]'
                                      : 'bg-white text-black border-[#0BD7EC] hover:bg-gray-50'
                                      }`}
                                    onClick={() =>
                                      toggleDiseaseSelection(area.title, disease)
                                    }
                                    title={disease}
                                  >
                                    {disease}
                                  </button>
                                ))}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Summary Area */}
                    <div className="p-4">
                      {showPatientInfo ? (
                        <div className="bg-white rounded-lg shadow-lg p-6 h-[100%] overflow-y-auto">
                          <div className="flex justify-between items-center mb-4">
                            <h1 className="text-black font-semibold">
                              Base Info
                            </h1>
                            <button
                              onClick={togglePatientInfo}
                              className="text-gray-500 hover:text-gray-700 focus:outline-none"
                            >
                              <FaTimes className="h-5 w-5" />
                            </button>
                          </div>

                          <div className="space-y-6 text-start">
                            <div>
                              <h2 className="text-black font-medium mb-2">
                                Clinic Pet ID: {ownerAndPetData?.petDetails?._id}
                              </h2>
                            </div>

                            <div>
                              <h2 className="text-black font-medium mb-2">
                                FitPez Pet ID: {ownerAndPetData?.petDetails?._id}
                              </h2>
                            </div>

                            <div>
                              <h2 className="text-black font-medium mb-2">
                                FitPez User ID: {ownerAndPetData?.petOwnerDetails?._id}
                              </h2>
                            </div>
                            <div>
                              <h2 className="text-black font-medium mb-2">
                                Age: {getPetAge(ownerAndPetData?.petDetails?.dateOfBirth)}
                              </h2>
                            </div>
                            <div>
                              <h2 className="text-black font-medium mb-2">
                                Breed: {ownerAndPetData?.petDetails?.petBreed}
                              </h2>
                            </div>
                            <div>
                              <h2 className="text-black font-medium mb-2">
                                sex: {ownerAndPetData?.petDetails?.gender}
                              </h2>
                            </div>
                            <div>
                              <h2 className="text-black font-medium mb-2">
                                Weight: {ownerAndPetData?.petDetails?.weight ? ownerAndPetData?.petDetails?.weight + "kg" : ""}
                              </h2>
                            </div>
                            <div>
                              <h2 className="text-black font-medium mb-2">
                                Height: {ownerAndPetData?.petDetails?.height ? ownerAndPetData?.petDetails?.height + "cm" : ""}
                              </h2>
                            </div>

                            <div className="mt-6">
                              <h2 className="text-black text-center font-medium mb-4">
                                Appointments History
                              </h2>
                              <div className="bg-gray-50 p-4 rounded-lg max-h-40 overflow-y-auto">
                                {appointments.length > 0 ? (
                                  appointments.map((appointment, index) => (
                                    <div key={index} className="text-sm mb-2 p-2 bg-white rounded border-l-4 border-secondary2">
                                      <div className="flex justify-between">
                                        <span className="font-medium">{new Date(appointment.date).toLocaleDateString()}</span>
                                        <span className="text-gray-600">{appointment.status}</span>
                                      </div>
                                      <div className="text-gray-600 text-xs mt-1">{appointment.reason || 'Regular checkup'}</div>
                                    </div>
                                  ))
                                ) : (
                                  <div className="text-gray-500 text-sm text-center py-4">No previous appointments</div>
                                )}
                              </div>
                            </div>

                            <div className="mt-6">
                              <h2 className="text-black text-center font-medium mb-4">
                                Patient Medical History
                              </h2>
                              <div className="bg-gray-50 p-4 rounded-lg space-y-3">
                                <div className="text-sm space-y-2">
                                  <div className="flex justify-between">
                                    <span className=" font-medium">Previous Visits:</span>
                                    <span className="font-medium">5</span>
                                  </div>

                                  <div className="flex justify-between">
                                    <span className=" font-medium">Last Vaccination:</span>
                                    <span className="font-medium">
                                      {ownerAndPetData?.petDetails?.lastVaccination || 'Not recorded'}
                                    </span>
                                  </div>

                                  <div className="flex justify-between">
                                    <span className=" font-medium">Medical Conditions:</span>
                                    <span className="font-medium">
                                      {ownerAndPetData?.petDetails?.medicalConditions || 'None'}
                                    </span>
                                  </div>

                                  <div className="flex justify-between">
                                    <span className=" font-medium">Current Medications:</span>
                                    <span className="font-medium">
                                      {ownerAndPetData?.petDetails?.currentMedications || 'None'}
                                    </span>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      ) : (
                        <div className="">
                          <div className="mb-2">
                            <div className='flex flex-col'>
                              <button
                                onClick={togglePatientInfo}
                                className="hidden md:inline-flex justify-center gap-4 items-center px-3 py-1 bg-secondary2 text-white rounded transition-colors"
                              >
                                <FaUserAlt className="" />
                                {showPatientInfo
                                  ? 'Hide Patient Info'
                                  : 'View Patient Info'}
                              </button>
                              <div className='flex justify-between mt-2'>
                                <h2 className="text-md font-bold text-black">
                                  Anamnesis Text
                                </h2>
                                <div className="flex space-x-2">
                                  <button
                                    onClick={handleCopyText}
                                    className="text-gray-500 hover:text-gray-700 focus:outline-none flex items-center text-sm"
                                    title="Copy to clipboard"
                                  >
                                    <FaCopy className="h-3 w-3 mr-1" />
                                    Copy
                                  </button>
                                  {/* <button
                                                        onClick={toggleEditMode}
                                                        className="text-gray-500 hover:text-gray-700 focus:outline-none flex items-center text-sm"
                                                        title="Edit"
                                                        >
                                                        <FaPen className="h-3 w-3 mr-1" />
                                                        Edit
                                                        </button> */}
                                </div>
                              </div>
                            </div>
                          </div>
                          <div className="flex-grow h-[50vh] sm:h-[55vh] lg:h-[60vh]">
                            <ReactQuill
                              value={editorContent}
                              onChange={handleEditorChange}
                              modules={{
                                toolbar: [
                                  [{ header: [2, 3, false] }],
                                  ['bold', 'italic', 'underline'],
                                  [{ list: 'ordered' }, { list: 'bullet' }],
                                  ['clean'],
                                ],
                              }}
                              formats={[
                                'header',
                                'bold',
                                'italic',
                                'underline',
                                'list',
                                'bullet',
                              ]}
                              className={`h-[calc(100%-60px)] sm:h-[calc(100%-40px)] rounded-md transition-colors ${isEditing
                                ? 'border-white'
                                : 'border-gray-300 bg-gray-100'
                                }`}
                              readOnly={!isEditing}
                            />
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Footer */}
                <div className="bg-gray-50 px-3 sm:px-6 py-4 border-t border-gray-200">
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 sm:gap-0">
                    <div className="hidden lg:flex items-center justify-center sm:justify-start bg-gray-100 p-2 sm:p-3 rounded-lg text-xs sm:text-sm text-gray-700 shadow-sm w-full sm:w-auto">
                      {/* Previous Step */}
                      {/* <div className="flex items-center gap-2">
        <div className='flex gap-2 cursor-pointer' onClick={() => setStep(2)}>
          <ArrowBack fontSize="small" className="text-gray-500" />
          <span className="text-gray-500">Previous</span>
        </div>
        <span className="font-medium text-gray-800">Anamnesis Process (Prophylaxis)</span>
      </div> */}
                      {/* &nbsp; | &nbsp; */}
                      {/* Next Step */}
                      {/* <div className="flex items-center gap-2">
        <span className="font-medium text-gray-800">Anamnesis Process (Symptoms)</span>
        <div className='flex gap-2 cursor-pointer' onClick={handleSkip}>
          <span className="text-gray-500">Next</span>
          <ArrowForward fontSize="small" className="text-gray-500" />
        </div>
      </div> */}
                    </div>
                    {
                      user?.role === "vet" ?
                        <div className='flex flex-col sm:flex-row gap-2 sm:gap-4 w-full sm:w-auto'>
                          {/* <button
        type="button"
        className="inline-flex justify-center rounded-md border border-transparent bg-gray-500 px-4 py-2 text-sm font-medium text-white hover:bg-gray-700"
        onClick={() => setStep(2)}
      >
        Back
      </button> */}
                          <button
                            type="button"
                            className="inline-flex justify-center rounded border border-transparent bg-secondary px-4 py-2 text-sm font-medium text-white hover:bg-secondary/80 w-full sm:w-auto order-1 sm:order-2"
                            onClick={handleSubmit}
                          >
                            Save and Next
                          </button>
                          <button
                            type="button"
                            className="inline-flex items-center justify-center rounded-md border border-gray-300 bg-transparent px-4 py-2 text-sm font-medium text-gray-600 hover:bg-gray-100 hover:text-gray-800 transition duration-150 w-full sm:w-auto order-2 sm:order-1"
                            onClick={handleSkip}
                          >
                            Skip
                          </button>
                        </div>
                        :
                        <button
                          type="button"
                          className="inline-flex items-center justify-center rounded-md border border-gray-300 bg-transparent px-4 py-2 text-sm font-medium text-gray-600 hover:bg-gray-100 hover:text-gray-800 transition duration-150 w-full sm:w-auto"
                          onClick={handleSkip}
                        >
                          Next
                        </button>
                    }
                  </div>
                </div>
              </Dialog.Panel>
            </Transition.Child>
          </div>
        </div>
      </Dialog>
    </Transition>
  );
};

export default PrevDisease;