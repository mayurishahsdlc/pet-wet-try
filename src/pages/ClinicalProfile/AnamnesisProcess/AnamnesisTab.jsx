import React, { useState, Fragment, useEffect } from 'react';
import { Dialog, Transition } from '@headlessui/react';
import { TbRulerMeasure } from 'react-icons/tb';
import DatePicker from 'react-datepicker';
import { ArrowForward } from '@mui/icons-material';
import {
  FaCalendarAlt,
  FaTimes,
  FaCopy,
  FaPen,
  FaUserAlt,
  FaWeight,
  FaCheck,
} from 'react-icons/fa';
import 'react-datepicker/dist/react-datepicker.css';
import { toast } from 'react-toastify';
import { apiGET, apiPOST } from '../../../utils/apiHelper';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';
import { addYears } from 'date-fns';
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

const AnamnesisTab = ({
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
  vetId,
  hospitalId,
  currentStep = 1,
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
  console.log(treatmentData?.feeding);

  const [formData, setFormData] = useState({
    Vaccination: { check: false, product: '', date: null },
    'Nail Clipping': { check: false, product: '' },
    'Anal Glands': { check: false, product: '' },
    Deworming: { check: false, product: '', months: '', type: 'Therapeutical' },
    Ectoparasites: { check: false, product: '', months: '', type: 'Therapeutical' },
    'Outdoor Cat': { check: false },
  });

  useEffect(() => {
    const fetchTreatmentData = async () => {
      try {
        const response = await apiGET(`/treatment/get-treatment/${appointmentId}`);
        if (response.status) {
          const data = response.data.data;
          setTreatmentData(data);

          const p = data?.prophylaxis;
          if (p) {
            setFormData({
              Vaccination: {
                check: p.vaccination?.performed ?? false,
                product: '',
                date: p.vaccination?.nextDate ? new Date(p.vaccination.nextDate) : null,
              },
              'Nail Clipping': {
                check: !!p.nailClipping?.product,
                product: p.nailClipping?.product ?? '',
              },
              'Anal Glands': {
                check: !!p.analGlands?.product,
                product: p.analGlands?.product ?? '',
              },
              Deworming: {
                check: p.deworming?.performed ?? false,
                product: '',
                months: p.deworming?.monthsAgo ?? '',
                type: p.deworming?.type ?? 'Therapeutical',
              },
              Ectoparasites: {
                check: p.ectoparasites?.performed ?? false,
                product: '',
                months: p.ectoparasites?.monthsAgo ?? '',
                type: p.ectoparasites?.type ?? 'Therapeutical',
              },
              'Outdoor Cat': {
                check: p.outdoorCat ?? false,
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
    {
      id: 1,
      title: 'Vaccination',
      subText: 'Vaccination Today',
      check: true,
      date: true,
      type: false,
    },
    {
      id: 2,
      title: 'Nail Clipping',
      subText: 'Nail Clipping Today',
      check: true,
      date: false,
      type: false,
    },
    {
      id: 3,
      title: 'Anal Glands',
      subText: 'Anal glands emptying today',
      check: true,
      date: false,
      type: false,
    },
    {
      id: 4,
      title: 'Deworming',
      subText: 'Therapeutic deworming',
      check: true,
      date: false,
      type: false,
      months: true,
    },
    {
      id: 5,
      title: 'Ectoparasites',
      subText: 'Therapeutic ectoparasite treatment',
      check: true,
      date: false,
      type: false,
      months: true,
    },
    {
      id: 6,
      title: 'Outdoor Patient',
      subText: 'Outdoor patient?',
      check: true,
      date: false,
      type: false,
    },
  ];

  useEffect(() => {
    const bulletPoints = [];

    if (formData.Vaccination.check) {
      let point = `Vaccination (with ${formData.Vaccination.product || 'buddy'
        }) "necessary"`;
      if (formData.Vaccination.date) {
        point += ` Next vaccination should take place on ${formData.Vaccination.date.toLocaleDateString()}.`;
      }
      bulletPoints.push(point);
    } else {
      bulletPoints.push(`Vaccination "not necessary"`);
    }

    if (formData.Deworming.check) {
      let point = `${formData.Deworming.type} deworming "necessary"`;
      if (formData.Deworming.months && formData.Deworming.months !== '') {
        point += ` Last deworming took place ${formData.Deworming.months} months ago.`;
      }
      bulletPoints.push(point);
    } else {
      bulletPoints.push(`Deworming "not necessary"`);
    }

    if (formData.Ectoparasites.check) {
      let point = `${formData.Ectoparasites.type} ectoparasite treatment "necessary"`;
      if (formData.Ectoparasites.months && formData.Ectoparasites.months !== '') {
        point += ` Last ectoparasite treatment took place ${formData.Ectoparasites.months} months ago.`;
      }
      bulletPoints.push(point);
    } else {
      bulletPoints.push(`Ectoparasite treatment "not necessary"`);
    }

    bulletPoints.push(
      `Nail clipping ${formData['Nail Clipping'].check ? '"necessary"' : '"not necessary"'
      } today.`,
    );

    bulletPoints.push(
      `Anal glands treatment ${formData['Anal Glands'].check ? '"necessary"' : '"not necessary"'
      } today.`,
    );

    bulletPoints.push(
      `Patient is ${formData['Outdoor Cat'].check ? 'an outdoor ' : 'not an outdoor'
      }`,
    );

    const generatedText = bulletPoints.join(".<br/><br/>")
    setEditorContent(generatedText)
  }, [formData])

  const handleChange = (title, field, value) => {
    console.log(`Updating ${title} - ${field}: ${value}`); 
    setFormData({
      ...formData,
      [title]: { ...formData[title], [field]: value },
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

  const toggleEditMode = () => {
    setIsEditing((prev) => !prev);
  };

  const togglePatientInfo = () => {
    setShowPatientInfo((prev) => !prev);
  };

  const treatmentExists = treatmentData?._id;

  const handleSubmit = async () => {
    const payload = {
      appointmentId,
      petId,
      ownerId,
      vetId,
      prophylaxis: {
        vaccination: {
          performed: formData.Vaccination.check,
          nextDate: formData.Vaccination.date
            ? formData.Vaccination.date.toISOString()
            : null,
        },
        nailClipping: {
          product: formData['Nail Clipping'].product,
        },
        analGlands: {
          product: formData['Anal Glands'].product,
        },
        deworming: {
          performed: formData.Deworming.check,
          type: formData.Deworming.type,
          monthsAgo: formData.Deworming.months ? parseInt(formData.Deworming.months) : null,
        },
        ectoparasites: {
          performed: formData.Ectoparasites.check,
          type: formData.Ectoparasites.type,
          monthsAgo: formData.Ectoparasites.months ? parseInt(formData.Ectoparasites.months) : null,
        },
        outdoorCat: formData['Outdoor Cat'].check,
        notes: editorContent,
      },
    };
    const updatepayload = {
      prophylaxis: {
        vaccination: {
          performed: formData.Vaccination.check,
          nextDate: formData.Vaccination.date
            ? formData.Vaccination.date.toISOString()
            : null,
        },
        nailClipping: {
          product: formData['Nail Clipping'].product,
        },
        analGlands: {
          product: formData['Anal Glands'].product,
        },
        deworming: {
          performed: formData.Deworming.check,
          type: formData.Deworming.type,
          monthsAgo: formData.Deworming.months,
        },
        ectoparasites: {
          performed: formData.Ectoparasites.check,
          type: formData.Ectoparasites.type,
          monthsAgo: formData.Ectoparasites.months,
        },
        outdoorCat: formData['Outdoor Cat'].check,
        notes: editorContent,
      },
    };
    try {
      let response;
      if (treatmentExists) {
        response = await apiPOST(
          `/treatment/update-treatment/${appointmentId}`,
          updatepayload,
        );
        if (response.status === 200) {
          toast.success('Treatment updated successfully');
          setStep(3);
        }
      } else {
        response = await apiPOST('/treatment/create-treatment', payload);
        if (response.status === 201) {
          toast.success('Treatment saved successfully');
          setStep(3);
        }
      }
    } catch (error) {
      console.error('Error:', error);
      toast.error('Failed to save treatment');
    }
  };

  const handleSkip = () => {
    setStep(3);
  }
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
              <Dialog.Panel className="w-full md:max-w-6xl  transform bg-white shadow-xl transition-all max-h-[98vh] flex flex-col">
                <Stepper
                  currentStep={currentStep}
                  totalSteps={totalSteps}
                  steps={steps}
                />
                <div className="bg-gray-50 px-6 py-4 border-b border-gray-200">
                  <div className="flex  justify-between">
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


                    <div className="relative">
                      <button
                        onClick={onClose}
                        className="absolute top-0 text-gray-500 hover:text-gray-700 focus:outline-none"
                      >
                        <FaTimes className="" />
                      </button>
                      <h3 className="font-bold border-b mb-2"></h3>
                    </div>

                  </div>
                </div>

                <div className="px-6 py-4 overflow-y-auto flex-1">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="p-4 rounded-lg">
                      <div className="space-y-4">
                        {list.map((item) => (
                          <div key={item.id} className="space-y-2">
                            <div className="flex mr-10">
                              <div className="bg-[#0BD7EC] text-white text-xs py-1 rounded w-28 text-center">
                                {item.title}
                              </div>
                              <div className="text-xs ml-4 font-medium text-start flex-1">
                                {item.subText}
                              </div>
                            </div>

                            {item.check && (
                              <div className="flex items-center space-x-4 ml-32">
                                <label className="flex items-center space-x-1">
                                  <input
                                    type="radio"
                                    checked={formData[item.title]?.check}
                                    onChange={() =>
                                      handleChange(item.title, 'check', true)
                                    }
                                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                                  />
                                  <span className="text-sm">Yes</span>
                                </label>
                                <label className="flex items-center space-x-1">
                                  <input
                                    type="radio"
                                    checked={!formData[item.title]?.check}
                                    onChange={() =>
                                      handleChange(item.title, 'check', false)
                                    }
                                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                                  />
                                  <span className="text-sm">No</span>
                                </label>
                              </div>
                            )}

                            {item.date && (
                              <div className="flex items-center mt-2">
                                <div className="w-full">
                                  <span className="text-sm mr-15 font-medium">
                                    Next Vaccination date
                                  </span>

                                  <div className="relative w-full mt-1">
                                    <div className="absolute inset-y-0 left-25 flex items-center pl-3 pointer-events-none z-10">
                                      <FaCalendarAlt className="text-gray-400" />
                                    </div>

                                    <DatePicker
                                      selected={formData[item.title]?.date}
                                      onChange={(date) => handleChange(item.title, "date", date)}
                                      className="block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-2 pl-10 border"
                                      dateFormat="yyyy-MM-dd"
                                      placeholderText="Select date"

                                      customInputRef="manual"
                                      isClearable
                                      todayButton="Today"
                                      showPopperArrow={false}
                                      popperPlacement="bottom-start"

                                      calendarContainer={({ children }) => (
                                        <div className="bg-white border border-gray-200 rounded p-2">
                                          <div
                                            onClick={() =>
                                              handleChange(item.title, "date", addYears(new Date(), 1))
                                            }
                                            className="text-sm text-secondary2 hover:underline cursor-pointer mb-2"
                                          >
                                            Select the same day next year
                                          </div>
                                          {children}
                                        </div>
                                      )}
                                    />
                                  </div>
                                </div>
                              </div>
                            )}

                            {item.months && (
                              <div className="flex items-center ml-32 mt-2">
                                <label className="text-sm mr-2">
                                  Months ago:
                                </label>
                                <input
                                  type="number"
                                  min="0"
                                  value={formData[item.title]?.months || ''}
                                  onChange={(e) => {
                                    const value = e.target.value;
                                    // Only allow numbers and empty string
                                    if (value === '' || /^\d+$/.test(value)) {
                                      handleChange(
                                        item.title,
                                        'months',
                                        value,
                                      );
                                    }
                                  }}
                                  className="block w-16 rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-2 border"
                                  placeholder="0"
                                />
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
                        <div className="flex-grow">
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
                            className={`h-[300px] rounded-md ${isEditing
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

                <div className="bg-gray-50 px-6 py-4 border-t border-gray-200">
                  <div className="flex justify-between items-center">
                    <div className="flex items-center justify-between bg-gray-100 p-3 rounded-lg text-sm text-gray-700 shadow-sm">
                      {/* Next Step */}
                      {/* <div className="flex items-center gap-2">
                        <span className="font-medium text-gray-800">Anamnesis Process (Feeding)</span>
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
                        onClick={() => setStep(1)}
                      >
                        Back
                      </button> */}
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

export default AnamnesisTab;
