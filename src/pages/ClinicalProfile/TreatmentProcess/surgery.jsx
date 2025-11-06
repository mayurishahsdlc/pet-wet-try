import React, { useEffect, useState } from 'react';
import { FaCopy, FaPen, FaUserAlt, FaWeight, FaCheck, FaTimes } from 'react-icons/fa';
import { IoMdClose } from 'react-icons/io';
import { toast } from 'react-toastify';
import { apiGET, apiPOST } from '../../../utils/apiHelper';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';
import { Dialog, Transition } from '@headlessui/react';
import backArrow from "../../../images/icon/backarrow.svg"
import dogToothFormula from "../../../images/toothDiagram/dogToothFormula.png"
import catToothFormula from "../../../images/toothDiagram/catToothFormula.png"
import rabbitToothFormula from "../../../images/toothDiagram/rabbitToothFormula.png"
import { ArrowBack } from '@mui/icons-material';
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


const Surgery = ({
  open,
  appointmentId,
  onClose,
  setStep,
  petId,
  ownerId,
  treatmentResponse,
  age,
  breed,
  sex,
  weight,
  hospitalId,
  currentStep = 3,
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
  const [sections, setSections] = useState({
    preConsultation: false,
    surgery: false,
    protocol: false,
  });

  const [editableTreatmentText, setEditableTreatmentText] = useState('');
  const [isEditing, setIsEditing] = useState(true);
  const [showPatientInfo, setShowPatientInfo] = useState(false);
  const [treatmentData, setTreatmentData] = useState(null);
  const [priceRange, setPriceRange] = useState('');

  useEffect(() => {
    const fetchTreatmentData = async () => {
      try {
        const response = await apiGET(
          `/treatment/get-treatment/${appointmentId}`,
        );

        if (response.status) {
          setTreatmentData(response.data.data);
        }
      } catch (error) {
        console.error('Error fetching treatment data', error);
      }
    };

    fetchTreatmentData();
  }, []);

  const [subOptions, setSubOptions] = useState({
    informedExams: false,
    informedRisks: false,
    informedPricing: false,
    informedSober: false,
    petAggressive: false,
    softTissue: false,
    orthopaedic: false,
    tumorSurgery: false,
    dentalSurgery: false,
    dentalXRay: false,
    missingTeeth: false,
    teethExtracted: false,
  });

  const [selectedTeeth, setSelectedTeeth] = useState({
    missingTeeth: [],
    teethExtracted: [],
  });

  const [protocolRows, setProtocolRows] = useState([
    {
      time: '',
      ecgPulse: '',
      respiratoryRate: '',
      oxygenSaturation: '',
      capnography: '',
      temperature: '',
      anaesthesia: '',
    },
  ]);

  const upperRightTeeth = [
    '110',
    '109',
    '108',
    '107',
    '106',
    '105',
    '104',
    '103',
    '102',
    '101',
  ];
  const upperLeftTeeth = [
    '201',
    '202',
    '203',
    '204',
    '205',
    '206',
    '207',
    '208',
    '209',
    '210',
  ];
  const lowerRightTeeth = [
    '410',
    '409',
    '408',
    '407',
    '406',
    '405',
    '404',
    '403',
    '402',
    '401',
  ];
  const lowerLeftTeeth = [
    '310',
    '309',
    '308',
    '307',
    '306',
    '305',
    '304',
    '303',
    '302',
    '301',
  ];

  useEffect(() => {
    setEditableTreatmentText(generateTreatmentText());
  }, [sections, subOptions, selectedTeeth, priceRange, protocolRows]);

  const handleSectionChange = (section) => {
    setSections((prev) => ({
      ...prev,
      [section]: !prev[section],
    }));
  };

  const handleSubOptionChange = (option) => {
    setSubOptions((prev) => ({
      ...prev,
      [option]: !prev[option],
    }));
  };

  const handleToothSelection = (tooth, type) => {
    const updatedTeeth = [...selectedTeeth[type]];
    if (updatedTeeth.includes(tooth)) {
      const index = updatedTeeth.indexOf(tooth);
      updatedTeeth.splice(index, 1);
    } else {
      updatedTeeth.push(tooth);
    }
    setSelectedTeeth((prev) => ({
      ...prev,
      [type]: updatedTeeth,
    }));
  };

  const handleProtocolRowChange = (index, field, value) => {
    const updatedRows = [...protocolRows];
    updatedRows[index][field] = value;
    setProtocolRows(updatedRows);
  };

  const handleAddRow = () => {
    setProtocolRows([
      ...protocolRows,
      {
        time: '',
        ecgPulse: '',
        respiratoryRate: '',
        oxygenSaturation: '',
        capnography: '',
        temperature: '',
        anaesthesia: '',
      },
    ]);
  };

  const togglePatientInfo = () => {
    setShowPatientInfo((prev) => !prev);
  };

  const dentalSurgeryTemplate = `
    <h3>Dental Surgery/Cleaning:</h3>
    <h4>Preoperative Preparation:</h4>
    <ul>
      <li><strong>Clinical Examination:</strong>
        <ul>
          <li>Stable general condition</li>
          <li>Critical general condition</li>
          <li>No abnormalities</li>
          <li>Difficult to breathe</li>
        </ul>
      </li>
      <li><strong>Sedation:</strong>
        <ul>
          <li>Diazepam IV</li>
          <li>Induction of anesthesia with propofol IV</li>
          <li>Maintenance by inhalation anesthesia with isoflurane</li>
        </ul>
      </li>
      <li><strong>Monitoring:</strong>
        <ul>
          <li>ECG</li>
          <li>Pulse oximeter</li>
          <li>Capnography</li>
          <li>Body temperature recording</li>
        </ul>
      </li>
      <li><strong>Personnel:</strong>
        <ul>
          <li>Surgeon/s: (...)</li>
          <li>Assistants: (...)</li>
          <li>Anesthesia protocol assistant: (...)</li>
        </ul>
      </li>
    </ul>
    <h4>Surgical Procedure:</h4>
    <ul>
      <li>Tooth restoration</li>
      <li>Tooth cleaning</li>
      <li>Removal of (...) teeth</li>
      <li>Comment on tooth (...)</li>
      <li>Comment on gum (...)</li>
      <li>Gums were sutured with (...)</li>
    </ul>
    <h4>Postoperative Phase:</h4>
    <ul>
      <li>Monitoring until full awakening</li>
      <li>Partly in the recovery box</li>
      <li>Discharge in an ambulatory and stable condition</li>
    </ul>
    <h4>Post-operative Care:</h4>
    <ul>
      <li>Offer soft food if possible for the first 3 days</li>
      <li>Please do not remove collar for the next 3/5/7/10 days</li>
      <li>Come to the practice for a check-up in 3/5/7/10 days</li>
      <li>A check-up is not necessary</li>
    </ul>
    <h4>Dental X-ray:</h4>
    <ul>
      <li>Dental X-ray is necessary and was proposed/done</li>
    </ul>
  `;

  const generateTreatmentText = () => {
    let htmlContent = '';

    if (sections.preConsultation) {
      htmlContent += '<h2>Surgery Pre-consultation</h2><ul>';
      if (subOptions.informedExams)
        htmlContent += '<li>Customer was informed about further examinations during the anaesthesia</li>';
      if (subOptions.informedRisks)
        htmlContent += '<li>Customer was informed about risks during and after anaesthesia</li>';
      if (subOptions.informedPricing)
        htmlContent += `<li>Customer was informed about pricing: ${priceRange || '(Enter price)'}</li>`;
      if (subOptions.informedSober)
        htmlContent += '<li>Customer was informed to be sober</li>';
      if (subOptions.petAggressive)
        htmlContent += '<li>Pet is aggressive</li>';
      htmlContent += '</ul>';
    }


    // if (sections.preConsultation) {
    //   htmlContent += '<h2>Surgery Pre-consultation</h2><ul>';
    //   if (subOptions.informedExams)
    //     htmlContent += '<li>Informed about further examinations</li>';
    //   if (subOptions.informedRisks)
    //     htmlContent +=
    //       '<li>Informed about risks during and after anaesthesia</li>';
    //   if (subOptions.informedPricing)
    //     htmlContent += '<li>Informed about pricing: (Enter price)</li>';
    //   if (subOptions.informedSober)
    //     htmlContent += '<li>Informed to be sober</li>';
    //   if (subOptions.petAggressive) htmlContent += '<li>Pet is aggressive</li>';
    //   htmlContent += '</ul>';
    // }

    if (sections.surgery) {
      htmlContent += '<h2>Surgery</h2><ul>';
      if (subOptions.softTissue) htmlContent += '<li>Soft tissue surgery</li>';
      if (subOptions.orthopaedic) htmlContent += '<li>Orthopaedic surgery</li>';
      if (subOptions.tumorSurgery) htmlContent += '<li>Tumor surgery</li>';
      if (subOptions.dentalSurgery)
        htmlContent += '<li>Dental surgery/cleaning</li>';
      if (subOptions.dentalXRay)
        htmlContent += '<li>Dental X-Ray necessary</li>';
      htmlContent += '</ul>';
    }

    if (subOptions.missingTeeth && selectedTeeth.missingTeeth.length > 0) {
      htmlContent += `<h2>Missing Teeth / Abnormalities</h2><ul><li>Teeth: ${selectedTeeth.missingTeeth.join(
        ', ',
      )}</li></ul>`;
    }

    if (subOptions.teethExtracted && selectedTeeth.teethExtracted.length > 0) {
      htmlContent += `<h2>Teeth Extracted Today</h2><ul><li>Teeth: ${selectedTeeth.teethExtracted.join(
        ', ',
      )}</li></ul>`;
    }

    if (subOptions.dentalSurgery) {
      htmlContent += dentalSurgeryTemplate;
    }

    if (sections.protocol) {
      htmlContent += '<h2>Surgery Protocol</h2>';
      protocolRows.forEach((row) => {
        if (
          row.time ||
          row.ecgPulse ||
          row.respiratoryRate ||
          row.oxygenSaturation ||
          row.capnography ||
          row.temperature ||
          row.anaesthesia
        ) {
          htmlContent += `
            <ul>
              <li><strong>Time:</strong> ${row.time || ''}</li>
              <li><strong>ECG/Pulse:</strong> ${row.ecgPulse || ''} bpm</li>
              <li><strong>Respiratory Rate:</strong> ${row.respiratoryRate || ''
            } rpm</li>
              <li><strong>Oxygen Saturation:</strong> ${row.oxygenSaturation || ''
            }%</li>
              <li><strong>Capnography:</strong> ${row.capnography || ''}%</li>
              <li><strong>Temperature:</strong> ${row.temperature || ''}°C</li>
              <li><strong>Anaesthesia level:</strong> ${row.anaesthesia || ''
            }%</li>
            </ul>
          `;
        }
      });
    }

    return htmlContent || '<p>No surgery details entered yet.</p>';
  };

  const handleCopy = () => {
    const plainText = editableTreatmentText.replace(/<[^>]*>/g, '');
    navigator.clipboard.writeText(plainText);
    toast.success('Copied to clipboard');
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

  const renderToothSelection = (type, title) => {
    return (
      <div className="mt-4 bg-gray-50 p-3 sm:p-4 rounded-lg">
        <h3 className="text-base sm:text-lg font-semibold mb-3 sm:mb-4 text-center">{title}</h3>

        <div className="mb-4 sm:mb-6">
          <h4 className="text-center font-medium mb-2 sm:mb-3 text-sm sm:text-base">Upper Jaw</h4>
          <div className="flex justify-center">
            <div className="flex flex-col sm:flex-row items-center">
              {/* Upper Right Teeth */}
              <div className="mb-2 sm:mb-0 sm:mr-4">
                <div className="grid grid-cols-5 gap-1 sm:gap-1">
                  {upperRightTeeth.map((tooth) => (
                    <button
                      key={`${type}-${tooth}`}
                      onClick={() => handleToothSelection(tooth, type)}
                      className={`border rounded-md p-1 text-xs flex items-center justify-center h-7 w-7 sm:h-8 sm:w-8 transition-colors ${selectedTeeth[type].includes(tooth)
                        ? 'bg-secondary text-white'
                        : 'bg-white hover:bg-gray-100 active:bg-gray-200'
                        }`}
                    >
                      {tooth}
                    </button>
                  ))}
                </div>
              </div>

              {/* Upper Left Teeth */}
              <div>
                <div className="grid grid-cols-5 gap-1 sm:gap-1">
                  {upperLeftTeeth.map((tooth) => (
                    <button
                      key={`${type}-${tooth}`}
                      onClick={() => handleToothSelection(tooth, type)}
                      className={`border rounded-md p-1 text-xs flex items-center justify-center h-7 w-7 sm:h-8 sm:w-8 transition-colors ${selectedTeeth[type].includes(tooth)
                        ? 'bg-secondary text-white'
                        : 'bg-white hover:bg-gray-100 active:bg-gray-200'
                        }`}
                    >
                      {tooth}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-4 sm:mt-6">
          <div className="flex justify-center">
            <div className="flex flex-col sm:flex-row items-center">
              {/* Lower Right Teeth */}
              <div className="mb-2 sm:mb-0 sm:mr-4">
                <div className="grid grid-cols-5 gap-1 sm:gap-1">
                  {lowerRightTeeth.map((tooth) => (
                    <button
                      key={`${type}-${tooth}`}
                      onClick={() => handleToothSelection(tooth, type)}
                      className={`border rounded-md p-1 text-xs flex items-center justify-center h-7 w-7 sm:h-8 sm:w-8 transition-colors ${selectedTeeth[type].includes(tooth)
                        ? 'bg-secondary text-white'
                        : 'bg-white hover:bg-gray-100 active:bg-gray-200'
                        }`}
                    >
                      {tooth}
                    </button>
                  ))}
                </div>
              </div>

              {/* Lower Left Teeth */}
              <div>
                <div className="grid grid-cols-5 gap-1 sm:gap-1">
                  {lowerLeftTeeth.map((tooth) => (
                    <button
                      key={`${type}-${tooth}`}
                      onClick={() => handleToothSelection(tooth, type)}
                      className={`border rounded-md p-1 text-xs flex items-center justify-center h-7 w-7 sm:h-8 sm:w-8 transition-colors ${selectedTeeth[type].includes(tooth)
                        ? 'bg-secondary text-white'
                        : 'bg-white hover:bg-gray-100 active:bg-gray-200'
                        }`}
                    >
                      {tooth}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="flex justify-center mt-2">
            <h4 className="font-medium text-sm sm:text-base">Lower Jaw</h4>
          </div>
        </div>
      </div>
    );
  };

  const handleSubmit = async () => {
  const payload = {
    surgery: {
      preConsultation: sections.preConsultation
        ? {
          informedExams: subOptions.informedExams,
          informedRisks: subOptions.informedRisks,
          informedPricing: subOptions.informedPricing,
          informedSober: subOptions.informedSober,
          petAggressive: subOptions.petAggressive,
        }
        : null,

      surgeryDetails: sections.surgery
        ? {
          softTissue: subOptions.softTissue,
          orthopaedic: subOptions.orthopaedic,
          tumorSurgery: subOptions.tumorSurgery,
          dentalSurgery: subOptions.dentalSurgery,
          dentalXRay: subOptions.dentalXRay,
          missingTeeth: subOptions.missingTeeth
            ? selectedTeeth.missingTeeth
            : [],
          teethExtracted: subOptions.teethExtracted
            ? selectedTeeth.teethExtracted
            : [],
        }
        : null,

      protocol: sections.protocol
        ? {
          records: protocolRows.filter(
            (row) =>
              row.time ||
              row.ecgPulse ||
              row.respiratoryRate ||
              row.oxygenSaturation ||
              row.capnography ||
              row.temperature ||
              row.anaesthesia,
          ),
        }
        : null,
      note: editableTreatmentText,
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
      toast.success('Surgery details saved successfully');
      setStep('healthRecommendations');
    } else {
      toast.error('Failed to save surgery details');
    }
  } catch (error) {
    console.error('Error:', error);
    toast.error('Failed to save surgery details');
  }
};

  const handleSkip = () => {
    setStep('healthRecommendations');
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
    <Transition appear show={open} as={React.Fragment}>
      <Dialog as="div" className="relative z-50" onClose={onClose}>
        <Transition.Child
          as={React.Fragment}
          enter="ease-out duration-300"
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leave="ease-in duration-200"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <div className="fixed inset-0 bg-black bg-opacity-30" />
        </Transition.Child>

        <div className="fixed inset-0 overflow-y-auto">
          <div className="flex min-h-full items-center justify-center p-4 text-center">
            <Transition.Child
              as={React.Fragment}
              enter="ease-out duration-300"
              enterFrom="opacity-0 scale-95"
              enterTo="opacity-100 scale-100"
              leave="ease-in duration-200"
              leaveFrom="opacity-100 scale-100"
              leaveTo="opacity-0 scale-95"
            >
              <Dialog.Panel className="w-full md:max-w-6xl h-[98vh] transform rounded-lg bg-white text-left align-middle shadow-xl transition-all flex flex-col">
                <Stepper
                  currentStep={currentStep}
                  totalSteps={totalSteps}
                  steps={steps}
                  onStepClick={handleStepClick}
                />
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

                <div className="flex flex-col lg:flex-row gap-6 p-6 flex-grow bg-white lg:overflow-auto">
                  <div className="w-full mt-5 mx-5 lg:w-2/3">
                    <div className="space-y-4 mb-6">
                      <label className="flex items-center space-x-2">
                        <input
                          type="checkbox"
                          checked={sections.preConsultation}
                          onChange={() =>
                            handleSectionChange('preConsultation')
                          }
                          className="h-4 w-4 text-blue-600 rounded"
                        />
                        <span className="text-sm font-medium">
                          Surgery Pre-consultation
                        </span>
                      </label>

                      <label className="flex items-center space-x-2">
                        <input
                          type="checkbox"
                          checked={sections.surgery}
                          onChange={() => handleSectionChange('surgery')}
                          className="h-4 w-4 text-blue-600 rounded"
                        />
                        <span className="text-sm font-medium">Surgery</span>
                      </label>

                      <label className="flex items-center space-x-2">
                        <input
                          type="checkbox"
                          checked={sections.protocol}
                          onChange={() => handleSectionChange('protocol')}
                          className="h-4 w-4 text-blue-600 rounded"
                        />
                        <span className="text-sm font-medium">
                          Surgery Protocol
                        </span>
                      </label>
                    </div>

                    {sections.preConsultation && (
                      <div className="mt-4 space-y-3 sm:space-y-2 px-4 sm:px-6 mb-6">
                        <h3 className="font-medium mb-3 sm:mb-2 text-base sm:text-sm">Pre-consultation Options</h3>
                        {[
                          { id: 'informedExams', label: 'Informed about further examinations' },
                          { id: 'informedRisks', label: 'Informed about risks during and after anaesthesia' },
                          { id: 'informedPricing', label: 'Informed about pricing' },
                          { id: 'informedSober', label: 'Informed to be sober' },
                          { id: 'petAggressive', label: 'Pet is aggressive' },
                        ].map((option) => (
                          <div key={option.id} className="space-y-2">
                            {/* Main checkbox and label row */}
                            <div className="flex items-start sm:items-center space-x-3 sm:space-x-2">
                              <input
                                type="checkbox"
                                checked={subOptions[option.id]}
                                onChange={() => handleSubOptionChange(option.id)}
                                className="h-4 w-4 text-blue-600 rounded mt-0.5 sm:mt-0 flex-shrink-0"
                              />
                              <span className="text-sm leading-relaxed flex-grow">{option.label}</span>
                            </div>

                            {/* Price input field conditionally shown - now on separate line on mobile */}
                            {option.id === 'informedPricing' && subOptions.informedPricing && (
                              <div className="ml-7 sm:ml-0 sm:inline-block">
                                <input
                                  type="text"
                                  value={priceRange}
                                  onChange={(e) => setPriceRange(e.target.value)}
                                  placeholder="Enter price range"
                                  className="w-full sm:w-auto sm:ml-2 border p-2 sm:p-1 rounded text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                />
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    )}

                    {sections.surgery && (
                      <div className="mt-4 space-y-2 pl-6 mb-6">
                        <h3 className="font-medium mb-2">Surgery Options</h3>
                        {[
                          {
                            id: 'softTissue',
                            label: 'Soft tissue surgery',
                          },
                          {
                            id: 'orthopaedic',
                            label: 'Orthopaedic surgery',
                          },
                          { id: 'tumorSurgery', label: 'Tumor surgery' },
                          {
                            id: 'dentalSurgery',
                            label: 'Dental surgery/cleaning',
                          },
                        ].map((option) => (
                          <label
                            key={option.id}
                            className="flex items-center space-x-2"
                          >
                            <input
                              type="checkbox"
                              checked={subOptions[option.id]}
                              onChange={() => handleSubOptionChange(option.id)}
                              className="h-4 w-4 text-blue-600 rounded"
                            />
                            <span className="text-sm">{option.label}</span>
                          </label>
                        ))}

                        {subOptions.dentalSurgery && (
                          <div className="mt-3 space-y-2 pl-4">
                            <label className="flex items-center space-x-2">
                              <input
                                type="checkbox"
                                checked={subOptions.dentalXRay}
                                onChange={() =>
                                  handleSubOptionChange('dentalXRay')
                                }
                                className="h-4 w-4 text-blue-600 rounded"
                              />
                              <span className="text-sm">
                                Dental X-Ray necessary
                              </span>
                            </label>

                            <label className="flex items-center space-x-2">
                              <input
                                type="checkbox"
                                checked={subOptions.missingTeeth}
                                onChange={() =>
                                  handleSubOptionChange('missingTeeth')
                                }
                                className="h-4 w-4 text-blue-600 rounded"
                              />
                              <span className="text-sm">
                                Missing Teeth / Abnormalities
                              </span>
                            </label>

                            <label className="flex items-center space-x-2">
                              <input
                                type="checkbox"
                                checked={subOptions.teethExtracted}
                                onChange={() =>
                                  handleSubOptionChange('teethExtracted')
                                }
                                className="h-4 w-4 text-blue-600 rounded"
                              />
                              <span className="text-sm">
                                Teeth Extracted Today
                              </span>
                            </label>
                          </div>
                        )}
                      </div>
                    )}

                    {
                      (subOptions.missingTeeth || subOptions.teethExtracted) &&
                      <>
                        {treatmentData?.petDetails?.petType === "Dog" &&
                          <div className="flex justify-center">
                            <img src={dogToothFormula} alt="dogToothFormula" />
                          </div>}
                        {treatmentData?.petDetails?.petType === "Cat" &&
                          <div className="flex justify-center">
                            <img src={catToothFormula} alt="catToothFormula" />
                          </div>}
                        {treatmentData?.petDetails?.petType === "Rabbit" &&
                          <div className="flex justify-center">
                            <img src={rabbitToothFormula} alt="rabbitToothFormula" />
                          </div>}
                      </>
                    }

                    {subOptions.missingTeeth &&
                      renderToothSelection(
                        'missingTeeth',
                        'Missing Teeth / Abnormalities',
                      )}
                    {subOptions.teethExtracted &&
                      renderToothSelection(
                        'teethExtracted',
                        'Teeth Extracted Today',
                      )}

                    {sections.protocol && (
                      <div className="mt-6">
                        <h3 className="text-base sm:text-lg font-semibold mb-3">
                          Surgery Protocol
                        </h3>

                        {/* Mobile Card View */}
                        <div className="block sm:hidden">
                          <div className="space-y-4">
                            {protocolRows.map((row, index) => (
                              <div key={index} className="bg-white border rounded-lg p-3 shadow-sm">
                                <div className="text-xs font-semibold text-gray-600 mb-2">Entry #{index + 1}</div>

                                <div className="space-y-3">
                                  <div>
                                    <label className="block text-xs font-medium text-gray-700 mb-1">Time</label>
                                    <input
                                      type="datetime-local"
                                      value={row.time}
                                      onChange={(e) => handleProtocolRowChange(index, 'time', e.target.value)}
                                      className="border w-full p-2 text-sm focus:ring-2 focus:ring-blue-200 focus:outline-none rounded"
                                    />
                                  </div>

                                  <div>
                                    <label className="block text-xs font-medium text-gray-700 mb-1">ECG/Pulse (bpm)</label>
                                    <input
                                      type="text"
                                      value={row.ecgPulse || ''}
                                      onChange={(e) => handleProtocolRowChange(index, 'ecgPulse', e.target.value)}
                                      className="border w-full p-2 text-sm focus:ring-2 focus:ring-blue-200 focus:outline-none rounded"
                                    />
                                  </div>

                                  <div>
                                    <label className="block text-xs font-medium text-gray-700 mb-1">Respiratory Rate (rpm)</label>
                                    <input
                                      type="text"
                                      value={row.respiratoryRate || ''}
                                      onChange={(e) => handleProtocolRowChange(index, 'respiratoryRate', e.target.value)}
                                      className="border w-full p-2 text-sm focus:ring-2 focus:ring-blue-200 focus:outline-none rounded"
                                    />
                                  </div>

                                  <div>
                                    <label className="block text-xs font-medium text-gray-700 mb-1">Oxygen Saturation (%)</label>
                                    <input
                                      type="text"
                                      value={row.oxygenSaturation || ''}
                                      onChange={(e) => handleProtocolRowChange(index, 'oxygenSaturation', e.target.value)}
                                      className="border w-full p-2 text-sm focus:ring-2 focus:ring-blue-200 focus:outline-none rounded"
                                    />
                                  </div>

                                  <div>
                                    <label className="block text-xs font-medium text-gray-700 mb-1">Capnography (%)</label>
                                    <input
                                      type="text"
                                      value={row.capnography || ''}
                                      onChange={(e) => handleProtocolRowChange(index, 'capnography', e.target.value)}
                                      className="border w-full p-2 text-sm focus:ring-2 focus:ring-blue-200 focus:outline-none rounded"
                                    />
                                  </div>

                                  <div>
                                    <label className="block text-xs font-medium text-gray-700 mb-1">Temperature (°C)</label>
                                    <input
                                      type="text"
                                      value={row.temperature || ''}
                                      onChange={(e) => handleProtocolRowChange(index, 'temperature', e.target.value)}
                                      className="border w-full p-2 text-sm focus:ring-2 focus:ring-blue-200 focus:outline-none rounded"
                                    />
                                  </div>

                                  <div>
                                    <label className="block text-xs font-medium text-gray-700 mb-1">Anaesthesia (level %)</label>
                                    <input
                                      type="text"
                                      value={row.anaesthesia || ''}
                                      onChange={(e) => handleProtocolRowChange(index, 'anaesthesia', e.target.value)}
                                      className="border w-full p-2 text-sm focus:ring-2 focus:ring-blue-200 focus:outline-none rounded"
                                    />
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Desktop/Tablet Table View */}
                        <div className="hidden sm:block">
                          <div className="overflow-x-auto">
                            <table className="w-full border-collapse min-w-[800px]">
                              <thead>
                                <tr className="bg-gray-100">
                                  <th className="border px-2 md:px-3 py-2 text-xs md:text-sm font-semibold text-gray-700">
                                    Time
                                  </th>
                                  <th className="border px-2 md:px-3 py-2 text-xs md:text-sm font-semibold text-gray-700">
                                    ECG/Pulse (bpm)
                                  </th>
                                  <th className="border px-2 md:px-3 py-2 text-xs md:text-sm font-semibold text-gray-700">
                                    Respiratory Rate (rpm)
                                  </th>
                                  <th className="border px-2 md:px-3 py-2 text-xs md:text-sm font-semibold text-gray-700">
                                    Oxygen Saturation (%)
                                  </th>
                                  <th className="border px-2 md:px-3 py-2 text-xs md:text-sm font-semibold text-gray-700">
                                    Capnography (%)
                                  </th>
                                  <th className="border px-2 md:px-3 py-2 text-xs md:text-sm font-semibold text-gray-700">
                                    Temperature (°C)
                                  </th>
                                  <th className="border px-2 md:px-3 py-2 text-xs md:text-sm font-semibold text-gray-700">
                                    Anaesthesia (level %)
                                  </th>
                                </tr>
                              </thead>
                              <tbody>
                                {protocolRows.map((row, index) => (
                                  <tr
                                    key={index}
                                    className="border-b hover:bg-gray-50"
                                  >
                                    {Object.keys(row).map((field) => (
                                      <td key={field} className="p-1">
                                        {field === 'time' ? (
                                          <input
                                            type="datetime-local"
                                            value={row[field]}
                                            onChange={(e) =>
                                              handleProtocolRowChange(
                                                index,
                                                field,
                                                e.target.value,
                                              )
                                            }
                                            className="border w-full p-1 text-xs md:text-sm focus:ring-2 focus:ring-blue-200 focus:outline-none rounded min-w-[140px]"
                                          />
                                        ) : (
                                          <input
                                            type="text"
                                            value={row[field]}
                                            onChange={(e) =>
                                              handleProtocolRowChange(
                                                index,
                                                field,
                                                e.target.value,
                                              )
                                            }
                                            className="border w-full p-1 text-xs md:text-sm focus:ring-2 focus:ring-blue-200 focus:outline-none rounded min-w-[80px]"
                                          />
                                        )}
                                      </td>
                                    ))}
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        </div>

                        <button
                          onClick={handleAddRow}
                          className="mt-4 bg-secondary p-2 rounded-md text-white text-sm md:text-base hover:bg-secondary/80 w-full sm:w-auto"
                        >
                          + Add Row
                        </button>
                      </div>
                    )}
                  </div>

                  <div className="p-2 flex flex-col h-full">
                    {showPatientInfo ? (
                      <div className="hidden lg:block bg-white rounded-lg shadow-lg p-6">
                        <div className="flex justify-between items-center mb-4">
                          <h1 className="text-black  font-semibold">
                            Base Info
                          </h1>
                          <button
                            onClick={togglePatientInfo}
                            className="text-gray-500 hover:text-gray-700 focus:outline-none"
                          >
                            <IoMdClose className="h-5 w-5" />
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
                      <>
                        <div className="flex justify-between items-center mb-4">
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
                            {/* <button
                              onClick={() => setIsEditing(!isEditing)}
                              className="text-gray-500 hover:text-gray-700 flex items-center gap-1 text-sm p-1"
                              title={
                                isEditing ? 'Lock Editing' : 'Enable Editing'
                              }
                            >
                              <FaPen size={14} />
                            </button> */}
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

                        <div className="bg-white rounded flex-1 flex flex-col">
                          <div className="sm:h-[300px]">
                            <ReactQuill
                              value={editableTreatmentText}
                              onChange={setEditableTreatmentText}
                              modules={modules}
                              formats={formats}
                              readOnly={!isEditing}
                              className={`sm:h-[100%] border-0 ${isEditing ? 'bg-white' : 'bg-gray-100'
                                }`}
                              theme="snow"
                            />
                          </div>
                        </div>
                      </>
                    )}
                  </div>
                </div>

                <div className="bg-gray-50 px-3 sm:px-6 py-3 sm:py-4 border-t border-gray-200">
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 sm:gap-0">
                    <div className="hidden lg:flex items-center justify-between bg-gray-100 p-2 sm:p-3 rounded-lg text-xs sm:text-sm text-gray-700 shadow-sm w-full sm:w-auto">
                      {/* Previous Step */}
                      {/* <div className="flex items-center gap-2">
                        <div className='flex gap-2 cursor-pointer' onClick={() => setStep('regularAppointment')}>
                          <ArrowBack fontSize="small" className="text-gray-500" />
                          <span className="text-gray-500">Previous</span>
                        </div>
                        <span className="font-medium text-gray-800">Medication Plan (Treatment Process)</span>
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
                        onClick={() => setStep('regularAppointment')}
                        className="inline-flex justify-center rounded-md border border-transparent bg-gray-500 px-4 py-2 text-sm font-medium text-white hover:bg-gray-700"
                      >
                        Back
                      </button> */}
                          <button
                            onClick={handleSubmit}
                            className="inline-flex justify-center rounded border border-transparent bg-secondary px-3 sm:px-4 py-2 text-xs sm:text-sm font-medium text-white hover:bg-secondary/80 order-1 sm:order-2"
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

export default Surgery;
