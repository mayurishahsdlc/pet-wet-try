import React, { useState, Fragment, useEffect } from 'react';
import { FaCopy, FaPen, FaTimes, FaUserAlt, FaWeight, FaCheck } from 'react-icons/fa';
import { apiGET, apiPOST } from '../../../utils/apiHelper';
import { toast } from 'react-toastify';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';
import { Transition, Dialog } from '@headlessui/react';
import IndicationForm from '../../../components/Dropdowns/IndicationDropdown';
import MedicineDropdown from '../../../components/Dropdowns/MedicineDropdown';
import DosageFormDropdown from '../../../components/Dropdowns/DosageFormDropdown';
import FrequencyDropdown from '../../../components/Dropdowns/FrequencyDropdown';
import backArrow from "../../../images/icon/backarrow.svg"
import { ArrowForward } from '@mui/icons-material';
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


const MedicationPlan = ({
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
  currentStep = 1,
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

  const [medications, setMedications] = useState([
    {
      indication: '',
      indicationType: '',
      name: '',
      dosage: '',
      form: '',
      times: '',
      frequency: '',
      frequencyEvery: '1', 
      frequencyUnit: 'day', 
      start: '',
      end: '',
      beforeFeeding: '',
      afterFeeding: '',
      amount: '',
    },
  ]);
  const [isEditing, setIsEditing] = useState(true);
  const [editorContent, setEditorContent] = useState('');
  const [showPatientInfo, setShowPatientInfo] = useState(false);

  if (!open) return null;

  const handleAddRow = () => {
    setMedications([
      ...medications,
      {
        indication: '',
        indicationType: '',
        name: '',
        dosage: '',
        form: '',
        times: '',
        frequency: '',
        frequencyEvery: '1',
        frequencyUnit: 'day',
        start: '',
        end: '',
        beforeFeeding: '',
        afterFeeding: '',
        amount: '',
      },
    ]);
  };

  const handleChange = (index, field, value) => {
    const updatedMeds = [...medications];
    updatedMeds[index][field] = value;
    setMedications(updatedMeds);
    updateEditorContent(updatedMeds);
  };

  const updateEditorContent = (meds) => {
    const content = meds
      .filter((med) => med.indication)
      .map((med) => {
        let text = `<p><strong>Indication:</strong> ${med.indication || '...'
          }, ${med.name}`;

        if (med.dosage) text += `, ${med.dosage}`;
        if (med.form) text += ` ${med.form}`;

        if (med.times) text += `, ${med.times} time${med.times > 1 ? 's' : ''}`;

        if (med.frequency) {
          text += `, per ${med.frequency}`;
        } else if (med.frequencyEvery && med.frequencyUnit) {
          const everyText = med.frequencyEvery === '1' ? '' : `${med.frequencyEvery} `;
          text += `, every ${everyText}${med.frequencyUnit}${med.frequencyEvery > 1 ? 's' : ''}`;
        }

        if (med.start) text += `, starting from ${med.start}`;
        if (med.end) text += `, until ${med.end}`;
        else if (med.start) text += `, continuous`;

        if (med.beforeFeeding)
          text += `, always ${med.beforeFeeding} min before feeding`;
        if (med.afterFeeding)
          text += `, always ${med.afterFeeding} min after feeding`;

        if (med.amount) {
          text += `. ${med.amount} ${med.form || (med.dosage ? 'pills' : 'applicator')
            }`;
          text += med.amount > 1 ? 's' : '';
          text += ' given.';
        } else {
          text += '.';
        }

        return text + '</p>';
      })
      .join('');

    setEditorContent(content);
  };

  const handleCopy = () => {
    const plainText = editorContent.replace(/<[^>]*>/g, '');
    navigator.clipboard.writeText(plainText);
    toast.success('Copied to clipboard');
  };

  const renderIndicationField = (med, index) => {
    const handleIndicationTypeChange = (type) => {
      handleChange(index, 'indicationType', type);
      handleChange(index, 'indication', '');
    };

    const handleIndicationValueChange = (value) => {
      handleChange(index, 'indication', value);
    };

    return (
      <div className="space-y-2">
        <select
          value={med.indicationType || ''}
          onChange={(e) => handleIndicationTypeChange(e.target.value)}
          className="border w-full p-1 text-sm focus:ring-2 focus:ring-blue-200 focus:outline-none rounded"
        >
          <option value="">Select Type</option>
          <option value="diagnosis">Text from Diagnosis screen</option>
          <option value="prophylaxe">Prophylaxe</option>
          <option value="symptom">Symptom</option>
          <option value="disease">Disease</option>
        </select>

        {med.indicationType === 'diagnosis' && (
          <input
            type="text"
            value={med.indication}
            onChange={(e) => handleIndicationValueChange(e.target.value)}
            placeholder="Search from Suspected/Differential/Final Diagnosis"
            className="border w-full p-1 text-xs focus:ring-2 focus:ring-blue-200 focus:outline-none rounded"
          />
        )}

        {med.indicationType === 'prophylaxe' && (
          <select
            value={med.indication}
            onChange={(e) => handleIndicationValueChange(e.target.value)}
            className="border w-full p-1 text-xs focus:ring-2 focus:ring-blue-200 focus:outline-none rounded"
          >
            <option value="">Choose...</option>
            <option value="Deworming">Deworming</option>
            <option value="Ektoparasite Treatment">Ektoparasite Treatment</option>
          </select>
        )}

        {med.indicationType === 'symptom' && (
          <input
            type="text"
            value={med.indication}
            onChange={(e) => handleIndicationValueChange(e.target.value)}
            placeholder="Search from Symptom list"
            className="border w-full p-1 text-xs focus:ring-2 focus:ring-blue-200 focus:outline-none rounded"
          />
        )}

        {med.indicationType === 'disease' && (
          <input
            type="text"
            value={med.indication}
            onChange={(e) => handleIndicationValueChange(e.target.value)}
            placeholder="Search from Disease list"
            className="border w-full p-1 text-xs focus:ring-2 focus:ring-blue-200 focus:outline-none rounded"
          />
        )}
      </div>
    );
  };

  const renderFrequencyField = (med, index) => {
    return (
      <div className="space-y-2">
        {/* Traditional frequency dropdown */}
        <FrequencyDropdown
          value={med.frequency}
          onChange={(val) => handleChange(index, 'frequency', val)}
          disabled={false}
          placeholder="Select frequency"
        />

        <div className="text-xs text-gray-500 text-center">OR</div>

        {/* New every X unit structure */}
        <div className="flex gap-1">
          <span className="text-xs self-center">Every</span>
          <select
            value={med.frequencyEvery}
            onChange={(e) => handleChange(index, 'frequencyEvery', e.target.value)}
            className="border flex-1 p-1 text-xs focus:ring-2 focus:ring-blue-200 focus:outline-none rounded"
          >
            <option value="1">1</option>
            <option value="2">2</option>
            <option value="3">3</option>
            <option value="4">4</option>
            <option value="5">5</option>
            <option value="6">6</option>
            <option value="7">7</option>
            <option value="8">8</option>
            <option value="9">9</option>
          </select>
          <select
            value={med.frequencyUnit}
            onChange={(e) => handleChange(index, 'frequencyUnit', e.target.value)}
            className="border flex-1 p-1 text-xs focus:ring-2 focus:ring-blue-200 focus:outline-none rounded"
          >
            <option value="day">Day</option>
            <option value="week">Week</option>
            <option value="month">Month</option>
            <option value="year">Year</option>
          </select>
        </div>
      </div>
    );
  };

  const renderRow = (med, index) => (
    <tr key={index} className="border-b hover:bg-gray-50">
      {/* Indication */}
      <td className="p-1 min-w-[200px]">
        {renderIndicationField(med, index)}
      </td>

      {/* Medicine Name with MedicineDropdown */}
      <td className="p-1 min-w-[200px]">
        <MedicineDropdown
          value={med.name}
          onChange={(val) => handleChange(index, 'name', val)}
          disabled={false}
        />
      </td>

      {/* Dosage */}
      <td className="p-1">
        <input
          value={med.dosage || ''}
          onChange={(e) => handleChange(index, 'dosage', e.target.value)}
          className="border w-full p-1 text-sm focus:ring-2 focus:ring-blue-200 focus:outline-none rounded"
          placeholder="Dosage"
        />
      </td>

      {/* Form */}
      <td className="p-1">
        <DosageFormDropdown
          value={med.form}
          onChange={(val) => handleChange(index, 'form', val)}
          disabled={false}
        />
      </td>

      {/* Times */}
      <td className="p-1">
        <input
          value={med.times || ''}
          onChange={(e) => handleChange(index, 'times', e.target.value)}
          className="border w-full p-1 text-sm focus:ring-2 focus:ring-blue-200 focus:outline-none rounded"
          placeholder="Times"
        />
      </td>

      {/* Frequency */}
      <td className="p-1 min-w-[150px]">
        {renderFrequencyField(med, index)}
      </td>

      {/* Start Date */}
      <td className="p-1">
        <input
          type="date"
          value={med.start || ''}
          onChange={(e) => handleChange(index, 'start', e.target.value)}
          className="border w-full p-1 text-sm focus:ring-2 focus:ring-blue-200 focus:outline-none rounded"
        />
      </td>

      {/* End Date */}
      <td className="p-1">
        <input
          type="date"
          value={med.end || ''}
          onChange={(e) => handleChange(index, 'end', e.target.value)}
          className="border w-full p-1 text-sm focus:ring-2 focus:ring-blue-200 focus:outline-none rounded"
        />
      </td>

      {/* Before Feeding */}
      <td className="p-1">
        <div className="flex items-center">
          <input
            value={med.beforeFeeding || ''}
            onChange={(e) => handleChange(index, 'beforeFeeding', e.target.value)}
            className="border w-full p-1 text-sm focus:ring-2 focus:ring-blue-200 focus:outline-none rounded"
            placeholder="Minutes"
          />
          {med.beforeFeeding && (
            <span className="text-xs text-gray-500 ml-1">min</span>
          )}
        </div>
      </td>

      {/* After Feeding */}
      <td className="p-1">
        <div className="flex items-center">
          <input
            value={med.afterFeeding || ''}
            onChange={(e) => handleChange(index, 'afterFeeding', e.target.value)}
            className="border w-full p-1 text-sm focus:ring-2 focus:ring-blue-200 focus:outline-none rounded"
            placeholder="Minutes"
          />
          {med.afterFeeding && (
            <span className="text-xs text-gray-500 ml-1">min</span>
          )}
        </div>
      </td>

      {/* Amount */}
      <td className="p-1">
        <input
          value={med.amount || ''}
          onChange={(e) => handleChange(index, 'amount', e.target.value)}
          className="border w-full p-1 text-sm focus:ring-2 focus:ring-blue-200 focus:outline-none rounded"
          placeholder="Amount"
        />
      </td>
    </tr>
  );

  const handleSubmit = async () => {
    const filteredMedications = medications.filter((med) => med.name); 

    const payload = {
      medicationPlan: {
        medications: filteredMedications.map((med) => ({
          indication: med.indication || '',
          indicationType: med.indicationType || '',
          name: med.name,
          dosage: med.dosage || '',
          form: med.form || '',
          timesPerDay: med.times || '',
          frequency: med.frequency || '',
          frequencyEvery: med.frequencyEvery || '1',
          frequencyUnit: med.frequencyUnit || 'day',
          startDate: med.start || '',
          endDate: med.end || '',
          beforeFeeding: med.beforeFeeding ? `${med.beforeFeeding} min` : '',
          afterFeeding: med.afterFeeding ? `${med.afterFeeding} min` : '',
          amount: med.amount || '',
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

      console.log('Backend response:', response);

      if (response.status === 200 || response.status === 201) {
        toast.success('Medication Plan saved successfully');
        setStep('regularAppointment');
      } else {
        toast.error('Failed to save Medication Plan');
      }
    } catch (error) {
      console.error('Error:', error);
      toast.error('Failed to save Medication Plan');
    }
  };

  const handleSkip = () => {
    setStep('regularAppointment');
  }

  const modules = {
    toolbar: [
      [{ header: [1, 2, false] }],
      ['bold', 'italic', 'underline', 'strike', 'blockquote'],
      [{ list: 'ordered' }, { list: 'bullet' }],
      ['link', 'clean'],
    ],
  };

  const formats = [
    'header',
    'bold',
    'italic',
    'underline',
    'strike',
    'blockquote',
    'list',
    'bullet',
    'link',
  ];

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

                {/* Main Content Section */}
                <div className="px-6 py-4 flex-grow lg:overflow-y-auto">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Left side table */}
                    <div className="p-4 rounded-lg overflow-auto">
                      <h2 className="text-lg text-start font-bold text-gray-800 mb-4">
                        Medication Table
                      </h2>
                      <div className="overflow-x-auto">
                        <table className="min-w-full table-auto border-collapse border border-gray-200">
                          <thead>
                            <tr>
                              {[
                                'Indication',
                                'Medicine Name',
                                'Dosage Amount',
                                'Dosage Form',
                                'Times/Day',
                                'Frequency',
                                'Start Date',
                                'End Date',
                                'Before Feeding (min)',
                                'After Feeding (min)',
                                'Amount',
                              ].map((title, idx) => (
                                <th
                                  key={idx}
                                  className="border px-2 py-2 text-xs font-semibold text-gray-700 min-w-[100px]"
                                >
                                  {title}
                                </th>
                              ))}
                            </tr>
                          </thead>
                          <tbody>{medications.map(renderRow)}</tbody>
                        </table>
                      </div>
                      <button
                        onClick={handleAddRow}
                        className="mt-4 bg-secondary p-2 rounded-md text-white text-md hover:bg-secondary/80"
                      >
                        + Add Medication
                      </button>
                    </div>

                    {/* Right side editor or patient info */}
                    <div className="sm:p-4 rounded-lg">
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
                                onClick={handleCopy}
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
                            modules={modules}
                            formats={formats}
                            readOnly={!isEditing}
                            className={`lg:h-[300px] border-0 ${isEditing ? 'bg-white' : 'bg-gray-100'
                              }`}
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
                      {/* <span className="font-medium text-gray-800">Treatment Process (Regular Treatment Reminder)</span>
                      <div className='flex gap-2 cursor-pointer' onClick={handleSkip}>
                        <span className="text-gray-500">Next</span>
                        <ArrowForward fontSize="small" className="text-gray-500" />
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
                        onClick={() => setStep('treatmentPopup')}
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

export default MedicationPlan;