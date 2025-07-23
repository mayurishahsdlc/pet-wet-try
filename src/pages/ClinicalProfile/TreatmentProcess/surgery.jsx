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

const Surgery = ({
  open,
  appointmentId,
  onClose,
  setStep,
  petId,
  ownerId,
  age,
  breed,
  sex,
  weight,
  hospitalId,
  currentStep = 3,
  totalSteps = 3,
}) => {
  const steps = [
    'Medication Plan',
    'Regular Treatment Reminder',
    'Surgery',
    'HealthRecommendations',
  ];
console.log(appointmentId);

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
      <div className="mt-4 bg-gray-50 p-4 rounded-lg">
        <h3 className="text-lg font-semibold mb-4 text-center">{title}</h3>
        <div className="mb-6">
          <h4 className="text-center font-medium mb-3">Upper Jaw</h4>
          <div className="flex justify-center">
            <div className="mr-4">
              <div className="grid grid-cols-5 gap-1 mb-2">
                {upperRightTeeth.map((tooth) => (
                  <button
                    key={`${type}-${tooth}`}
                    onClick={() => handleToothSelection(tooth, type)}
                    className={`border rounded-md p-1 text-xs flex items-center justify-center h-8 w-8 ${selectedTeeth[type].includes(tooth)
                      ? 'bg-secondary text-white'
                      : 'bg-white hover:bg-gray-100'
                      }`}
                  >
                    {tooth}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="grid grid-cols-5 gap-1 mb-2">
                {upperLeftTeeth.map((tooth) => (
                  <button
                    key={`${type}-${tooth}`}
                    onClick={() => handleToothSelection(tooth, type)}
                    className={`border rounded-md p-1 text-xs flex items-center justify-center h-8 w-8 ${selectedTeeth[type].includes(tooth)
                      ? 'bg-secondary text-white'
                      : 'bg-white hover:bg-gray-100'
                      }`}
                  >
                    {tooth}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6">
          <div className="flex justify-center">
            <div className="mr-4">
              <div className="grid grid-cols-5 gap-1 mb-2">
                {lowerRightTeeth.map((tooth) => (
                  <button
                    key={`${type}-${tooth}`}
                    onClick={() => handleToothSelection(tooth, type)}
                    className={`border rounded-md p-1 text-xs flex items-center justify-center h-8 w-8 ${selectedTeeth[type].includes(tooth)
                      ? 'bg-secondary text-white'
                      : 'bg-white hover:bg-gray-100'
                      }`}
                  >
                    {tooth}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="grid grid-cols-5 gap-1 mb-2">
                {lowerLeftTeeth.map((tooth) => (
                  <button
                    key={`${type}-${tooth}`}
                    onClick={() => handleToothSelection(tooth, type)}
                    className={`border rounded-md p-1 text-xs flex items-center justify-center h-8 w-8 ${selectedTeeth[type].includes(tooth)
                      ? 'bg-secondary text-white'
                      : 'bg-white hover:bg-gray-100'
                      }`}
                  >
                    {tooth}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="flex justify-center mt-2">
            <h4 className="font-medium">Lower Jaw</h4>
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
    };

    try {
      const response = await apiPOST(
        `/treatment/update-treatment/${appointmentId}`,
        payload,
      );

      if (response.status === 200) {
        toast.success('Surgery details saved successfully');
        setStep('treatmentPopup');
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
                />
                <div className="relative bg-gray-100">
                  <div className="flex justify-between items-center px-6 py-4 border-b">
                    <span onClick={() => setStep("treatmentPopup")}>
                      <img src={backArrow} alt="backArrow" className='w-5 cursor-pointer' />
                    </span>

                    <Dialog.Title
                      as="h2"
                      className="text-2xl text-center font-bold text-gray-800"
                    >
                      Treatment Process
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
                    <button onClick={onClose} className="text-gray-500 hover:text-gray-700 focus:outline-none">
                      <FaTimes className="h-5 w-5" />
                    </button>
                  </div>
                </div>

                <div className="flex flex-col lg:flex-row gap-6 p-6 flex-grow overflow-auto">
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
                      <div className="mt-4 space-y-2 pl-6 mb-6">
                        <h3 className="font-medium mb-2">Pre-consultation Options</h3>
                        {[
                          { id: 'informedExams', label: 'Informed about further examinations' },
                          { id: 'informedRisks', label: 'Informed about risks during and after anaesthesia' },
                          { id: 'informedPricing', label: 'Informed about pricing' },
                          { id: 'informedSober', label: 'Informed to be sober' },
                          { id: 'petAggressive', label: 'Pet is aggressive' },
                        ].map((option) => (
                          <div key={option.id} className="flex items-center space-x-2">
                            <input
                              type="checkbox"
                              checked={subOptions[option.id]}
                              onChange={() => handleSubOptionChange(option.id)}
                              className="h-4 w-4 text-blue-600 rounded"
                            />
                            <span className="text-sm">{option.label}</span>

                            {/* Price input field conditionally shown */}
                            {option.id === 'informedPricing' && subOptions.informedPricing && (
                              <input
                                type="text"
                                value={priceRange}
                                onChange={(e) => setPriceRange(e.target.value)}
                                placeholder="Enter price range"
                                className="ml-2 border p-1 rounded text-sm"
                              />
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
                        <h3 className="text-lg font-semibold mb-3">
                          Surgery Protocol
                        </h3>
                        <div className="overflow-x-auto">
                          <table className="w-full border-collapse">
                            <thead>
                              <tr className="bg-gray-100">
                                <th className="border px-3 py-2 text-sm font-semibold text-gray-700">
                                  Time
                                </th>
                                <th className="border px-3 py-2 text-sm font-semibold text-gray-700">
                                  ECG/Pulse (bpm)
                                </th>
                                <th className="border px-3 py-2 text-sm font-semibold text-gray-700">
                                  Respiratory Rate (rpm)
                                </th>
                                <th className="border px-3 py-2 text-sm font-semibold text-gray-700">
                                  Oxygen Saturation (%)
                                </th>
                                <th className="border px-3 py-2 text-sm font-semibold text-gray-700">
                                  Capnography (%)
                                </th>
                                <th className="border px-3 py-2 text-sm font-semibold text-gray-700">
                                  Temperature (°C)
                                </th>
                                <th className="border px-3 py-2 text-sm font-semibold text-gray-700">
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
                                          className="border w-full p-1 text-sm focus:ring-2 focus:ring-blue-200 focus:outline-none rounded"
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
                                          className="border w-full p-1 text-sm focus:ring-2 focus:ring-blue-200 focus:outline-none rounded"
                                        />
                                      )}
                                    </td>
                                  ))}
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                        <button
                          onClick={handleAddRow}
                          className="mt-4 bg-secondary p-2 rounded-md text-white text-md hover:bg-secondary/80"
                        >
                          + Add Row
                        </button>
                      </div>
                    )}
                  </div>

                  <div className="p-2 flex flex-col h-full">
                    {showPatientInfo ? (
                      <div className="bg-white rounded-lg shadow-lg w-95 p-5 h-full overflow-y-auto">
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
                            className="inline-flex items-center px-3 py-1 bg-secondary2 text-white rounded "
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
                            </button>
                          </div>
                        </div>

                        <div className="bg-white rounded flex-1 flex flex-col">
                          <div className="h-[300px]">
                            <ReactQuill
                              value={editableTreatmentText}
                              onChange={setEditableTreatmentText}
                              modules={modules}
                              formats={formats}
                              readOnly={!isEditing}
                              className={`h-[100%] border-0 ${isEditing ? 'bg-white' : 'bg-gray-100'
                                }`}
                              theme="snow"
                            />
                          </div>
                        </div>
                      </>
                    )}
                  </div>
                </div>

                <div className="w-full border-t bg-gray-100 p-6 mt-auto">
                  <div className="flex justify-between items-center">
                    <div className="flex items-center justify-between bg-gray-100 p-3 rounded-lg text-sm text-gray-700 shadow-sm">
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
                        <div className='flex gap-4'>
                          <button
                            type="button"
                            className="inline-flex items-center justify-center rounded-md border border-gray-300 bg-transparent px-4 py-2 text-sm font-medium text-gray-600 hover:bg-gray-100 hover:text-gray-800 transition duration-150"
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
                            className="inline-flex justify-center rounded border border-transparent bg-secondary px-4 py-2 text-sm font-medium text-white hover:bg-secondary/80"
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

export default Surgery;
