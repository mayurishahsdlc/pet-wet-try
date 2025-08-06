import { useState, Fragment, useEffect } from 'react';
import { Dialog, Transition } from '@headlessui/react';
import { FaCopy, FaPen, FaTimes, FaUserAlt, FaEdit, FaEye, FaShare, FaEnvelope, FaWeight, FaCheck } from 'react-icons/fa';
import { toast } from 'react-toastify';
import { apiGET, apiPOST } from '../../../utils/apiHelper';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';
import backArrow from "../../../images/icon/backarrow.svg"
import { TbRulerMeasure } from 'react-icons/tb';
import { ArrowBack, ArrowForward } from '@mui/icons-material';
import { useSelector } from 'react-redux';

const Stepper = ({ currentStep, totalSteps, steps }) => {
  return (
    <div className="w-full px-3 sm:px-6 py-3 sm:py-4 bg-white border-b border-gray-200">
          <div className="flex items-center justify-between relative">
            {/* Progress Line Background */}
            <div className="absolute top-[14px] sm:top-[16px] left-0 w-full h-0.5 bg-gray-300 z-0"></div>
    
            {/* Active Progress Line */}
            <div
              className="absolute top-[14px] sm:top-[16px] left-0 h-0.5 bg-secondary2 z-0 transition-all duration-300"
              style={{
                width: `${((currentStep - 1) / (totalSteps - 1)) * 100}%`
              }}
            ></div>
    
            {steps.map((step, index) => {
              const stepNumber = index + 1;
              const isCompleted = stepNumber < currentStep;
              const isActive = stepNumber === currentStep;
    
              return (
                <div
                  key={stepNumber}
                  className="flex flex-col items-center relative z-10 cursor-pointer min-w-0 flex-1"
                // onClick={() => onStepClick && onStepClick(stepNumber)}
                >
                  {/* Step Circle */}
                  <div className={`
                                w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center text-xs font-medium transition-all duration-300 flex-shrink-0
                                ${isCompleted
                      ? 'bg-secondary2 text-white'
                      : isActive
                        ? 'bg-secondary2 text-white'
                        : 'bg-gray-400 text-white'
                    }
                              `}>
                    {isCompleted ? (
                      <FaCheck className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
                    ) : (
                      stepNumber
                    )}
                  </div>
    
                  {/* Step Label */}
                  <span className={`
                  mt-1.5 sm:mt-2 text-[8px] xs:text-[9px] sm:text-xs font-semibold transition-all duration-300 text-center leading-tight 
                  px-1 max-w-[60px] xs:max-w-[70px] sm:max-w-full overflow-hidden
                  ${isCompleted || isActive
                      ? 'text-black'
                      : 'text-gray-500'
                    }
                `}>
                    <span className="block sm:hidden">{step.split(' ')[0]}</span>
                    <span className="hidden sm:block">{step}</span>
                  </span>
                </div>
              );
            })}
          </div>
        </div>
  );
};

