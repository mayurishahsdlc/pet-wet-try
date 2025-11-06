import React, { useEffect, useState } from 'react';
import { FaCopy, FaWeight } from 'react-icons/fa';
import axios from 'axios';
import { toast } from 'react-toastify';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';
import { apiGET, apiPOST } from '../../../utils/apiHelper';
import { FaUserAlt, FaTimes, FaCheck } from 'react-icons/fa';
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

const FurtherExamination = ({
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
  vetId,
  hospitalId,
  currentStep = 3,
  totalSteps = 3,
}) => {

  const steps = [
    'General Examination',
    'Further Examination',
    'Diagnosis Process',
  ];

  const handleStepClick = (stepNumber) => {
    const stepMap = {
      1: 'diagnosisGeneralExamination',
      2: 'diagnosisFurtherExamination',
      3: 'diagnosisProcess',
    };

    if (stepMap[stepNumber]) {
      setStep(stepMap[stepNumber]);
    }
  };

  const { user } = useSelector((state) => state.auth);

  const [form, setForm] = useState({
    suspectedDiagnosis: '',
    differentialDiagnosis: '',
    finalDiagnosis: '',
  });
  const [editorText, setEditorText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showPatientInfo, setShowPatientInfo] = useState(false);

  const togglePatientInfo = () => {
    setShowPatientInfo((prev) => !prev);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => {
      const newForm = { ...prev, [name]: value };
      updateEditorText(newForm);
      return newForm;
    });
  };

  const updateEditorText = (formData) => {
    const text = [
      formData.suspectedDiagnosis &&
      `Suspected Diagnosis: ${formData.suspectedDiagnosis}`,
      formData.differentialDiagnosis &&
      `Differential Diagnosis: ${formData.differentialDiagnosis}`,
      formData.finalDiagnosis && `Final Diagnosis: ${formData.finalDiagnosis}`,
    ]
      .filter(Boolean)
      .join('\n\n');
    setEditorText(text);
  };

  const handleEditorChange = (value) => {
    setEditorText(value);
  };

  if (!open) return null;

  const generateDiagnosisText = () => (
    <div className="space-y-4 text-sm">
      <div>
        <p className="mb-2 font-medium">Diagnosis Summary:</p>
        <div className="space-y-2">
          <p>
            <span className="font-medium">Suspected Diagnosis:</span> {form.suspectedDiagnosis || 'Not specified'}
          </p>
          <p>
            <span className="font-medium">Differential Diagnosis:</span> {form.differentialDiagnosis || 'Not specified'}
          </p>
          <p>
            <span className="font-medium">Final Diagnosis:</span> {form.finalDiagnosis || 'Not specified'}
          </p>
        </div>
      </div>

      {editorText && (
        <div className="mt-4">
          <p className="mb-2 font-medium">Additional Notes:</p>
          <div
            className="text-sm prose prose-sm max-w-none"
            dangerouslySetInnerHTML={{ __html: editorText }}
          />
        </div>
      )}
    </div>
  );

  const generateDiagnosisTextString = () => {
    let text = '';

    if (form.suspectedDiagnosis) {
      text += `Suspected Diagnosis: ${form.suspectedDiagnosis}\n`;
    }
    if (form.differentialDiagnosis) {
      text += `Differential Diagnosis: ${form.differentialDiagnosis}\n`;
    }
    if (form.finalDiagnosis) {
      text += `Final Diagnosis: ${form.finalDiagnosis}\n`;
    }

    if (editorText) {
      text += `\nAdditional Notes: ${editorText.replace(/<[^>]*>/g, '')}`;
    }

    return text.trim();
  };

  const handleSubmit = async () => {
    setIsLoading(true);

    const payload = {
      diagnosis: {
        suspectedDiagnosis: form.suspectedDiagnosis,
        differentialDiagnosis: form.differentialDiagnosis,
        finalDiagnosis: form.finalDiagnosis,
        diagnosisText: {
          suspected: `The Suspected Diagnosis: ${form.suspectedDiagnosis}`,
          differential: `The Differential Diagnosis: ${form.differentialDiagnosis}`,
          final: `The Final Diagnosis is: ${form.finalDiagnosis}`,
        },
        notes: editorText,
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
        toast.success('Treatment updated successfully');
        setStep('treatmentPopup');
      } else {
        toast.error('Failed to update treatment');
      }
    } catch (error) {
      toast.error('Error occurred while updating treatment');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSkip = () => {
    setStep('treatmentPopup');
  };

  const copyToClipboard = () => {
    const diagnosisText = generateDiagnosisTextString();
    navigator.clipboard.writeText(diagnosisText).then(() => {
      toast.success('Copied to clipboard!');
    }).catch((err) => {
      toast.error('Failed to copy text');
      console.error(err);
    });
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
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white overflow-y-auto rounded-lg w-[90%] shadow-lg relative overflow-hidden h-[90vh] flex flex-col">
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
              Diagnosis Process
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
                Diagnosis Process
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
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-gray-800">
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

        {/* Content */}
        <div className="px-6 py-4 lg:overflow-y-auto flex-1">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Left Column */}
            <div className="space-y-6">
              <div>
                <h3 className="font-medium mb-4">Diagnosis Information</h3>
                <div className="space-y-4">
                  {[
                    { label: 'Suspected Diagnosis', name: 'suspectedDiagnosis' },
                    { label: 'Differential Diagnosis', name: 'differentialDiagnosis' },
                    { label: 'Final Diagnosis', name: 'finalDiagnosis' },
                  ].map((field) => (
                    <div key={field.name} className="mb-4">
                      <label className="block text-sm font-medium mb-2">
                        {field.label}:
                      </label>
                      <input
                        type="text"
                        name={field.name}
                        value={form[field.name]}
                        onChange={handleChange}
                        className="w-full border rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-200"
                        placeholder={`Enter ${field.label.toLowerCase()}`}
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* Additional Notes */}
              <div>
                <h3 className="font-medium mb-2">Additional Notes</h3>
                <div >
                  <ReactQuill
                    value={editorText}
                    onChange={handleEditorChange}
                    className="bg-white"
                    theme="snow"
                    placeholder="Additional vet notes or further diagnostic tests..."
                  />
                </div>
              </div>
            </div>

            {/* Right Column: Patient Info or Diagnosis Text */}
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
                <div className="flex justify-between items-center mb-2">
                  <h2 className="text-md font-bold text-black">
                    Diagnosis Text
                  </h2>
                  <button
                    onClick={togglePatientInfo}
                    className="hidden lg:inline-flex items-center px-3 py-1 bg-secondary2 text-white rounded transition-colors"
                  >
                    <FaUserAlt className="mr-2" />
                    {showPatientInfo ? 'Hide Patient Info' : 'View Patient Info'}
                  </button>
                  <div className="flex space-x-2">
                    <button
                      onClick={copyToClipboard}
                      className="text-gray-500 hover:text-gray-700 focus:outline-none flex items-center text-sm"
                      title="Copy to clipboard"
                    >
                      <FaCopy className="h-3 w-3 mr-1" />
                      <span className="">Copy</span>
                    </button>
                  </div>
                </div>
                <div className="border p-4 rounded bg-gray-50 whitespace-pre-wrap text-sm overflow-y-auto h-[68vh]">
                  {generateDiagnosisText()}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="bg-gray-50 px-3 sm:px-6 py-3 sm:py-4 border-t border-gray-200">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 sm:gap-0">
            <div className="hidden lg:flex items-center justify-between bg-gray-100 p-2 sm:p-3 rounded-lg text-xs sm:text-sm text-gray-700 shadow-sm w-full sm:w-auto">
              {/* Previous Step */}
              {/* <div className="flex items-center gap-2">
                <div className='flex gap-2 cursor-pointer' onClick={() => setStep('diagnosisFurtherExamination')}>
                  <ArrowBack fontSize="small" className="text-gray-500" />
                  <span className="text-gray-500">Previous</span>
                </div>
                <span className="font-medium text-gray-800">Diagnosis Process</span>
              </div> */}
            </div>
            {
              user?.role === "vet" ?
                <div className="flex flex-col sm:flex-row gap-2 sm:gap-4 w-full sm:w-auto">
                  <button
                    type="button"
                    className="inline-flex items-center justify-center rounded-md border border-gray-300 bg-transparent px-3 sm:px-4 py-2 text-xs sm:text-sm font-medium text-gray-600 hover:bg-gray-100 hover:text-gray-800 transition duration-150 order-2 sm:order-1"
                    onClick={handleSkip}
                  >
                    Skip
                  </button>
                  {/* <button
                onClick={() => setStep('diagnosisFurtherExamination')}
                className="inline-flex justify-center rounded-md border border-transparent bg-gray-500 px-4 py-2 text-sm font-medium text-white hover:bg-gray-700"
                disabled={isLoading}
              >
                Back
              </button> */}
                  <button
                    onClick={handleSubmit}
                    className="inline-flex justify-center rounded border border-transparent bg-secondary px-3 sm:px-4 py-2 text-xs sm:text-sm font-medium text-white hover:bg-secondary/80 order-1 sm:order-2"
                    disabled={isLoading}
                  >
                    {isLoading ? 'Saving...' : 'Save and Next'}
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
      </div>
    </div>
  );
};

export default FurtherExamination;