import React, { useState, Fragment, useEffect } from 'react';
import { FaCopy, FaPen, FaTimes, FaUserAlt, FaSearch, FaCalendarAlt, FaWeight, FaCheck } from 'react-icons/fa';
import { toast } from 'react-toastify';
import { apiGET, apiPOST } from '../../../utils/apiHelper';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';
import { Transition, Dialog } from '@headlessui/react';
import { subtypeOptions } from '../../../common/subtypes';
import backArrow from "../../../images/icon/backarrow.svg"
import { ArrowBack, ArrowForward } from '@mui/icons-material';
import { TbRulerMeasure } from 'react-icons/tb';
import { useSelector } from 'react-redux';

const Stepper = ({ currentStep, totalSteps, steps, onStepClick }) => {
  return (
    <div className="w-full px-2 sm:px-4 md:px-6 py-2 sm:py-3 md:py-4 bg-white border-b border-gray-200">
      <div className="flex items-center justify-between relative px-1 sm:px-0">
        <div 
          className="absolute top-[12px] xs:top-[14px] sm:top-[16px] md:top-[20px] h-0.5 bg-gray-300 z-0" 
          style={{
            left: `${100 / (2 * totalSteps)}%`,
            right: `${100 / (2 * totalSteps)}%`
          }}
        />
        
        <div
          className="absolute top-[12px] xs:top-[14px] sm:top-[16px] md:top-[20px] h-0.5 bg-secondary2 z-0 transition-all duration-300"
          style={{
            left: `${100 / (2 * totalSteps)}%`,
            width: currentStep > 1 ? `${((100 - (100 / totalSteps)) * ((currentStep - 1) / (totalSteps - 1)))}%` : '0%'
          }}
        ></div>

        {steps.map((step, index) => {
          const stepNumber = index + 1;
          const isCompleted = stepNumber < currentStep;
          const isActive = stepNumber === currentStep;

          return (
            <div
              key={stepNumber}
              className="flex flex-col items-center relative z-10 cursor-pointer flex-1 max-w-[60px] xs:max-w-[70px] sm:max-w-[80px] md:max-w-none hover:opacity-80 transition-opacity"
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
                  <FaCheck className="w-2 h-2 xs:w-2.5 xs:h-2.5 sm:w-3 sm:h-3 md:w-4 md:h-4" />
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


const treatmentOptions = ['vaccination', 'nail clipping', 'Ektoparasite Treatment', 'Fecal Test', 'Blood Pressure Checkup', 'Dental Examination', 'Nail Clipping', 'Emptying Anal Glands', 'Urine Test', 'Ultrasound Checkup', 'X-Ray Checkup', 'Cardial Checkup', 'Orthopedical Checkup'];
const frequencyUnits = ['day', 'week', 'month', 'year'];
const frequencyNumbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 15, 18, 24];

const SubtypeSelector = ({ selectedSubtypes, onChange }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [isOpen, setIsOpen] = useState(false);

  const filteredOptions = subtypeOptions.filter(option =>
    option.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const toggleSubtype = (subtype) => {
    const updated = selectedSubtypes.includes(subtype)
      ? selectedSubtypes.filter(s => s !== subtype)
      : [...selectedSubtypes, subtype];
    onChange(updated);
  };

  return (
    <div className="relative">
      <div
        className="w-full p-2 text-sm border rounded focus:ring-2 focus:ring-blue-200 focus:outline-none cursor-pointer bg-white min-h-[38px] flex items-center"
        onClick={() => setIsOpen(!isOpen)}
      >
        {selectedSubtypes.length === 0 ? (
          <span className="text-gray-400">Select Subtypes</span>
        ) : (
          <div className="flex flex-wrap gap-1">
            {selectedSubtypes.map(subtype => (
              <span key={subtype} className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs">
                {subtype}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleSubtype(subtype);
                  }}
                  className="ml-1 text-blue-600 hover:text-blue-800"
                >
                  ×
                </button>
              </span>
            ))}
          </div>
        )}
      </div>

      {isOpen && (
        <div className="absolute z-10 w-full mt-1 bg-white border rounded shadow-lg max-h-48 overflow-y-auto">
          <div className="p-2 border-b">
            <div className="relative">
              <FaSearch className="absolute left-2 top-2.5 text-gray-400 text-xs" />
              <input
                type="text"
                placeholder="Search subtypes..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-6 pr-2 py-1 text-sm border rounded focus:outline-none focus:ring-1 focus:ring-blue-200"
              />
            </div>
          </div>
          <div className="max-h-32 overflow-y-auto text-left ml-2">
            {filteredOptions.map(option => (
              <div
                key={option}
                className={`p-2 hover:bg-gray-100 cursor-pointer text-sm ${selectedSubtypes.includes(option) ? 'bg-blue-50 text-blue-700' : ''
                  }`}
                onClick={() => toggleSubtype(option)}
              >
                <input
                  type="checkbox"
                  checked={selectedSubtypes.includes(option)}
                  onChange={() => { }}
                  className="mr-2"
                />
                {option}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

const DatePicker = ({ value, onChange, label }) => {
  const [showQuickSelect, setShowQuickSelect] = useState(false);

  const getQuickDate = (years) => {
    const date = new Date();
    date.setFullYear(date.getFullYear() + years);
    return date.toISOString().split('T')[0];
  };

  const quickOptions = [
    { label: '1 Year from Today', value: getQuickDate(1) },
    { label: '2 Years from Today', value: getQuickDate(2) },
    { label: '3 Years from Today', value: getQuickDate(3) },
  ];

  return (
    <div className="relative">
      <label className="block text-xs font-medium text-gray-500 mb-1">
        {label}
      </label>
      <div className="flex gap-1">
        <input
          type="date"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="flex-1 p-2 text-sm border rounded focus:ring-2 focus:ring-blue-200 focus:outline-none"
        />
        <button
          type="button"
          onClick={() => setShowQuickSelect(!showQuickSelect)}
          className="px-2 py-2 text-gray-500 hover:text-gray-700 border rounded"
          title="Quick select dates"
        >
          <FaCalendarAlt className="text-xs" />
        </button>
      </div>

      {showQuickSelect && (
        <div className="absolute z-10 right-0 mt-1 bg-white border rounded shadow-lg p-2 min-w-[180px]">
          <div className="text-xs font-medium text-gray-600 mb-2">Quick Select:</div>
          {quickOptions.map((option, index) => (
            <button
              key={index}
              onClick={() => {
                onChange(option.value);
                setShowQuickSelect(false);
              }}
              className="block w-full text-left px-2 py-1 text-xs hover:bg-gray-100 rounded"
            >
              {option.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

const FrequencySelector = ({ frequencyNum, frequencyUnit, intervalType, onFrequencyChange, onUnitChange, onIntervalChange }) => {
  return (
    <div>
      <label className="block text-xs font-medium text-gray-500 mb-1">
        Frequency
      </label>
      <div className="space-y-2">
        <div className="flex gap-2">
          <select
            value={intervalType}
            onChange={(e) => onIntervalChange(e.target.value)}
            className="flex-1 p-2 text-sm border rounded focus:ring-2 focus:ring-blue-200 focus:outline-none"
          >
            <option value="every">Every</option>
            <option value="nth">Every Nth</option>
          </select>
        </div>

        <div className="flex gap-2">
          {intervalType === 'nth' && (
            <select
              value={frequencyNum}
              onChange={(e) => onFrequencyChange(e.target.value)}
              className="w-1/3 p-2 text-sm border rounded focus:ring-2 focus:ring-blue-200 focus:outline-none"
            >
              {frequencyNumbers.map((n) => (
                <option key={n} value={n}>
                  {n}
                </option>
              ))}
            </select>
          )}

          <select
            value={frequencyUnit}
            onChange={(e) => onUnitChange(e.target.value)}
            className={`${intervalType === 'nth' ? 'w-2/3' : 'w-full'} p-2 text-sm border rounded focus:ring-2 focus:ring-blue-200 focus:outline-none`}
          >
            {frequencyUnits.map((unit) => (
              <option key={unit} value={unit}>
                {unit}{intervalType === 'every' || frequencyNum === 1 ? '' : 's'}
              </option>
            ))}
          </select>
        </div>

        <div className="text-xs text-gray-500">
          {intervalType === 'every'
            ? `Every ${frequencyUnit}`
            : `Every ${frequencyNum}${getOrdinalSuffix(frequencyNum)} ${frequencyUnit}`
          }
        </div>
      </div>
    </div>
  );
};

const getOrdinalSuffix = (num) => {
  const j = num % 10;
  const k = num % 100;
  if (j === 1 && k !== 11) return 'st';
  if (j === 2 && k !== 12) return 'nd';
  if (j === 3 && k !== 13) return 'rd';
  return 'th';
};

const RegularAppointments = ({
  open,
  onClose,
  setStep,
  appointmentId,
  hospitalId,
  petId,
  ownerId,
  age,
  breed,
  sex,
  weight,
  treatmentResponse,
  currentStep = 2,
  totalSteps = 4,
}) => {

  const steps = [
    'Medication Plan',
    'Regular Treatment Reminder',
    'Surgery',
    'HealthRecommendations',
  ];

  const handleStepClick = (stepNumber) => {
    const stepMap = {
      1: 'medicationPlan', 
      2: 'regularAppointment',    
      3: 'surgery', 
      4: 'healthRecommendations',        
    };
    
    if (stepMap[stepNumber]) {
      setStep(stepMap[stepNumber]);
    }
  };

  const { user } = useSelector((state) => state.auth);

  const [reminders, setReminders] = useState([
    {
      treatment: '',
      subtypes: [],
      frequencyNum: 1,
      frequencyUnit: 'month',
      intervalType: 'every',
      startDate: '',
      endDate: '',
    },
  ]);
  const [editorContent, setEditorContent] = useState('');
  const [isEditing, setIsEditing] = useState(true);
  const [showPatientInfo, setShowPatientInfo] = useState(false);

  useEffect(() => {
    setEditorContent(generateDisplayText());
  }, [reminders]);

  const handleChange = (index, field, value) => {
    const updated = [...reminders];
    updated[index][field] = value;
    setReminders(updated);
  };

  const addReminder = () => {
    setReminders([
      ...reminders,
      {
        treatment: '',
        subtypes: [],
        frequencyNum: 1,
        frequencyUnit: 'month',
        intervalType: 'every',
        startDate: '',
        endDate: '',
      },
    ]);
  };

  const removeReminder = (index) => {
    if (reminders.length > 1) {
      const updated = reminders.filter((_, i) => i !== index);
      setReminders(updated);
    }
  };

  const generateReminderData = () => {
    return reminders.map((reminder) => ({
      treatment: reminder.treatment,
      subtypes: reminder.subtypes,
      frequency: {
        number: reminder.intervalType === 'every' ? 1 : parseInt(reminder.frequencyNum) || 1,
        unit: reminder.frequencyUnit,
        intervalType: reminder.intervalType,
      },
      startDate: reminder.startDate || '',
      endDate: reminder.endDate || '',
      isContinuous: !reminder.endDate,
    }));
  };

  const generateDisplayText = () => {
    if (reminders.length === 0 || !reminders.some(r => r.treatment)) {
      return '<p><strong>Regular Treatment Reminders</strong></p><p>No treatments selected yet.</p>';
    }

    const reminderTexts = reminders.map((reminder, index) => {
      if (!reminder.treatment) return '';

      let html = `<div><strong>Treatment ${index + 1}:</strong> ${reminder.treatment}`;

      if (reminder.subtypes.length > 0) {
        html += `<br/><strong>Subtypes:</strong> ${reminder.subtypes.join(', ')}`;
      }

      const frequency = reminder.intervalType === 'every'
        ? `every ${reminder.frequencyUnit}`
        : `every ${reminder.frequencyNum}${getOrdinalSuffix(reminder.frequencyNum)} ${reminder.frequencyUnit}`;

      html += `<br/><strong>Frequency:</strong> ${frequency}`;

      if (reminder.startDate) {
        html += `<br/><strong>Start Date:</strong> ${formatDate(reminder.startDate)}`;
      }

      if (reminder.endDate) {
        html += `<br/><strong>End Date:</strong> ${formatDate(reminder.endDate)}`;
      } else {
        html += `<br/><strong>Duration:</strong> Continuous`;
      }

      html += '</div>';
      return html;
    }).filter(text => text);

    return `<div><strong>Regular Treatment Reminders:</strong></div><br/>${reminderTexts.join('<br/><br/>')}`;
  };

  const formatDate = (date) => {
    return date.split('-').reverse().join('.');
  };

  const handleCopyText = () => {
    const plainText = editorContent.replace(/<[^>]*>/g, '');
    navigator.clipboard.writeText(plainText);
    toast.success('Copied to clipboard!');
  };

  const toggleEditMode = () => {
    setIsEditing((prev) => !prev);
  };

  const handleSubmit = async () => {
    const validReminders = reminders.filter(r => r.treatment && r.treatment.trim() !== '');

    if (validReminders.length === 0) {
      toast.error('Please select at least one treatment');
      return;
    }
    console.log(treatmentResponse?.isDataEmpty, "treatmentResponse?.isDataEmpty")
    const payload = {
      regularAppointments: {  // lowercase 'r'
        reminders: validReminders.map((reminder) => ({
          treatmentType: reminder.treatment,
          subtypes: reminder.subtypes,
          frequency: {
            value: reminder.intervalType === 'every' ? 1 : parseInt(reminder.frequencyNum) || 1,
            unit: reminder.frequencyUnit,
            intervalType: reminder.intervalType,
          },
          startDate: reminder.startDate || null,
          endDate: reminder.endDate || null,
          isContinuous: !reminder.endDate,
        })),
        note: editorContent,
        isShare: true, // Add this if backend expects it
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

      const response = await apiPOST(apiEndpoint, payload);

      if (response.status === 200 || response.status === 201) {
        toast.success('Regular treatment reminders saved successfully');
        setStep('surgery');
      } else {
        toast.error('Failed to save regular treatment reminders');
      }
    } catch (error) {
      console.error('Error:', error);
      toast.error('Failed to save regular treatment reminders');
    }
  };

  const handleSkip = () => {
    setStep('surgery');
  };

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

        <div className="fixed inset-0">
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
                {/* Header */}
                <div className="bg-gray-50 px-3 sm:px-6 py-4 border-b border-gray-200">
                  {/* Desktop Layout */}
                  <div className="hidden lg:flex items-center justify-between">
                    <span onClick={() => setStep("treatmentPopup")}>
                      <img src={backArrow} alt="backArrow" className='w-5 cursor-pointer' />
                    </span>

                    <h3 className="text-xl font-bold leading-6 text-gray-900">
                      Treatment Process
                    </h3>
                    <div className="flex gap-4 items-center">
                      {/* Owner Info */}
                      <div className="">
                        <div className="text-sm text-left text-gray-800">
                          <div>
                            <span className="font-semibold">Owner:</span>{' '}
                            {ownerAndPetData?.petOwnerDetails?.surName} {ownerAndPetData?.petOwnerDetails?.firstName}
                          </div>
                        </div>
                      </div>

                      {/* Pet Info */}
                      <div className="">
                        <div className="flex justify-between items-center gap-4 text-sm text-gray-800 text-left">
                          <div>
                            <span className="font-semibold">Pet Id:</span> {ownerAndPetData?.petDetails?._id}
                          </div>
                          <div>
                            <span className="font-semibold">Pet:</span> {ownerAndPetData?.petDetails?.petName}
                          </div>
                          <div>
                            <span className="font-semibold">Age:</span> {getPetAge(ownerAndPetData?.petDetails?.dateOfBirth)}
                          </div>
                          <div className="flex items-center gap-2">
                            <FaWeight className="text-gray-600" />
                            <span>{ownerAndPetData?.petDetails?.weight} kg</span>
                          </div>
                          {/* <div className="flex items-center gap-2">
                                                            <TbRulerMeasure className="text-gray-600" />
                                                            <span>{ownerAndPetData?.petDetails?.height} cm</span>
                                                            </div> */}
                        </div>
                      </div>
                    </div>
                    <button onClick={onClose} className="text-gray-500 hover:text-gray-700 focus:outline-none">
                      <FaTimes className="h-5 w-5" />
                    </button>
                  </div>

                  {/* Mobile/Tablet Layout */}
                  <div className="block lg:hidden">
                    {/* Header Row */}
                    <div className="flex items-center justify-between mb-3">
                      <span onClick={() => setStep("treatmentPopup")}>
                        <img src={backArrow} alt="backArrow" className='w-5 cursor-pointer' />
                      </span>
                      <h3 className="text-lg sm:text-xl font-bold leading-6 text-gray-900">
                        Treatment Process
                      </h3>
                      <button onClick={onClose} className="text-gray-500 hover:text-gray-700 focus:outline-none">
                        <FaTimes className="h-5 w-5" />
                      </button>
                    </div>

                    {/* Info Sections */}
                    <div className="space-y-3">
                      {/* Owner Info */}
                      <div className="bg-white p-3 rounded border">
                        <div className="text-sm text-gray-800">
                          <span className="font-semibold">Owner:</span>{' '}
                          {ownerAndPetData?.petOwnerDetails?.surName} {ownerAndPetData?.petOwnerDetails?.firstName}
                        </div>
                      </div>

                      {/* Pet Info */}
                      <div className="bg-white p-3 rounded border">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-start text-sm text-gray-800">
                          <div>
                            <span className="font-semibold">Pet Id:</span>
                            <span className="break-all ml-1">{ownerAndPetData?.petDetails?._id}</span>
                          </div>
                          <div>
                            <span className="font-semibold">Pet:</span> {ownerAndPetData?.petDetails?.petName}
                          </div>
                          <div>
                            <span className="font-semibold">Age:</span> {getPetAge(ownerAndPetData?.petDetails?.dateOfBirth)}
                          </div>
                          <div className="flex items-center gap-2">
                            <FaWeight className="text-gray-600" />
                            <span>{ownerAndPetData?.petDetails?.weight} kg</span>
                          </div>
                          {/* <div className="flex items-center gap-2">
                                                          <TbRulerMeasure className="text-gray-600" />
                                                          <span>{ownerAndPetData?.petDetails?.height} cm</span>
                                                          </div> */}
                        </div>
                      </div>
                      <div className="flex justify-center">
                        <button
                          onClick={togglePatientInfo}
                          className="inline-flex items-center px-4 py-2 bg-secondary2 text-white rounded text-sm"
                        >
                          <FaUserAlt className="mr-2" />
                          {showPatientInfo ? "Hide Patient Info" : "View Patient Info"}
                        </button>
                      </div>
                    </div>
                  </div>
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

                {/* Main Content */}
                <div className="px-6 py-4 flex-grow lg:overflow-y-auto">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-4 mt-6 overflow-y-auto pr-2">
                      {reminders.map((reminder, index) => (
                        <div
                          key={index}
                          className="bg-gray-50 p-4 rounded-lg border border-gray-200 relative"
                        >
                          {reminders.length > 1 && (
                            <button
                              onClick={() => removeReminder(index)}
                              className="absolute top-2 right-2 text-red-500 hover:text-red-700"
                              title="Remove reminder"
                            >
                              <FaTimes className="h-4 w-4" />
                            </button>
                          )}

                          <div className="grid grid-cols-1 gap-3 mb-3">
                            <div>
                              <label className="block text-xs font-medium text-gray-500 mb-1">
                                Treatment
                              </label>
                              <select
                                value={reminder.treatment}
                                onChange={(e) =>
                                  handleChange(
                                    index,
                                    'treatment',
                                    e.target.value,
                                  )
                                }
                                className="w-full p-2 text-sm border rounded focus:ring-2 focus:ring-blue-200 focus:outline-none"
                              >
                                <option value="">Select Treatment</option>
                                {treatmentOptions.map((opt) => (
                                  <option key={opt} value={opt}>
                                    {opt}
                                  </option>
                                ))}
                              </select>
                            </div>

                            <div>
                              <label className="block text-xs font-medium text-gray-500 mb-1">
                                Subtypes
                              </label>
                              <SubtypeSelector
                                selectedSubtypes={reminder.subtypes}
                                onChange={(subtypes) => handleChange(index, 'subtypes', subtypes)}
                              />
                            </div>
                          </div>

                          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-3">
                            <FrequencySelector
                              frequencyNum={reminder.frequencyNum}
                              frequencyUnit={reminder.frequencyUnit}
                              intervalType={reminder.intervalType}
                              onFrequencyChange={(value) => handleChange(index, 'frequencyNum', value)}
                              onUnitChange={(value) => handleChange(index, 'frequencyUnit', value)}
                              onIntervalChange={(value) => handleChange(index, 'intervalType', value)}
                            />

                            <DatePicker
                              label="Start Date"
                              value={reminder.startDate}
                              onChange={(value) => handleChange(index, 'startDate', value)}
                            />
                          </div>

                          <DatePicker
                            label="End Date (optional)"
                            value={reminder.endDate}
                            onChange={(value) => handleChange(index, 'endDate', value)}
                          />
                        </div>
                      ))}

                      <button
                        onClick={addReminder}
                        className="w-full py-2 bg-secondary text-white rounded-lg hover:bg-secondary/80 transition-colors flex items-center justify-center gap-2"
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="h-5 w-5"
                          viewBox="0 0 20 20"
                          fill="currentColor"
                        >
                          <path
                            fillRule="evenodd"
                            d="M10 5a1 1 0 011 1v3h3a1 1 0 110 2h-3v3a1 1 0 11-2 0v-3H6a1 1 0 110-2h3V6a1 1 0 011-1z"
                            clipRule="evenodd"
                          />
                        </svg>
                        Add Reminder
                      </button>
                    </div>

                    {/* Right Side - Editor or Patient Info */}
                    <div className="p-4">
                      {showPatientInfo ? (
                        <div className="hidden lg:block bg-white rounded-lg shadow-lg p-6">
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
                                Sex: {ownerAndPetData?.petDetails?.gender}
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
                        <div className="space-y-4">
                          <div className="flex justify-between items-center mb-2">
                            <h2 className="text-md font-bold text-black">
                              Anamnesis Text
                            </h2>
                            <button
                              onClick={togglePatientInfo}
                              className="hidden lg:inline-flex items-center px-3 py-1 bg-secondary2 text-white rounded "
                            >
                              <FaUserAlt className="mr-2" />
                              {showPatientInfo
                                ? 'Hide Patient Info'
                                : 'View Patient Info'}
                            </button>
                            <div className="flex gap-2">
                              <button
                                onClick={handleCopyText}
                                className="text-gray-500 hover:text-gray-700 flex items-center gap-1 text-sm p-1"
                                title="Copy to Clipboard"
                              >
                                <FaCopy size={14} />
                                <span>Copy</span>
                              </button>
                            </div>
                          </div>
                          <ReactQuill
                            value={editorContent}
                            onChange={setEditorContent}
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
                            className={`sm:h-[300px] border-0 ${isEditing ? 'bg-white' : 'bg-gray-100'
                              }`}
                            readOnly={!isEditing}
                          />
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Footer Section */}
                <div className="bg-gray-50 px-3 sm:px-6 py-3 sm:py-4 border-t border-gray-200">
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 sm:gap-0">
                    <div className="hidden lg:flex items-center justify-between bg-gray-100 p-2 sm:p-3 rounded-lg text-xs sm:text-sm text-gray-700 shadow-sm w-full sm:w-auto">
                      {/* Previous Step */}
                      {/* <div className="flex items-center gap-2">
                        <div className='flex gap-2 cursor-pointer' onClick={() => setStep('medicationPlan')}>
                          <ArrowBack fontSize="small" className="text-gray-500" />
                          <span className="text-gray-500">Previous</span>
                        </div>
                        <span className="font-medium text-gray-800">Medication Plan (Treatment Process)</span>
                      </div> */}
                      {/* &nbsp; | &nbsp; */}
                      {/* Next Step */}
                      {/* <div className="flex items-center gap-2">
                        <span className="font-medium text-gray-800">Treatment Process (Surgery)</span>
                        <div className='flex gap-2 cursor-pointer' onClick={handleSkip}>
                          <span className="text-gray-500">Next</span>
                          <ArrowForward fontSize="small" className="text-gray-500" />
                        </div>
                      </div> */}
                    </div>
                    {
                      user?.role === "vet" ?
                        <div className='flex flex-col sm:flex-row gap-2 sm:gap-4 w-full sm:w-auto'>
                          <button
                            type="button"
                            className="inline-flex items-center justify-center rounded-md border border-gray-300 bg-transparent px-3 sm:px-4 py-2 text-xs sm:text-sm font-medium text-gray-600 hover:bg-gray-100 hover:text-gray-800 transition duration-150 order-2 sm:order-1"
                            onClick={handleSkip}
                          >
                            Skip
                          </button>
                          {/* <button
                        type="button"
                        className="inline-flex justify-center rounded-md border border-transparent bg-gray-500 px-4 py-2 text-sm font-medium text-white hover:bg-gray-700"
                        onClick={() => setStep('medicationPlan')}
                      >
                        Back
                      </button> */}
                          <button
                            type="button"
                            className="inline-flex justify-center rounded border border-transparent bg-secondary px-3 sm:px-4 py-2 text-xs sm:text-sm font-medium text-white hover:bg-secondary/80 order-1 sm:order-2"
                            onClick={handleSubmit}
                          >
                            Save and Next
                          </button>
                        </div>
                        :
                        <button
                          type="button"
                          className="inline-flex items-center justify-center rounded-md border border-gray-300 bg-transparent px-3 sm:px-4 py-2 text-xs sm:text-sm font-medium text-gray-600 hover:bg-gray-100 hover:text-gray-800 transition duration-150 w-full sm:w-auto"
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

export default RegularAppointments;