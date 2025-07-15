import React, { useState, Fragment, useEffect } from 'react';
import { Dialog, Transition } from '@headlessui/react';
import { TbRulerMeasure } from 'react-icons/tb';
import { ArrowBack, ArrowForward } from '@mui/icons-material';
import {
  FaCopy,
  FaPen,
  FaTimes,
  FaCalendarAlt,
  FaUserAlt,
  FaWeight,
  FaCheck,

} from 'react-icons/fa';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import { toast } from 'react-toastify';
import { apiGET, apiPOST } from '../../../utils/apiHelper';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';
import backArrow from "../../../images/icon/backarrow.svg"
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

const AnamnesisProcessTab = ({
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
  currentStep = 2,
  totalSteps = 5,
}) => {

  const steps = [
    'Prophylaxis',
    'Feeding',
    'Symptoms',
    'Previous Diseases',
    'Other Pets'
  ];

  const { user } = useSelector((state) => state.auth);

  const [treatmentData, setTreatmentData] = useState(null);

  const [formData, setFormData] = useState({
    'Dry Food': { checked: false, details: '', date: null },
    'Wet Food': { checked: false, details: '', date: null },
    BARF: { checked: false, details: '', date: null },
    'Treats/Snacks': { checked: false, details: '', date: null },
    'Individual Food': { checked: false, details: '', date: null },
  });

  useEffect(() => {
    const fetchTreatmentData = async () => {
      try {
        const response = await apiGET(`/treatment/get-treatment/${appointmentId}`);
        if (response.status) {
          const data = response.data.data;
          setTreatmentData(data);

          const feeding = data?.feeding;

          if (feeding && Array.isArray(feeding)) {
            const [
              dryFoodObj,
              wetFoodObj,
              barfObj,
              treatsSnacksObj,
              individualFoodObj
            ] = feeding;

            setFormData({
              'Dry Food': {
                checked: dryFoodObj?.dryFood ?? false,
                details: dryFoodObj?.with || '',
                date: dryFoodObj?.notes ? new Date(dryFoodObj.notes) : null, // optional: if `notes` is date
              },
              'Wet Food': {
                checked: wetFoodObj?.wetFood ?? false,
                details: wetFoodObj?.with || '',
                date: null,
              },
              BARF: {
                checked: barfObj?.barf ?? false,
                details: barfObj?.with || '',
                date: null,
              },
              'Treats/Snacks': {
                checked: treatsSnacksObj?.treatsSnacks ?? false,
                details: treatsSnacksObj?.with || '',
                date: null,
              },
              'Individual Food': {
                checked: individualFoodObj?.individualFood ?? false,
                details: individualFoodObj?.with || '',
                date: null,
              },
            });
          }
        }
      } catch (error) {
        console.error('Error fetching treatment data', error);
      }
    };

    fetchTreatmentData();
  }, [appointmentId]);


  const [editorContent, setEditorContent] = useState('');
  const [isEditing, setIsEditing] = useState(true);
  const [showPatientInfo, setShowPatientInfo] = useState(false);

  const list = [
    { id: 1, title: 'Dry Food', subText: 'Pet is fed with dry food.' },
    { id: 2, title: 'Wet Food', subText: 'Pet is fed with wet food.' },
    { id: 3, title: 'BARF', subText: 'Pet is fed with BARF.' },
    {
      id: 4,
      title: 'Treats/Snacks',
      subText: 'Pet is fed with treats/snacks.',
    },
    {
      id: 5,
      title: 'Individual Food',
      subText: 'Pet has individual dietary requirements.',
    },
  ];

  useEffect(() => {
    const generatedText =
      list
        .map((item) => {
          const data = formData[item.title];
          if (!data.checked) return null;

          let text = '';
          switch (item.title) {
            case 'Dry Food':
              text = `Pet is fed with dry food${data.details ? ` (especially with ${data.details})` : ''
                }`;
              break;
            case 'Wet Food':
              text = `Pet is fed with wet food${data.details ? ` (especially with ${data.details})` : ''
                }`;
              break;
            case 'BARF':
              text = `Pet is fed with BARF${data.details ? ` (especially with ${data.details})` : ''
                }`;
              break;
            case 'Treats/Snacks':
              text = `Pet receives treats/snacks${data.details ? ` (especially ${data.details})` : ''
                }`;
              break;
            case 'Individual Food':
              text = `Pet has individual dietary requirements${data.details ? ` (${data.details})` : ''
                }`;
              break;
            default:
              return null;
          }

          if (data.date) {
            text += ` since ${data.date.toLocaleDateString()}`;
          }
          return text;
        })
        .filter(Boolean)
        .join('.<br/><br/>') + (editorContent.includes('') ? '' : '.');

    setEditorContent((prev) => {
      const baseText = '';
      if (generatedText.trim().length > 0) {
        return baseText + generatedText;
      }
      return prev.startsWith(baseText) ? prev : baseText + prev;
    });
  }, [formData]);

  const handleCheckboxChange = (title) => {
    setFormData({
      ...formData,
      [title]: {
        ...formData[title],
        checked: !formData[title].checked,
        details: formData[title].checked ? '' : formData[title].details,
        date: formData[title].checked ? null : formData[title].date,
      },
    });
  };

  const handleDetailsChange = (title, value) => {
    setFormData({
      ...formData,
      [title]: {
        ...formData[title],
        details: value,
      },
    });
  };

  const handleDateChange = (title, date) => {
    setFormData({
      ...formData,
      [title]: {
        ...formData[title],
        date: date,
      },
    });
  };

  const handleEditorChange = (content) => {
    setEditorContent(content);
  };

  const handleCopyText = () => {
    const strippedText = editorContent.replace(/<[^>]*>/g, '');
    navigator.clipboard.writeText(strippedText);
    toast.success('Copied to clipboard!');
  };

  const togglePatientInfo = () => {
    setShowPatientInfo((prev) => !prev);
  };

  const handleSubmit = async () => {
    const payload = {
      feeding: [
        {
          dryFood: formData['Dry Food'].checked,
          with: formData['Dry Food'].details,
          notes: editorContent, // Include notes in the first item
        },
        {
          wetFood: formData['Wet Food'].checked,
          with: formData['Wet Food'].details,
        },
        {
          barf: formData['BARF'].checked,
          with: formData['BARF'].details,
        },
        {
          treatsSnacks: formData['Treats/Snacks'].checked,
          with: formData['Treats/Snacks'].details,
        },
        {
          individualFood: formData['Individual Food'].checked,
          with: formData['Individual Food'].details,
        },
      ],
    };

    console.log('Payload:', payload);

    try {
      const response = await apiPOST(
        `/treatment/update-treatment/${appointmentId}`,
        payload,
      );

      if (response.status === 200) {
        toast.success('Feeding information saved successfully');
        setStep(4);
      } else {
        toast.error('Failed to save feeding information');
      }
    } catch (error) {
      console.error('Error:', error);
      toast.error('Failed to save feeding information');
    }
  };

  const handleSkip = () => {
    setStep(4);
  }

  const toggleEditMode = () => {
    setIsEditing((prev) => !prev);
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
                />
                <div className="bg-gray-50 px-6 py-4 border-b border-gray-200">
                  <div className="flex items-center justify-between">
                    <span onClick={() => setStep("treatmentPopup")}>
                      <img src={backArrow} alt="backArrow" className='w-5 cursor-pointer' />
                    </span>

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

                {/* Main Content Section */}
                <div className="px-6 py-4 flex-grow overflow-y-auto">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="p-4 rounded-lg">
                      <div className="space-y-4">
                        {list.map((item) => (
                          <div key={item.id} className="space-y-2">
                            <div className="flex items-center">
                              <input
                                type="checkbox"
                                id={item.title}
                                checked={formData[item.title].checked}
                                onChange={() =>
                                  handleCheckboxChange(item.title)
                                }
                                className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                              />
                              <label
                                htmlFor={item.title}
                                className="ml-2 block text-md font-bold text-gray-700"
                              >
                                {item.title}
                              </label>
                            </div>
                            <div className="ml-6 text-left">
                              <p className="mt-1 text-sm text-gray-500">
                                {item.subText}
                              </p>
                            </div>
                            {formData[item.title].checked && (
                              <div className="ml-6 space-y-2">
                                <input
                                  type="text"
                                  value={formData[item.title].details}
                                  onChange={(e) =>
                                    handleDetailsChange(
                                      item.title,
                                      e.target.value,
                                    )
                                  }
                                  className="block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-2 border"
                                  placeholder={`Details about ${item.title}`}
                                />

                                {(formData[item.title].details ||
                                  formData[item.title].date) && (
                                    <p className="mt-2 text-sm text-gray-500">
                                      Pet is fed with {item.title.toLowerCase()}.
                                      {formData[item.title].details
                                        ? ` (especially with ${formData[item.title].details
                                        })`
                                        : ''}
                                      {formData[item.title].date
                                        ? ` since ${formData[
                                          item.title
                                        ].date.toLocaleDateString()}`
                                        : ''}
                                    </p>
                                  )}
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>

                    {showPatientInfo ? (
                      <div className="bg-white rounded-lg shadow-lg p-6">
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

                        <div className="space-y-6 text-start text-sm">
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
                              Age:   {getPetAge(ownerAndPetData?.petDetails?.dateOfBirth)}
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
                      <div className="p-4">
                        <div className="flex justify-between items-center mb-2">
                          <h2 className="text-md font-bold text-black">
                            Anamnesis Text
                          </h2>
                          <button
                            onClick={togglePatientInfo}
                            className="inline-flex items-center px-3 py-1 bg-secondary2 text-white rounded transition-colors"
                          >
                            <FaUserAlt className="mr-2" />
                            {showPatientInfo
                              ? 'Hide Patient Info'
                              : 'View Patient Info'}
                          </button>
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
                        <div className="h-[300px]">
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
                            className={`h-[100%] rounded-md ${isEditing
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

                {/* Footer Section */}
                <div className="bg-gray-50  px-6 py-4 border-t border-gray-200">
                  <div className="flex justify-between items-center">
                    <div className="flex items-center justify-between bg-gray-100 p-3 rounded-lg text-sm text-gray-700 shadow-sm">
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
                    <div className='flex gap-4'>
                      {/* <button
                        type="button"
                        className="inline-flex justify-center rounded-md border border-transparent bg-gray-500 px-4 py-2 text-sm font-medium text-white hover:bg-gray-700"
                        onClick={() => setStep(2)}
                      >
                        Back
                      </button> */}
                      <button
                        type="button"
                        className="inline-flex items-center justify-center rounded-md border border-gray-300 bg-transparent px-4 py-2 text-sm font-medium text-gray-600 hover:bg-gray-100 hover:text-gray-800 transition duration-150"
                        onClick={handleSkip}
                      >
                        Skip
                      </button>
                      <button
                        type="button"
                        className="inline-flex justify-center rounded border border-transparent bg-secondary px-4 py-2 text-sm font-medium text-white hover:bg-secondary/80"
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

export default AnamnesisProcessTab;