const OtherPets = ({
  open,
  onClose,
  setStep,
  appointmentId,
  petId,
  ownerId,
  age,
  breed,
  sex,
  weight,
  hospitalId,
  currentStep = 5,
  totalSteps = 5,
  // Previous anamnesis data from other 4 files
  anamnesisData = {},
}) => {

  const steps = [
    'Prophylaxis',
    'Feeding',
    'Symptoms',
    'Previous Diseases',
    'Other Pets'
  ];

  const { user } = useSelector((state) => state.auth);

  const [otherPetsEffected, setOtherPetsEffected] = useState(null);
  const [editorContent, setEditorContent] = useState(
    'Other pets who are living in the same household "are" / "are not" effected.',
  );
  const [note, setNote] = useState('');
  const [isEditing, setIsEditing] = useState(true);
  const [showPatientInfo, setShowPatientInfo] = useState(false);
  const [showNotesSection, setShowNotesSection] = useState(false);
  const [consolidatedNotes, setConsolidatedNotes] = useState('');
  const [isEditingNotes, setIsEditingNotes] = useState(false);
  const [doctorNotes, setDoctorNotes] = useState('');
  const [appointments, setAppointments] = useState([]);

  // Generate simplified consolidated anamnesis summary
  useEffect(() => {
    generateConsolidatedNotes();
  }, [anamnesisData, otherPetsEffected, editorContent, doctorNotes]);

  const generateConsolidatedNotes = () => {
    let consolidatedText = `
<h2><strong>ANAMNESIS SUMMARY</strong></h2>
<p><strong>Date:</strong> ${new Date().toLocaleDateString()} | <strong>Pet ID:</strong> ${petId}</p>

<h3><strong>Chief Complaint</strong></h3>
<p>${anamnesisData.chiefComplaint || 'Not recorded'}</p>

<h3><strong>Clinical Signs</strong></h3>
<p>${anamnesisData.symptoms ? anamnesisData.symptoms.join(', ') : 'None recorded'}</p>

<h3><strong>Previous Treatments</strong></h3>
<p>${anamnesisData.previousTreatments || 'None recorded'}</p>

<h3><strong>Other Pets</strong></h3>
<p><strong>Affected:</strong> ${otherPetsEffected === 'yes' ? 'Yes' : otherPetsEffected === 'no' ? 'No' : 'Not specified'}</p>
<p>${editorContent}</p>

<h3><strong>Additional Notes</strong></h3>
<p>${doctorNotes || 'None'}</p>
    `;

    setConsolidatedNotes(consolidatedText.trim());
  };

  const handleRadioChange = (e) => {
    const value = e.target.value;
    setOtherPetsEffected(value);

    if (value === 'yes') {
      setEditorContent(
        'Other pets who are living in the same household "are" affected.',
      );
    } else if (value === 'no') {
      setEditorContent(
        'Other pets who are living in the same household "are not" affected.',
      );
    }
  };

  const handleEditorChange = (content) => {
    setEditorContent(content);
  };

  const handleCopyText = async () => {
  // Create a temporary div to extract plain text
  const tempDiv = document.createElement('div');
  tempDiv.innerHTML = consolidatedNotes;
  const plainText = tempDiv.textContent || tempDiv.innerText || '';
  
  await navigator.clipboard.writeText(plainText);
  toast.success('Complete anamnesis copied to clipboard!');
};

const handleCopyForSharing = async () => {
  // Create a temporary div to extract plain text
  const tempDiv = document.createElement('div');
  tempDiv.innerHTML = consolidatedNotes;
  const plainText = tempDiv.textContent || tempDiv.innerText || '';
  
  try {
    await navigator.clipboard.writeText(plainText);
    toast.success('Anamnesis copied for sharing!');
  } catch (error) {
    toast.error('Failed to copy text');
  }
};
  const handleEmailShare = () => {
    const strippedText = consolidatedNotes.replace(/<[^>]*>/g, '');
    const subject = `Anamnesis Report - Pet ID: ${petId}`;
    const body = encodeURIComponent(strippedText);
    window.open(`mailto:?subject=${subject}&body=${body}`);
  };

  const toggleEditMode = () => {
    setIsEditing((prev) => !prev);
  };

  const toggleNotesEditMode = () => {
    setIsEditingNotes((prev) => !prev);
  };

  const handleDoctorNotesChange = (content) => {
    setDoctorNotes(content);
  };

  const handleConsolidatedNotesChange = (content) => {
    setConsolidatedNotes(content);
  };

  const handleSubmit = async () => {
    const payload = {
      otherPets: {
        effected: otherPetsEffected === 'yes',
        note: editorContent,
      },
      consolidatedAnamnesis: consolidatedNotes,
      doctorNotes: doctorNotes,
    };

    try {
      const response = await apiPOST(
        `/treatment/update-treatment/${appointmentId}`,
        payload,
      );

      if (response.status === 200) {
        toast.success('Other pets information and anamnesis notes saved successfully');
        setStep(7);
      } else {
        toast.error('Failed to save other pets information');
      }
    } catch (error) {
      console.error('Error:', error);
      toast.error('Failed to save other pets information');
    }
  };

  const handleSkip = () => {
    setStep(7);
  }

  const togglePatientInfo = () => {
    setShowPatientInfo((prev) => !prev);
  };

  const toggleNotesSection = () => {
    setShowNotesSection((prev) => !prev);
    if (!showNotesSection) {
      generateConsolidatedNotes();
    }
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
              <Dialog.Panel className="w-full md:max-w-7xl h-[98vh] overflow-y-auto flex flex-col transform bg-white shadow-xl transition-all">
                <Stepper
                  currentStep={currentStep}
                  totalSteps={totalSteps}
                  steps={steps}
                />
                {/* Header */}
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
                                            <span className="font-semibold">PetId:</span>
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
                                        </div>
                
                                        {/* View Patient Info Button - Mobile/Tablet Only */}
                                        <div className="mt-3 lg:hidden">
                                          <button
                                            onClick={togglePatientInfo}
                                            className="hidden items-center justify-center px-3 py-2 bg-secondary2 text-white rounded-md transition-colors text-sm hover:bg-opacity-90 w-full sm:w-auto"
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
                <div className="lg:overflow-y-auto flex-grow px-6 py-6">
                  <div className="space-y-6">

                    {/* Other Pets Question Section */}
                    <div className="bg-white rounded-lg shadow-lg p-6">
                      <div className="space-y-4">
                        <p className="text-sm font-medium text-black">
                          Are other pets who are living in the same household also affected?
                        </p>
                        <div className="flex items-center space-x-6 ml-1">
                          <label className="flex items-center space-x-2">
                            <input
                              type="radio"
                              name="otherPets"
                              value="yes"
                              checked={otherPetsEffected === 'yes'}
                              onChange={handleRadioChange}
                              className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                            />
                            <span className="text-sm">Yes</span>
                          </label>
                          <label className="flex items-center space-x-2">
                            <input
                              type="radio"
                              name="otherPets"
                              value="no"
                              checked={otherPetsEffected === 'no'}
                              onChange={handleRadioChange}
                              className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                            />
                            <span className="text-sm">No</span>
                          </label>
                        </div>
                      </div>
                    </div>

                    {/* Anamnesis Summary Section */}
                    <div className="bg-white rounded-lg shadow-lg sm:p-6">
                      <div className="flex items-center justify-between mb-4">
                        <h2 className="text-sm sm:text-base font-semibold text-gray-900">Anamnesis Summary</h2>
                        <div className="flex items-center space-x-3">
                          {/* <button
                            onClick={toggleNotesEditMode}
                            className="inline-flex items-center px-3 py-2 bg-cyan-500 text-white rounded hover:bg-cyan-600 transition-colors"
                          >
                            {isEditingNotes ? <FaEye className="mr-2" /> : <FaEdit className="mr-2" />}
                            {isEditingNotes ? 'Preview' : 'Edit'}
                          </button> */}

                          <button
                            onClick={handleCopyForSharing}
                            className="inline-flex items-center px-3 py-2 bg-gray-400 text-white rounded hover:bg-gray-600 transition-colors"
                          >
                            <FaCopy className="mr-2" />
                            <span className="hidden sm:block">Copy</span>
                          </button>

                          {/* <button
                            onClick={handleEmailShare}
                            className="inline-flex items-center px-3 py-2 bg-cyan-400 text-white rounded hover:bg-cyan-500 transition-colors"
                          >
                            <FaEnvelope className="mr-2" />
                            Email
                          </button> */}
                        </div>
                      </div>

                      {/* Doctor's Notes Section */}
                      <div className="mb-6">
                        <h3 className="text-lg font-semibold text-gray-800 mb-3">Notes</h3>
                        <div style={{ marginBottom: '50px' }}>
                          <ReactQuill
                            value={doctorNotes}
                            onChange={handleDoctorNotesChange}
                            modules={{
                              toolbar: [
                                ['bold', 'italic', 'underline'],
                                [{ list: 'ordered' }, { list: 'bullet' }],
                                ['clean'],
                              ],
                            }}
                            formats={['bold', 'italic', 'underline', 'list', 'bullet']}
                            style={{ height: '120px' }}
                            placeholder="Add additional notes..."
                          />
                        </div>
                      </div>

                      {/* Consolidated Summary */}
                      <div className="mb-6 py-8">
                        <div style={{ marginBottom: isEditingNotes ? '50px' : '20px' }}>
                          <ReactQuill
                            value={consolidatedNotes}
                            onChange={handleConsolidatedNotesChange}
                            modules={{
                              toolbar: isEditingNotes ? [
                                ['bold', 'italic', 'underline'],
                                [{ list: 'ordered' }, { list: 'bullet' }],
                                ['clean'],
                              ] : false,
                            }}
                            formats={['bold', 'italic', 'underline', 'list', 'bullet']}
                            style={{ height: '400px' }}
                            readOnly={!isEditingNotes}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Footer Section */}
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

export default OtherPets;