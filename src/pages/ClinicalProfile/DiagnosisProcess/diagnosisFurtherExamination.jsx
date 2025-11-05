import { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import { apiGET, apiPOST } from '../../../utils/apiHelper';
import { FaCopy, FaWeight } from 'react-icons/fa';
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

const DiagnosisFurtherExamination = ({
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
  currentStep = 2,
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

  const [selectedItems, setSelectedItems] = useState({
    "Imaging diagnostics": [],
    Laboratory: [],
    "Special examination": [],
  })

  const [showPatientInfo, setShowPatientInfo] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const togglePatientInfo = () => {
    setShowPatientInfo((prev) => !prev)
  }

  const [tableData, setTableData] = useState([
    {
      time: "18:00 / 02.2025",
      medicine: "",
      temp: "",
      pulse: "",
      resp: "",
      feed: "",
      urine: "",
      faeces: "",
      doctor: "",
    },
    {
      time: "20:00 / 03.2025",
      medicine: "",
      temp: "",
      pulse: "",
      resp: "",
      feed: "",
      urine: "",
      faeces: "",
      doctor: "",
    },
  ])

  const [searchTerms, setSearchTerms] = useState({
    "Imaging diagnostics": "",
    Laboratory: "",
    "Special examination": "",
  })

  const [showOtherInput, setShowOtherInput] = useState({
    "Imaging diagnostics": false,
    Laboratory: false,
    "Special examination": false,
  })

  const [otherInputValues, setOtherInputValues] = useState({
    "Imaging diagnostics": "",
    Laboratory: "",
    "Special examination": "",
  })

  const buttonGroups = {
    "Imaging diagnostics": [
      // Endoscopy
      "Urethroscopy",
      "Bronchoscopy",
      "Rhinoscopy",
      "Colonoscopy",
      "Arthroscopy",
      "Gastroscopy",
      // X-Ray
      "X-Ray: Thorax",
      "X-Ray: Abdomen",
      "X-Ray: Dental",
      "X-Ray: Spine",
      "X-Ray: Limbs",
      "X-Ray: Pelvis & Hip",
      "X-Ray: Whole Body",
      // Ultrasound
      "Cardiac Ultrasound",
      "Abdominal Ultrasound",
      "Urogenital Tract Ultrasound",
      "Musculoskeletal Ultrasound",
      "Ocular Ultrasound",
      "Neurology & Other Ultrasound",
      // Other imaging
      "CT",
      "MRT",
    ],
    Laboratory: [
      "Blood exam",
      "Stool exam",
      "Urin exam",
      "Cytology/ Histology/ Pathology",
      "Microbiology/ Serology & Immunology",
    ],
    "Special examination": [
      "Neurology",
      "Ophthalmology",
      "Cardiology",
      "Dermatology",
      "Oncology",
      "Orthopedics",
      "Dental",
      "Stationary",
    ],
  }

  const [petDocuments, setPetDocuments] = useState([])
  const [showBloodExamImport, setShowBloodExamImport] = useState(false)

  const handleBloodExamImport = () => {
    const bloodExamResult = {
      id: Date.now(),
      type: "Blood Exam Result",
      date: new Date().toLocaleDateString(),
      content: "Blood exam results imported from diagnosis",
      timestamp: new Date().toISOString(),
    }

    setPetDocuments((prev) => [...prev, bloodExamResult])
    toast.success("Blood exam result imported to Pet Documents!")
    setShowBloodExamImport(false)
  }

  const addTableRow = () => {
    const newRow = {
      time: new Date().toLocaleString(),
      medicine: "",
      temp: "",
      pulse: "",
      resp: "",
      feed: "",
      urine: "",
      faeces: "",
      doctor: "",
    }
    setTableData((prev) => [...prev, newRow])
  }

  const removeTableRow = (index) => {
    if (tableData.length > 1) {
      setTableData((prev) => prev.filter((_, i) => i !== index))
    }
  }

  const printStationaryDocument = () => {
    const printWindow = window.open("", "_blank")
    const printContent = `
    <!DOCTYPE html>
    <html>
    <head>
      <title>Stationary Records - ${petId}</title>
      <style>
        body { font-family: Arial, sans-serif; margin: 20px; }
        table { width: 100%; border-collapse: collapse; margin-top: 20px; }
        th, td { border: 1px solid #000; padding: 8px; text-align: center; }
        th { background-color: #f0f0f0; font-weight: bold; }
        .header { text-align: center; margin-bottom: 20px; }
        .patient-info { margin-bottom: 20px; }
        @media print { 
          body { margin: 0; }
          .no-print { display: none; }
        }
      </style>
    </head>
    <body>
      <div class="header">
        <h1>Veterinary Stationary Records</h1>
        <p>Date: ${new Date().toLocaleDateString()}</p>
      </div>
      
      <div class="patient-info">
        <h3>Patient Information</h3>
        <p><strong>Pet ID:</strong> ${petId}</p>
        <p><strong>Hospital ID:</strong> ${hospitalId}</p>
        <p><strong>Age:</strong> ${age}</p>
        <p><strong>Breed:</strong> ${breed}</p>
        <p><strong>Sex:</strong> ${sex}</p>
        <p><strong>Weight:</strong> ${weight}</p>
      </div>

      <table>
        <thead>
          <tr>
            <th>Time / Date</th>
            <th>Medicine</th>
            <th>Temperature</th>
            <th>Pulse</th>
            <th>Respiratory Rate</th>
            <th>Feeding</th>
            <th>Urine</th>
            <th>Faeces</th>
            <th>Doctor/Nurse</th>
          </tr>
        </thead>
        <tbody>
          ${tableData
        .map(
          (row) => `
            <tr>
              <td>${row.time}</td>
              <td>${row.medicine}</td>
              <td>${row.temp}</td>
              <td>${row.pulse}</td>
              <td>${row.resp}</td>
              <td>${row.feed}</td>
              <td>${row.urine}</td>
              <td>${row.faeces}</td>
              <td>${row.doctor}</td>
            </tr>
          `,
        )
        .join("")}
        </tbody>
      </table>
    </body>
    </html>
  `

    printWindow.document.write(printContent)
    printWindow.document.close()
    printWindow.print()
  }

  const handleButtonClick = (group, item) => {
    setSelectedItems((prev) => {
      const groupItems = prev[group]
      const isSelected = groupItems.includes(item)
      const newSelection = {
        ...prev,
        [group]: isSelected ? groupItems.filter((i) => i !== item) : [...groupItems, item],
      }

      // Show blood exam import option when blood exam is selected
      if (group === "Laboratory" && item === "Blood exam" && !isSelected) {
        setShowBloodExamImport(true)
      }

      return newSelection
    })
  }

  const handleSearchChange = (category, value) => {
    setSearchTerms((prev) => ({
      ...prev,
      [category]: value,
    }))
  }

  const handleOtherToggle = (category) => {
    setShowOtherInput((prev) => ({
      ...prev,
      [category]: !prev[category],
    }))
    setOtherInputValues((prev) => ({
      ...prev,
      [category]: "",
    }))
  }

  const handleOtherInputChange = (category, value) => {
    setOtherInputValues((prev) => ({
      ...prev,
      [category]: value,
    }))
  }

  const handleOtherSubmit = (category) => {
    const value = otherInputValues[category].trim()
    if (value) {
      handleButtonClick(category, `Other: ${value}`)
      setOtherInputValues((prev) => ({
        ...prev,
        [category]: "",
      }))
      setShowOtherInput((prev) => ({
        ...prev,
        [category]: false,
      }))
    }
  }

  const filterButtons = (category, buttons) => {
    const searchTerm = searchTerms[category].toLowerCase()
    if (!searchTerm) return buttons
    return buttons.filter((btn) => btn.toLowerCase().includes(searchTerm))
  }

  const renderImagingButtons = () => {
    const imagingButtons = buttonGroups["Imaging diagnostics"]
    const filteredButtons = filterButtons("Imaging diagnostics", imagingButtons)

    // Group buttons by category
    const endoscopyButtons = filteredButtons.filter((btn) =>
      ["Urethroscopy", "Bronchoscopy", "Rhinoscopy", "Colonoscopy", "Arthroscopy", "Gastroscopy"].includes(btn),
    )

    const xrayButtons = filteredButtons.filter((btn) => btn.startsWith("X-Ray:"))

    const ultrasoundButtons = filteredButtons.filter(
      (btn) =>
        btn.includes("Ultrasound") || btn === "Urogenital Tract Ultrasound" || btn === "Neurology & Other Ultrasound",
    )

    const otherButtons = filteredButtons.filter((btn) => ["CT", "MRT"].includes(btn))

    return (
      <div className="space-y-4">
        {/* Search Field */}
        <div className="mb-4">
          <input
            type="text"
            placeholder="Search imaging diagnostics..."
            value={searchTerms["Imaging diagnostics"]}
            onChange={(e) => handleSearchChange("Imaging diagnostics", e.target.value)}
            className="w-full px-3 py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-cyan-200"
          />
        </div>

        {/* Other Option */}
        <div className="mb-4">
          <button
            onClick={() => handleOtherToggle("Imaging diagnostics")}
            className="w-full border rounded-md py-2 px-3 text-xs transition-colors bg-gray-100 border-gray-400 hover:bg-gray-200"
          >
            + Add Other
          </button>
          {showOtherInput["Imaging diagnostics"] && (
            <div className="mt-2 flex gap-2">
              <input
                type="text"
                placeholder="Enter custom imaging diagnostic..."
                value={otherInputValues["Imaging diagnostics"]}
                onChange={(e) => handleOtherInputChange("Imaging diagnostics", e.target.value)}
                className="flex-1 px-3 py-2 text-xs border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-cyan-200"
                onKeyPress={(e) => e.key === "Enter" && handleOtherSubmit("Imaging diagnostics")}
              />
              <button
                onClick={() => handleOtherSubmit("Imaging diagnostics")}
                className="px-3 py-2 text-xs bg-cyan-500 text-white rounded-md hover:bg-cyan-600"
              >
                Add
              </button>
            </div>
          )}
        </div>

        {/* Endoscopy Section */}
        {endoscopyButtons.length > 0 && (
          <div>
            <h4 className="text-sm font-semibold text-gray-700 mb-2">Endoscopy</h4>
            <div className="grid grid-cols-2 gap-2">
              {endoscopyButtons.map((btn, idx) => (
                <button
                  key={idx}
                  onClick={() => handleButtonClick("Imaging diagnostics", btn)}
                  className={`border rounded-md py-2 px-3 text-xs transition-colors ${selectedItems["Imaging diagnostics"]?.includes(btn)
                    ? "bg-cyan-500 text-white border-cyan-500"
                    : "bg-white border-gray-300 hover:bg-gray-50"
                    }`}
                >
                  {btn}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* X-Ray Section */}
        {xrayButtons.length > 0 && (
          <div>
            <h4 className="text-sm font-semibold text-gray-700 mb-2">X-Ray</h4>
            <div className="grid grid-cols-2 gap-2">
              {xrayButtons.map((btn, idx) => (
                <button
                  key={idx}
                  onClick={() => handleButtonClick("Imaging diagnostics", btn)}
                  className={`border rounded-md py-2 px-3 text-xs transition-colors ${selectedItems["Imaging diagnostics"]?.includes(btn)
                    ? "bg-cyan-500 text-white border-cyan-500"
                    : "bg-white border-gray-300 hover:bg-gray-50"
                    }`}
                >
                  {btn.replace("X-Ray: ", "")}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Ultrasound Section */}
        {ultrasoundButtons.length > 0 && (
          <div>
            <h4 className="text-sm font-semibold text-gray-700 mb-2">Ultrasound</h4>
            <div className="grid grid-cols-2 gap-2">
              {ultrasoundButtons.map((btn, idx) => (
                <button
                  key={idx}
                  onClick={() => handleButtonClick("Imaging diagnostics", btn)}
                  className={`border rounded-md py-2 px-3 text-xs transition-colors ${selectedItems["Imaging diagnostics"]?.includes(btn)
                    ? "bg-cyan-500 text-white border-cyan-500"
                    : "bg-white border-gray-300 hover:bg-gray-50"
                    }`}
                >
                  {btn.replace(" Ultrasound", "").replace("Neurology & Other Ultrasound", "Neurology & Other")}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Other Imaging Section */}
        {otherButtons.length > 0 && (
          <div>
            <h4 className="text-sm font-semibold text-gray-700 mb-2">Other Imaging</h4>
            <div className="grid grid-cols-2 gap-2">
              {otherButtons.map((btn, idx) => (
                <button
                  key={idx}
                  onClick={() => handleButtonClick("Imaging diagnostics", btn)}
                  className={`border rounded-md py-2 px-3 text-xs transition-colors ${selectedItems["Imaging diagnostics"]?.includes(btn)
                    ? "bg-cyan-500 text-white border-cyan-500"
                    : "bg-white border-gray-300 hover:bg-gray-50"
                    }`}
                >
                  {btn}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    )
  }

  if (!open) return null

  const generateDiagnosisText = () => (
    <div className="space-y-2 text-sm">
      {selectedItems["Imaging diagnostics"].length > 0 && (
        <div>
          <p className="mb-2">
            <span className="font-medium">Imaging diagnostics:</span> {selectedItems["Imaging diagnostics"].join(", ")}
          </p>
        </div>
      )}
      {selectedItems["Laboratory"].length > 0 && (
        <div>
          <p className="mb-2">
            <span className="font-medium">Laboratory:</span> {selectedItems["Laboratory"].join(", ")}
          </p>
        </div>
      )}
      {selectedItems["Special examination"].length > 0 && (
        <div>
          <p className="mb-2">
            <span className="font-medium">Special examination:</span> {selectedItems["Special examination"].join(", ")}
          </p>
        </div>
      )}

      {selectedItems["Special examination"].includes("Stationary") && (
        <div className="mt-4">
          <p className="font-medium mb-2">Stationary Records:</p>
          <div className="text-xs space-y-1">
            {tableData.map((row, i) => (
              <p key={i} className="mb-1">
                {`${row.time}, medicine: ${row.medicine}, temperature: ${row.temp}, pulse: ${row.pulse}, respiratory rate: ${row.resp}, feeding: ${row.feed}, urine: ${row.urine}, faeces: ${row.faeces}, doctor/nurse: ${row.doctor}`}
              </p>
            ))}
          </div>
        </div>
      )}
    </div>
  )

  const generateDiagnosisTextString = () => {
    let text = ""

    Object.entries(selectedItems).forEach(([group, items]) => {
      if (items.length > 0) {
        text += `${group}: ${items.join(", ")}.\n`
      }
    })

    if (selectedItems["Special examination"].includes("Stationary")) {
      text += "\nStationary Records:\n"
      tableData.forEach((row) => {
        text += `${row.time}, medicine: ${row.medicine}, temperature: ${row.temp}, pulse: ${row.pulse}, respiratory rate: ${row.resp}, feeding: ${row.feed}, urine: ${row.urine}, faeces: ${row.faeces}, doctor/nurse: ${row.doctor}.\n`
      })
    }

    return text.trim()
  }

  const copyToClipboard = () => {
    const diagnosisText = generateDiagnosisTextString()
    navigator.clipboard
      .writeText(diagnosisText)
      .then(() => {
        toast.success("Copied to clipboard!")
      })
      .catch((err) => {
        toast.error("Failed to copy text")
        console.error(err)
      })
  }

  const handleSubmit = async () => {
    setIsLoading(true)
    const payload = {
      furtherExamination: {
        imagingDiagnostics: selectedItems["Imaging diagnostics"] || [],
        laboratory: selectedItems["Laboratory"] || [],
        specialExamination: selectedItems["Special examination"] || [],
        diagnosisText: tableData.map((entry) => ({
          time: entry.time,
          details: {
            medicine: entry.medicine || "",
            temperature: entry.temp || "",
            pulse: entry.pulse || "",
            respiratoryRate: entry.resp || "",
            feeding: entry.feed || "",
            urine: entry.urine || "",
            faeces: entry.faeces || "",
            doctorNurse: entry.doctor || "",
          },
        })),
        note: generateDiagnosisTextString(),
      },
      ...(treatmentResponse?.isDataEmpty && {
        appointmentId: appointmentId,
        hospitalId: hospitalId,
        petId: petId,
        ownerId: ownerId,
      }),
    }

    try {
      const apiEndpoint = treatmentResponse?.isDataEmpty 
      ? `/treatment/create-treatment`  
      : `/treatment/update-treatment/${appointmentId}`; 

      const response = await apiPOST(apiEndpoint, payload)
      if (response.status === 200 || response.status === 201) {
        toast.success("Treatment updated successfully")
        setStep("furtherExam")
      } else {
        toast.error("Failed to update treatment")
      }
    } catch (error) {
      console.error("Error:", error)
      toast.error("Error occurred while updating treatment")
    } finally {
      setIsLoading(false)
    }
  }

  const handleSkip = () => {
    setStep("furtherExam")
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
              {/* Imaging Diagnostics */}
              <div>
                <h3 className="font-medium mb-3">Imaging diagnostics</h3>
                {renderImagingButtons()}
              </div>

              {/* Laboratory */}
              <div>
                <h3 className="font-medium mb-2">Laboratory</h3>

                {/* Search Field */}
                <div className="mb-3">
                  <input
                    type="text"
                    placeholder="Search laboratory tests..."
                    value={searchTerms["Laboratory"]}
                    onChange={(e) => handleSearchChange("Laboratory", e.target.value)}
                    className="w-full px-3 py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-cyan-200"
                  />
                </div>

                {/* Other Option */}
                <div className="mb-3">
                  <button
                    onClick={() => handleOtherToggle("Laboratory")}
                    className="w-full border rounded-md py-2 px-3 text-xs transition-colors bg-gray-100 border-gray-400 hover:bg-gray-200"
                  >
                    + Add Other
                  </button>
                  {showOtherInput["Laboratory"] && (
                    <div className="mt-2 flex gap-2">
                      <input
                        type="text"
                        placeholder="Enter custom laboratory test..."
                        value={otherInputValues["Laboratory"]}
                        onChange={(e) => handleOtherInputChange("Laboratory", e.target.value)}
                        className="flex-1 px-3 py-2 text-xs border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-cyan-200"
                        onKeyPress={(e) => e.key === "Enter" && handleOtherSubmit("Laboratory")}
                      />
                      <button
                        onClick={() => handleOtherSubmit("Laboratory")}
                        className="px-3 py-2 text-xs bg-cyan-500 text-white rounded-md hover:bg-cyan-600"
                      >
                        Add
                      </button>
                    </div>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-2">
                  {filterButtons("Laboratory", buttonGroups["Laboratory"]).map((btn, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleButtonClick("Laboratory", btn)}
                      className={`border rounded-md py-2 px-3 text-xs transition-colors ${selectedItems["Laboratory"]?.includes(btn)
                        ? "bg-cyan-500 text-white border-cyan-500"
                        : "bg-white border-gray-300 hover:bg-gray-50"
                        }`}
                    >
                      {btn}
                    </button>
                  ))}
                </div>
              </div>

              {/* Blood Exam Import Modal */}
              {showBloodExamImport && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-60">
                  <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4">
                    <h3 className="text-lg font-semibold mb-4">Import Blood Exam Result</h3>
                    <p className="text-sm text-gray-600 mb-4">
                      Would you like to import the blood exam result into Pet Documents for future reference?
                    </p>
                    <div className="flex justify-end gap-3">
                      <button
                        onClick={() => setShowBloodExamImport(false)}
                        className="px-4 py-2 text-sm border border-gray-300 rounded hover:bg-gray-50"
                      >
                        Skip
                      </button>
                      <button
                        onClick={handleBloodExamImport}
                        className="px-4 py-2 text-sm bg-secondary2 text-white rounded "
                      >
                        Import to Pet Documents
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* Special Examination */}
              <div>
                <h3 className="font-medium mb-2">Special examination</h3>

                {/* Search Field */}
                <div className="mb-3">
                  <input
                    type="text"
                    placeholder="Search special examinations..."
                    value={searchTerms["Special examination"]}
                    onChange={(e) => handleSearchChange("Special examination", e.target.value)}
                    className="w-full px-3 py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-cyan-200"
                  />
                </div>

                {/* Other Option */}
                <div className="mb-3">
                  <button
                    onClick={() => handleOtherToggle("Special examination")}
                    className="w-full border rounded-md py-2 px-3 text-xs transition-colors bg-gray-100 border-gray-400 hover:bg-gray-200"
                  >
                    + Add Other
                  </button>
                  {showOtherInput["Special examination"] && (
                    <div className="mt-2 flex gap-2">
                      <input
                        type="text"
                        placeholder="Enter custom special examination..."
                        value={otherInputValues["Special examination"]}
                        onChange={(e) => handleOtherInputChange("Special examination", e.target.value)}
                        className="flex-1 px-3 py-2 text-xs border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-cyan-200"
                        onKeyPress={(e) => e.key === "Enter" && handleOtherSubmit("Special examination")}
                      />
                      <button
                        onClick={() => handleOtherSubmit("Special examination")}
                        className="px-3 py-2 text-xs bg-cyan-500 text-white rounded-md hover:bg-cyan-600"
                      >
                        Add
                      </button>
                    </div>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-2">
                  {filterButtons("Special examination", buttonGroups["Special examination"]).map((btn, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleButtonClick("Special examination", btn)}
                      className={`border rounded-md py-2 px-3 text-xs transition-colors ${selectedItems["Special examination"]?.includes(btn)
                        ? "bg-cyan-500 text-white border-cyan-500"
                        : "bg-white border-gray-300 hover:bg-gray-50"
                        }`}
                    >
                      {btn}
                    </button>
                  ))}
                </div>
              </div>

              {/* Stationary Table */}
              {selectedItems["Special examination"].includes("Stationary") && (
                <div className="mt-6">
                  <div className="flex justify-between items-center mb-2">
                    <h3 className="font-medium">Stationary Records</h3>
                    <div className="flex gap-2">
                      <button
                        onClick={addTableRow}
                        className="flex items-center px-3 py-1 bg-green-500 text-white rounded text-xs hover:bg-green-600"
                        title="Add new row"
                      >
                        <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                        </svg>
                        Add Row
                      </button>
                      <button
                        onClick={printStationaryDocument}
                        className="flex items-center px-3 py-1 bg-blue-500 text-white rounded text-xs hover:bg-blue-600"
                        title="Print stationary document"
                      >
                        <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z"
                          />
                        </svg>
                        Print
                      </button>
                    </div>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full border-collapse border border-gray-300 text-center text-xs">
                      <thead className="bg-gray-100">
                        <tr>
                          <th className="border border-gray-300 px-2 py-1 font-medium">Actions</th>
                          {[
                            "Time / date",
                            "Medicine",
                            "Temperature",
                            "Pulse",
                            "Respiratory rate",
                            "Feeding",
                            "Urine",
                            "Faeces",
                            "Doctor/Nurse",
                          ].map((head, index) => (
                            <th key={index} className="border border-gray-300 px-2 py-1 font-medium">
                              {head}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {tableData.map((row, rowIndex) => (
                          <tr key={rowIndex} className="bg-white">
                            <td className="border border-gray-300 p-1">
                              <button
                                onClick={() => removeTableRow(rowIndex)}
                                className="text-red-500 hover:text-red-700 disabled:text-gray-300"
                                disabled={tableData.length <= 1}
                                title="Remove row"
                              >
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                                  />
                                </svg>
                              </button>
                            </td>
                            <td className="border border-gray-300 py-1 px-2">
                              <input
                                type="text"
                                value={row.time}
                                onChange={(e) => {
                                  const newData = [...tableData]
                                  newData[rowIndex].time = e.target.value
                                  setTableData(newData)
                                }}
                                className="w-full text-xs p-1 border rounded focus:outline-none focus:ring-2 focus:ring-cyan-200"
                              />
                            </td>
                            {["medicine", "temp", "pulse", "resp", "feed", "urine", "faeces", "doctor"].map(
                              (field, i) => (
                                <td key={i} className="border border-gray-300 p-1">
                                  <input
                                    type="text"
                                    value={row[field]}
                                    onChange={(e) => {
                                      const newData = [...tableData]
                                      newData[rowIndex][field] = e.target.value
                                      setTableData(newData)
                                    }}
                                    className="w-full text-xs p-1 border rounded focus:outline-none focus:ring-2 focus:ring-cyan-200"
                                  />
                                </td>
                              ),
                            )}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>

            {/* Right Column: Patient Info or Diagnosis Text */}
            {showPatientInfo ? (
              <div className="hidden lg:block bg-white rounded-lg shadow-lg p-6">
                <div className="flex justify-between items-center mb-4">
                  <h1 className="text-black font-semibold">Base Info</h1>
                  <button onClick={togglePatientInfo} className="text-gray-500 hover:text-gray-700 focus:outline-none">
                    <FaTimes className="h-5 w-5" />
                  </button>
                </div>

                <div className="space-y-6 text-start">
                  <div>
                    <h2 className="text-black font-medium mb-2">Clinic Pet ID: {ownerAndPetData?.petDetails?._id}</h2>
                  </div>

                  <div>
                    <h2 className="text-black font-medium mb-2">FitPez Pet ID: {ownerAndPetData?.petDetails?._id}</h2>
                  </div>

                  <div>
                    <h2 className="text-black font-medium mb-2">FitPez User ID: {ownerAndPetData?.petOwnerDetails?._id}</h2>
                  </div>
                  <div>
                    <h2 className="text-black font-medium mb-2">Age: {getPetAge(ownerAndPetData?.petDetails?.dateOfBirth)}</h2>
                  </div>
                  <div>
                    <h2 className="text-black font-medium mb-2">Breed: {ownerAndPetData?.petDetails?.petBreed}</h2>
                  </div>
                  <div>
                    <h2 className="text-black font-medium mb-2">sex: {ownerAndPetData?.petDetails?.gender}</h2>
                  </div>
                  <div>
                    <h2 className="text-black font-medium mb-2">Weight: {ownerAndPetData?.petDetails?.weight ? ownerAndPetData?.petDetails?.weight + "kg" : ""}</h2>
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
                  <div>
                    <h2 className="text-black text-center text-lg font-medium mb-2">Pet Documents</h2>
                    <div className="max-h-32 overflow-y-auto border rounded p-2">
                      {petDocuments.length > 0 ? (
                        petDocuments.map((doc, index) => (
                          <div key={doc.id} className="text-xs p-2 border-b border-gray-200 last:border-b-0">
                            <div className="font-medium">{doc.type}</div>
                            <div className="text-gray-600">{doc.date}</div>
                            <div className="text-gray-500">{doc.content}</div>
                          </div>
                        ))
                      ) : (
                        <div className="text-xs text-gray-500 text-center py-4">No documents imported yet</div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="p-4">
                <div className="flex justify-between items-center mb-2">
                  <h2 className="text-md font-bold text-black">Diagnosis Text</h2>
                  <button
                    onClick={togglePatientInfo}
                    className="hidden lg:inline-flex items-center px-3 py-1 bg-secondary2 text-white rounded"
                  >
                    <FaUserAlt className="mr-2" />
                    {showPatientInfo ? "Hide Patient Info" : "View Patient Info"}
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
                <div className='flex gap-2 cursor-pointer' onClick={() => setStep("generalExamination")}>
                  <ArrowBack fontSize="small" className="text-gray-500" />
                  <span className="text-gray-500">Previous</span>
                </div>
                <span className="font-medium text-gray-800">Diagnosis Process (Further Examination)</span>
              </div> */}
              {/* &nbsp; | &nbsp; */}
              {/* Next Step */}
              {/* <div className="flex items-center gap-2">
                <span className="font-medium text-gray-800">Diagnosis Process</span>
                <div className='flex gap-2 cursor-pointer' onClick={handleSkip}>
                  <span className="text-gray-500">Next</span>
                  <ArrowForward fontSize="small" className="text-gray-500" />
                </div>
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
                onClick={() => setStep("generalExamination")}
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
                    {isLoading ? "Saving..." : "Save and Next"}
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
  )
}

export default DiagnosisFurtherExamination;