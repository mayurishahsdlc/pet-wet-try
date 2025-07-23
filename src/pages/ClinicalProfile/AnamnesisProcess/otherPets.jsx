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
    <div className="w-full px-6 py-4 bg-white border-b border-gray-200">
      <div className="flex items-center justify-between relative">
        {/* Progress Line Background */}
        <div className="absolute top-[16px] left-0 w-full h-0.5 bg-gray-300 z-0"></div>

        {/* Active Progress Line */}
        <div
          className="absolute top-[16px] left-0 h-0.5 bg-secondary2 z-0 transition-all duration-300"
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
              className="flex flex-col items-center relative z-10 cursor-pointer"
            // onClick={() => onStepClick && onStepClick(stepNumber)}
            >
              {/* Step Circle */}
              <div className={`
                w-8 h-8 rounded-full flex items-center justify-center text-xs font-medium transition-all duration-300
                ${isCompleted
                  ? 'bg-secondary2 text-white'
                  : isActive
                    ? 'bg-secondary2 text-white'
                    : 'bg-gray-400 text-white'
                }
              `}>
                {isCompleted ? (
                  <FaCheck className="w-3 h-3" />
                ) : (
                  stepNumber
                )}
              </div>

              {/* Step Label */}
              <span className={`
                mt-2 text-xs font-semibold transition-all duration-300
                ${isCompleted || isActive
                  ? 'text-black'
                  : 'text-gray-500'
                }
              `}>
                {step}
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
                <div className="bg-gray-50 px-6 py-4 border-b border-gray-200 flex-shrink-0">
                  <div className="flex items-center justify-between">
                    {/* <div className="w-5"></div> */}
                    <span onClick={() => setStep("treatmentPopup")}>
                      <img src={backArrow} alt="backArrow" className='w-5 cursor-pointer' />
                    </span>
                    {/* <button
                      onClick={togglePatientInfo}
                      className="inline-flex items-center px-3 py-1 bg-secondary2 text-white rounded  transition-colors"
                    >
                      <FaUserAlt className="mr-2" />
                      {showPatientInfo
                        ? 'Hide Patient Info'
                        : 'View Patient Info'}
                    </button> */}
                    <Dialog.Title
                      as="h3"
                      className="text-xl font-bold leading-6 text-gray-900"
                    >
                      Anamnesis Process
                    </Dialog.Title>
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
                            <span className="font-semibold">PetId:</span> {ownerAndPetData?.petDetails?._id}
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

                    <button
                      onClick={onClose}
                      className="text-gray-500 hover:text-gray-700 focus:outline-none"
                    >
                      <FaTimes className="h-5 w-5" />
                    </button>
                  </div>
                </div>

                {/* Main Content */}
                <div className="overflow-y-auto flex-grow px-6 py-6">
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
                    <div className="bg-white rounded-lg shadow-lg p-6">
                      <div className="flex items-center justify-between mb-4">
                        <h2 className="text-base font-semibold text-gray-900">Anamnesis Summary</h2>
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
                            Copy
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
                      <div className="mb-6">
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
                <div className="bg-gray-50 px-6 py-4 border-t border-gray-200 flex-shrink-0">
                  <div className="flex justify-between items-center">
                    <div className="flex items-center justify-between bg-gray-100 p-3 rounded-lg text-sm text-gray-700 shadow-sm">
                      {/* Previous Step */}
                      {/* <div className="flex items-center gap-2">
                        <div className='flex gap-2 cursor-pointer' onClick={() => setStep(5)}>
                          <ArrowBack fontSize="small" className="text-gray-500" />
                          <span className="text-gray-500">Previous</span>
                        </div>
                        <span className="font-medium text-gray-800">Anamnesis Process (Previous Diseases)</span>
                      </div> */}
                      {/* &nbsp; | &nbsp; */}
                      {/* Next Step */}
                      {/* <div className="flex items-center gap-2">
                        <span className="font-medium text-gray-800">Anamnesis Process (Other Pets)</span>
                        <div className='flex gap-2 cursor-pointer' onClick={handleSkip}>
                          <span className="text-gray-500">Next</span>
                          <ArrowForward fontSize="small" className="text-gray-500" />
                        </div>
                      </div> */}
                    </div>
                    {
                      user?.role === "vet" ?
                        <div className='flex gap-4'>
                          <button
                            type="button"
                            className="inline-flex items-center justify-center rounded-md border border-gray-300 bg-transparent px-4 py-2 text-sm font-medium text-gray-600 hover:bg-gray-100 hover:text-gray-800 transition duration-150"
                            onClick={handleSkip}
                          >
                            Skip
                          </button>
                          {/* <button
                        type="button"
                        className="inline-flex justify-center rounded-md border border-transparent bg-gray-500 px-4 py-2 text-sm font-medium text-white hover:bg-gray-700"
                        onClick={() => setStep(4)}
                      >
                        Back
                      </button> */}
                          <button
                            type="button"
                            className="inline-flex justify-center rounded border border-transparent bg-cyan-500 px-4 py-2 text-sm font-medium text-white hover:bg-cyan-600"
                            onClick={handleSubmit}
                          >
                            Save and Next
                          </button>
                        </div>
                        :
                        <button
                          type="button"
                          className="inline-flex items-center justify-center rounded-md border border-gray-300 bg-transparent px-4 py-2 text-sm font-medium text-gray-600 hover:bg-gray-100 hover:text-gray-800 transition duration-150"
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