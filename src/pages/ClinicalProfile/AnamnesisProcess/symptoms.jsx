import React, { useState, Fragment, useEffect, useRef } from 'react';
import { Dialog, Transition } from '@headlessui/react';
import {
  FaTimes,
  FaCopy,
  FaPen,
  FaCalendarAlt,
  FaUserAlt,
  FaSearch,
  FaWeight,
  FaCheck,
} from 'react-icons/fa';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import symptomsData from './symptoms.json';
import { apiPOST, apiGET } from '../../../utils/apiHelper';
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


const Symptoms = ({
  open,
  onClose,
  setStep,
  treatmentResponse,
  petId,
  ownerId,
  appointmentId,
  vetId,
  age,
  breed,
  sex,
  weight,
  hospitalId,
  currentStep = 3,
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

  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setExpandedArea(null);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const bodyAreas = [...new Set(symptomsData.map((item) => item.body_area))]
    .filter((area) => area && area !== 'Reminder, any')
    .map((area, index) => ({
      id: index + 1,
      title: area,
      symptoms: [
        ...new Set(
          symptomsData
            .filter((item) => item.body_area === area)
            .map((item) => item.symptom)
            .filter((symptom) => symptom && symptom !== 'any'),
        ),
      ],
    }));

  const [selectedAreas, setSelectedAreas] = useState([]);
  const [selectedSymptoms, setSelectedSymptoms] = useState({});
  const [symptomFrequencies, setSymptomFrequencies] = useState({}); // New state for per-symptom frequencies
  const [expandedArea, setExpandedArea] = useState(null);
  const [areaSearchTerms, setAreaSearchTerms] = useState({}); // Search terms for each area
  const [frequency, setFrequency] = useState({
    value: '',
    unit: 'day',
  });
  const [symptomDateTime, setSymptomDateTime] = useState(null);
  const [editorContent, setEditorContent] = useState('');
  const [isEditing, setIsEditing] = useState(true);
  const [showPatientInfo, setShowPatientInfo] = useState(false);

  // Handle search within specific area
  const handleAreaSearchChange = (areaTitle, searchTerm) => {
    setAreaSearchTerms(prev => ({
      ...prev,
      [areaTitle]: searchTerm
    }));
  };

  // Filter symptoms for a specific area based on search term
  const getFilteredSymptomsForArea = (area) => {
    const searchTerm = areaSearchTerms[area.title] || '';
    if (!searchTerm) return area.symptoms;

    return area.symptoms.filter(symptom =>
      symptom.toLowerCase().includes(searchTerm.toLowerCase())
    );
  };

  const toggleAreaSelection = (area) => {
    setExpandedArea(expandedArea === area.id ? null : area.id);
    if (!selectedAreas.some((a) => a.id === area.id)) {
      setSelectedAreas((prev) => [...prev, area]);
    }
  };

  const toggleSymptomSelection = (areaTitle, symptom) => {
    setSelectedSymptoms((prev) => {
      const areaSymptoms = prev[areaTitle] || [];
      const isRemoving = areaSymptoms.includes(symptom);

      if (isRemoving) {
        // Remove symptom frequency when symptom is deselected
        setSymptomFrequencies(prevFreq => {
          const newFreq = { ...prevFreq };
          delete newFreq[`${areaTitle}-${symptom}`];
          return newFreq;
        });
      } else {
        // Initialize frequency for new symptom
        setSymptomFrequencies(prevFreq => ({
          ...prevFreq,
          [`${areaTitle}-${symptom}`]: { value: '', unit: 'day' }
        }));
      }

      return {
        ...prev,
        [areaTitle]: isRemoving
          ? areaSymptoms.filter((s) => s !== symptom)
          : [...areaSymptoms, symptom],
      };
    });
  };

  // New function to update symptom frequency
  const updateSymptomFrequency = (areaTitle, symptom, field, value) => {
    const key = `${areaTitle}-${symptom}`;
    setSymptomFrequencies(prev => ({
      ...prev,
      [key]: {
        ...prev[key],
        [field]: value
      }
    }));
  };

  const handleFrequencyChange = (e) => {
    setFrequency({
      ...frequency,
      value: e.target.value,
    });
  };

  const handleUnitChange = (unit) => {
    setFrequency({
      ...frequency,
      unit,
    });
  };

  const handleDateTimeChange = (date) => {
    setSymptomDateTime(date);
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

  const updateEditorContent = () => {
    let htmlContent = '';

    // Add symptoms by area with individual frequencies
    Object.keys(selectedSymptoms).forEach((area) => {
      if (selectedSymptoms[area].length > 0) {
        htmlContent += `<strong>${area}:</strong><ul>`;
        selectedSymptoms[area].forEach((symptom) => {
          const frequencyKey = `${area}-${symptom}`;
          const freq = symptomFrequencies[frequencyKey];
          let frequencyText = '';

          if (freq && freq.value) {
            frequencyText = ` - ${freq.value} time${freq.value !== '1' ? 's' : ''} per ${freq.unit}`;
          }

          htmlContent += `<li>${symptom}${frequencyText}</li>`;
        });
        htmlContent += '</ul>';
      }
    });

    // Add general frequency if specified (keeping original functionality)
    if (frequency.value) {
      htmlContent += `<p><strong>General Frequency:</strong> ${frequency.value} time${frequency.value !== '1' ? 's' : ''} per ${frequency.unit}</p>`;
    }

    // Add date and time if specified
    if (symptomDateTime) {
      const dateString = symptomDateTime.toLocaleDateString();
      const timeString = symptomDateTime.toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
      });
      htmlContent += `<p><strong>First Noticed:</strong> ${dateString} at ${timeString}</p>`;
    }

    setEditorContent(htmlContent);
  };

  const handleSubmit = async () => {
    // Prepare symptoms with individual frequencies
    const symptomsWithFrequencies = Object.keys(selectedSymptoms).map((area) => ({
      areaName: area,
      symptoms: selectedSymptoms[area].map(symptom => ({
        name: symptom,
        frequency: symptomFrequencies[`${area}-${symptom}`] || { value: '', unit: 'day' }
      }))
    }));


    const payload = {
      symptoms: {
        areas: symptomsWithFrequencies,
        generalFrequency: {
          value: frequency.value,
          unit: frequency.unit,
        },
        firstNoticed: symptomDateTime?.toISOString(),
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
        toast.success('Symptoms information saved successfully');
        setStep(5);
      } else {
        toast.error('Failed to save symptoms information');
      }
    } catch (error) {
      console.error('Error:', error);
      toast.error('Failed to save symptoms information');
    }
  };

  const handleSkip = () => {
    setStep(5);
  }

  useEffect(() => {
    updateEditorContent();
  }, [selectedSymptoms, symptomFrequencies, frequency, symptomDateTime]);

  const togglePatientInfo = () => {
    setShowPatientInfo((prev) => !prev);
  };

  const [treatmentData, setTreatmentData] = useState(null);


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
          setownerAndPetData(response.data.data);

          setTreatmentData(response.data.data);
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
                {/* Header with View Patient Info Button */}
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
                <div className="lg:overflow-y-auto flex-grow py-4">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {/* Left Column (2/3 width) */}
                    <div className="md:col-span-2 p-2 sm:p-4 rounded-lg">
                      {/* Body Areas */}
                      <div className="mb-4 sm:mb-6">
                        <h3 className="font-semibold text-start text-sm sm:text-md mb-2">
                          Body Areas
                        </h3>
                        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2 sm:gap-4">
                          {bodyAreas.map((area) => (
                            <div key={area.id} className="relative">
                              <button
                                className={`p-2 border-2 rounded-md font-medium text-xs sm:text-sm w-full h-16 sm:h-20 ${selectedSymptoms[area.title]?.length > 0
                                  ? 'bg-[#0BD7EC] text-white'
                                  : 'bg-white text-black border-[#0BD7EC]'
                                  }`}
                                onClick={() => toggleAreaSelection(area)}
                              >
                                <span className="block leading-tight">{area.title}</span>
                                {selectedSymptoms[area.title]?.length > 0 && (
                                  <span className="block text-xs mt-1">
                                    ({selectedSymptoms[area.title].length})
                                  </span>
                                )}
                              </button>

                              {expandedArea === area.id && (
                                <div
                                  ref={dropdownRef}
                                  className="absolute z-10 mt-1 w-full sm:w-80 bg-white border border-gray-200 rounded-md shadow-lg left-0 sm:left-auto">
                                  <div className="p-2 sm:p-3">
                                    {/* Search Bar */}
                                    <div className="relative mb-2">
                                      <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                                        <FaSearch className="text-gray-400 h-3 w-3 sm:h-4 sm:w-4" />
                                      </div>
                                      <input
                                        type="text"
                                        placeholder={`Search ${area.title.toLowerCase()} symptoms...`}
                                        value={areaSearchTerms[area.title] || ''}
                                        onChange={(e) => handleAreaSearchChange(area.title, e.target.value)}
                                        className="w-full pl-8 sm:pl-10 pr-3 py-2 border border-gray-300 rounded-md text-xs sm:text-sm focus:border-blue-500 focus:ring-blue-500"
                                        onClick={(e) => e.stopPropagation()}
                                      />
                                    </div>

                                    {/* Symptoms list */}
                                    <div className="max-h-48 sm:max-h-60 overflow-auto">
                                      {getFilteredSymptomsForArea(area).length > 0 ? (
                                        getFilteredSymptomsForArea(area).map((symptom) => (
                                          <div
                                            key={symptom}
                                            className={`flex items-center p-2 hover:bg-gray-100 cursor-pointer ${selectedSymptoms[area.title]?.includes(symptom)
                                              ? 'bg-blue-50'
                                              : ''
                                              }`}
                                            onClick={(e) => {
                                              e.stopPropagation();
                                              toggleSymptomSelection(area.title, symptom);
                                            }}
                                          >
                                            <input
                                              type="checkbox"
                                              checked={
                                                selectedSymptoms[area.title]?.includes(symptom) || false
                                              }
                                              readOnly
                                              className="mr-2 h-3 w-3 sm:h-4 sm:w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                                            />
                                            <span className="text-xs sm:text-sm text-start leading-tight">{symptom}</span>
                                          </div>
                                        ))
                                      ) : (
                                        <div className="p-2 text-xs sm:text-sm text-gray-500 text-center">
                                          No symptoms found matching "{areaSearchTerms[area.title]}"
                                        </div>
                                      )}
                                    </div>
                                  </div>
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Selected Symptoms with Individual Frequencies */}
                      {Object.keys(selectedSymptoms).some(area => selectedSymptoms[area].length > 0) && (
                        <div className="mb-4 sm:mb-6">
                          <h3 className="font-semibold text-start text-sm sm:text-md mb-2">
                            Selected Symptoms & Frequencies
                          </h3>
                          <div className="space-y-3 sm:space-y-4">
                            {Object.keys(selectedSymptoms).map((area) => (
                              selectedSymptoms[area].length > 0 && (
                                <div key={area} className="border border-gray-200 rounded-lg p-3 sm:p-4">
                                  <h4 className="font-medium text-gray-900 mb-2 sm:mb-3 text-sm sm:text-base">{area}</h4>
                                  <div className="space-y-2 sm:space-y-3">
                                    {selectedSymptoms[area].map((symptom) => {
                                      const frequencyKey = `${area}-${symptom}`;
                                      const freq = symptomFrequencies[frequencyKey] || { value: '', unit: 'day' };

                                      return (
                                        <div key={symptom} className="bg-gray-50 p-2 sm:p-3 rounded">
                                          <div className="space-y-3">
                                            <div className='flex flex-col gap-2 sm:gap-3 items-start'>
                                              {/* Frequency Section */}
                                              <div className='flex flex-col sm:flex-row items-start sm:items-center gap-2 sm:gap-4 w-full'>
                                                <span className="text-xs sm:text-sm font-medium text-gray-700 flex-shrink-0">{symptom} :</span>
                                                <div className="flex items-center gap-2 flex-wrap">
                                                  <input
                                                    type="number"
                                                    min="0"
                                                    value={freq.value}
                                                    onChange={(e) => updateSymptomFrequency(area, symptom, 'value', e.target.value)}
                                                    className="w-16 sm:w-20 p-1 sm:p-2 border border-gray-300 rounded text-xs sm:text-sm focus:border-blue-500 focus:ring-blue-500"
                                                    placeholder="0"
                                                  />
                                                  <select
                                                    value={freq.unit}
                                                    onChange={(e) => updateSymptomFrequency(area, symptom, 'unit', e.target.value)}
                                                    className="p-1 sm:p-2 border border-gray-300 rounded text-xs sm:text-sm focus:border-blue-500 focus:ring-blue-500 min-w-0"
                                                  >
                                                    <option disabled value="">Select Repition</option>
                                                    <option value="day">per day</option>
                                                    <option value="week">per week</option>
                                                    <option value="month">per month</option>
                                                  </select>
                                                </div>
                                              </div>

                                              {/* Date Section */}
                                              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2 sm:gap-4 w-full">
                                                <h3 className="text-xs sm:text-sm font-medium text-gray-700 flex-shrink-0">
                                                  First Noticed :
                                                </h3>
                                                <div className="relative w-full sm:w-auto">
                                                  {/* Mobile: Use native date input */}
                                                  <div className="block sm:hidden relative w-full">
                                                    <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none z-10">
                                                      <FaCalendarAlt className="text-gray-400 h-4 w-4" />
                                                    </div>
                                                    <input
                                                      type="date"
                                                      value={symptomDateTime ? symptomDateTime.toISOString().split('T')[0] : ''}
                                                      onChange={(e) => {
                                                        if (e.target.value) {
                                                          handleDateTimeChange(new Date(e.target.value));
                                                        }
                                                      }}
                                                      className="p-2 pl-10 w-full border text-sm border-gray-300 rounded-md focus:border-secondary2 focus:ring-secondary2"
                                                    />
                                                  </div>

                                                  {/* Desktop: Use DatePicker */}
                                                  <div className="hidden sm:block relative">
                                                    <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none z-10">
                                                      <FaCalendarAlt className="text-gray-400 h-4 w-4" />
                                                    </div>
                                                    <DatePicker
                                                      selected={symptomDateTime}
                                                      onChange={handleDateTimeChange}
                                                      dateFormat="MMMM d, yyyy"
                                                      className="p-2 pl-8 w-40 border text-sm border-gray-300 rounded-md focus:border-secondary2 focus:ring-secondary2"
                                                      placeholderText="Select date"
                                                      popperClassName="z-50"
                                                    />
                                                  </div>
                                                </div>
                                              </div>
                                            </div>

                                            {/* Remove Button */}
                                            <div className="flex justify-end">
                                              <button
                                                onClick={() => toggleSymptomSelection(area, symptom)}
                                                className="text-red-500 hover:text-red-700 text-xs px-2 py-1 rounded border border-red-200 hover:border-red-300"
                                              >
                                                Remove
                                              </button>
                                            </div>
                                          </div>
                                        </div>
                                      );
                                    })}
                                  </div>
                                </div>
                              )
                            ))}
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="p-4">
                      {showPatientInfo ? (
                        <div className="bg-white rounded-lg shadow-lg p-6 h-[100%] overflow-y-auto">
                          <div className="flex justify-between items-center mb-4">
                            <h1 className="text-black  font-semibold">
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
                                Age:  {getPetAge(ownerAndPetData?.petDetails?.dateOfBirth)}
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

export default Symptoms;