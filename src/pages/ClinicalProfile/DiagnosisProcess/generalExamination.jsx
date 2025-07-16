"use client"

import { useState, useEffect } from "react"
import { toast } from "react-toastify"
import { apiPOST, apiGET } from "../../../utils/apiHelper"
import ReactQuill from "react-quill"
import "react-quill/dist/quill.snow.css"
import { FaCopy, FaWeight } from "react-icons/fa"
import { FaUserAlt, FaTimes, FaCheck } from "react-icons/fa"
import backArrow from "../../../images/icon/backarrow.svg"
import { ArrowForward } from "@mui/icons-material"
import { TbRulerMeasure } from "react-icons/tb"
import { useSelector } from "react-redux"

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

const GeneralExamination = ({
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
  totalSteps = 3,
}) => {

  const steps = [
    'General Examination',
    'Further Examination',
    'Diagnosis Process',
  ];

  const { user } = useSelector((state) => state.auth);

  const [inputs, setInputs] = useState({
    temperature: "",
    pulse: "",
    respiration: "",
    capillary: "",
  })

  const [abnormalities, setAbnormalities] = useState("")
  const [showAbnormalities, setShowAbnormalities] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [showPatientInfo, setShowPatientInfo] = useState(false)

  // State for anamnesis data integration
  const [anamnesisData, setAnamnesisData] = useState(null)
  const [anamnesisText, setAnamnesisText] = useState("")

  const togglePatientInfo = () => {
    setShowPatientInfo((prev) => !prev)
  }

  // Fetch anamnesis data from the treatment
  useEffect(() => {
    const fetchAnamnesisData = async () => {
      try {
        const response = await apiGET(`/treatment/get-treatment/${appointmentId}`)
        if (response.status && response.data.data?.prophylaxis) {
          const prophylaxisData = response.data.data.prophylaxis
          setAnamnesisData(prophylaxisData)

          // Generate anamnesis text from the saved data
          const generatedText = generateAnamnesisTextFromData(prophylaxisData)
          setAnamnesisText(generatedText)
        }
      } catch (error) {
        console.error("Error fetching anamnesis data:", error)
      }
    }

    if (appointmentId) {
      fetchAnamnesisData()
    }
  }, [appointmentId])

  // Generate anamnesis text from saved prophylaxis data
  const generateAnamnesisTextFromData = (prophylaxisData) => {
    if (!prophylaxisData) return ""

    const bulletPoints = []

    // Vaccination
    if (prophylaxisData.vaccination?.performed) {
      let point = `Vaccination "necessary"`
      if (prophylaxisData.vaccination.nextDate) {
        const nextDate = new Date(prophylaxisData.vaccination.nextDate)
        point += ` Next vaccination should take place on ${nextDate.toLocaleDateString()}.`
      }
      bulletPoints.push(point)
    } else {
      bulletPoints.push(`Vaccination "not necessary"`)
    }

    // Deworming
    if (prophylaxisData.deworming?.performed) {
      let point = `${prophylaxisData.deworming.type || "Therapeutic"} deworming "necessary"`
      if (prophylaxisData.deworming.monthsAgo) {
        point += ` Last deworming took place ${prophylaxisData.deworming.monthsAgo} months ago.`
      }
      bulletPoints.push(point)
    } else {
      bulletPoints.push(`Deworming "not necessary"`)
    }

    if (prophylaxisData.ectoparasites?.performed) {
      let point = `${prophylaxisData.ectoparasites.type || "Therapeutic"} ectoparasite treatment "necessary"`
      if (prophylaxisData.ectoparasites.monthsAgo) {
        point += ` Last ectoparasite treatment took place ${prophylaxisData.ectoparasites.monthsAgo} months ago.`
      }
      bulletPoints.push(point)
    } else {
      bulletPoints.push(`Ectoparasite treatment "not necessary"`)
    }

    bulletPoints.push(
      `Nail clipping ${prophylaxisData.nailClipping?.product ? '"necessary"' : '"not necessary"'} today.`,
    )

    bulletPoints.push(
      `Anal glands treatment ${prophylaxisData.analGlands?.product ? '"necessary"' : '"not necessary"'} today.`,
    )

    bulletPoints.push(`Patient is ${prophylaxisData.outdoorCat ? "an outdoor cat" : "not an outdoor cat"}.`)

    return bulletPoints.join(".\n\n") + "."
  }

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setInputs((prev) => ({ ...prev, [name]: value }))
  }

  if (!open) return null

  const generateDiagnosisText = () => (
    <div className="space-y-4 text-sm">
      {anamnesisData && anamnesisText && (
        <div>
          <p className="mb-2 font-medium text-gray-800">Anamnesis (Prophylaxis):</p>
          <div className="bg-gray-50 p-3 rounded">
            <div className="whitespace-pre-line ">
              {anamnesisText}
            </div>
          </div>
        </div>
      )}

      <div>
        <p className="mb-2 font-medium text-gray-800">Vital Parameters:</p>
        <div className="bg-gray-50 p-3 rounded">
          <p>
            {inputs.temperature && `Body temperature is "${inputs.temperature}" °C. `}
            {inputs.pulse && `Pulse is "${inputs.pulse}" bpm. `}
            {inputs.respiration && `Respiratory Rate is "${inputs.respiration}" bpm. `}
            {inputs.capillary && `Capillary filling time is "${inputs.capillary}" sec. `}
            The mucous membranes are pink /pale /white /cyanotic /icteric. The lymph nodes are inconspicuous.
          </p>
        </div>
      </div>

      {showAbnormalities && (
        <div>
          <p className="mb-2 font-medium text-gray-800">Abnormalities:</p>
          <ReactQuill
            value={abnormalities}
            onChange={setAbnormalities}
            className="bg-white"
            theme="snow"
            placeholder="Enter abnormalities found during examination..."
          />
        </div>
      )}
    </div>
  )

  const generateDiagnosisTextString = () => {
    let text = ""

    if (anamnesisData && anamnesisText.trim()) {
      text += "ANAMNESIS (PROPHYLAXIS):\n"
      const plainAnamnesisText = anamnesisText.replace(/<[^>]*>/g, "")
      text += plainAnamnesisText.trim() + "\n\n"
    }

    text += "VITAL PARAMETERS:\n"
    let vitalParams = ""
    vitalParams += inputs.temperature ? `Body temperature is "${inputs.temperature}" °C. ` : ""
    vitalParams += inputs.pulse ? `Pulse is "${inputs.pulse}" bpm. ` : ""
    vitalParams += inputs.respiration ? `Respiratory Rate is "${inputs.respiration}" bpm. ` : ""
    vitalParams += inputs.capillary ? `Capillary filling time is "${inputs.capillary}" sec. ` : ""

    text +=
      vitalParams +
      "The mucous membranes are pink /pale /white /cyanotic /icteric. The lymph nodes are inconspicuous.\n"

    if (showAbnormalities && abnormalities.trim()) {
      text += `\nABNORMALITIES:\n`
      const plainAbnormalities = abnormalities.replace(/<[^>]*>/g, "")
      text += plainAbnormalities.trim()
    }

    return text.trim()
  }

  const handleSubmit = async () => {
    setIsLoading(true)
    const payload = {
      generalExamination: {
        vitalParameters: { ...inputs },
        abnormalities: showAbnormalities ? abnormalities : "",
        anamnesisText: anamnesisData ? anamnesisText : "",
        diagnosisText: generateDiagnosisTextString(),
        includesAnamnesisData: !!anamnesisData,
      },
    }

    try {
      const response = await apiPOST(`/treatment/update-treatment/${appointmentId}`, payload)
      if (response.status === 200) {
        toast.success("Treatment updated successfully")
        setStep("diagnosisFurtherExamination")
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
    setStep("diagnosisFurtherExamination")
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
      <div className="bg-white rounded-lg w-[90%] shadow-lg relative overflow-hidden h-[90vh] flex flex-col">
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

        <div className="px-6 py-4 overflow-y-auto flex-1">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-6">
              <div>
                <h3 className="font-medium mb-4 text-gray-800">Vital Parameters</h3>
                <div className="space-y-3">
                  {[
                    { key: "temperature", label: "Body Temperature", unit: "°C" },
                    { key: "pulse", label: "Pulse", unit: "bpm" },
                    { key: "respiration", label: "Respiratory Rate", unit: "bpm" },
                    {
                      key: "capillary",
                      label: "Capillary Filling Time",
                      unit: "sec",
                    },
                  ].map((item) => (
                    <div key={item.key} className="flex items-center space-x-3">
                      <label className="block text-sm w-40 text-gray-700">{item.label}</label>
                      <input
                        type="text"
                        name={item.key}
                        value={inputs[item.key]}
                        onChange={handleInputChange}
                        className="border rounded w-16 px-2 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-blue-200 focus:border-blue-400"
                      />
                      <span className="text-sm text-gray-600">{item.unit}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <label className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                    checked={showAbnormalities}
                    onChange={(e) => setShowAbnormalities(e.target.checked)}
                  />
                  <span className="text-sm font-medium text-gray-700">Include Abnormalities</span>
                </label>
              </div>
            </div>

            {showPatientInfo ? (
              <div className="bg-white rounded-lg shadow-lg p-6">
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
                    <h2 className="text-black  font-medium mb-2">FitPez Pet ID: {ownerAndPetData?.petDetails?._id}</h2>
                  </div>

                  <div>
                    <h2 className="text-black  font-medium mb-2">FitPez User ID: {ownerAndPetData?.petOwnerDetails?._id}</h2>
                  </div>
                  <div>
                    <h2 className="text-black font-medium mb-2">Age: {getPetAge(ownerAndPetData?.petDetails?.dateOfBirth)}</h2>
                  </div>
                  <div>
                    <h2 className="text-black font-medium mb-2">Breed: {ownerAndPetData?.petDetails?.petBreed}</h2>
                  </div>
                  <div>
                    <h2 className="text-black  font-medium mb-2">Sex: {ownerAndPetData?.petDetails?.gender}</h2>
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
                </div>
              </div>
            ) : (
              <div className="flex flex-col h-full">
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-lg font-bold text-gray-900">Diagnosis Text</h2>
                  <button
                    onClick={togglePatientInfo}
                    className="inline-flex items-center px-3 py-1 bg-secondary2 text-white rounded "
                  >
                    <FaUserAlt className="mr-2" />
                    {showPatientInfo ? "Hide Patient Info" : "View Patient Info"}
                  </button>
                  <button
                    onClick={copyToClipboard}
                    className="text-gray-500 hover:text-gray-700 focus:outline-none flex items-center text-sm transition-colors"
                    title="Copy to clipboard"
                  >
                    <FaCopy className="h-4 w-4 mr-1" />
                    Copy
                  </button>
                </div>
                <div className="border rounded-lg p-4 bg-gray-50 flex-1 overflow-y-auto">{generateDiagnosisText()}</div>
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="bg-gray-50 px-6 py-4 border-t border-gray-200">
          <div className="flex justify-between items-center">
            <div className="flex items-center justify-between bg-gray-100 p-3 rounded-lg text-sm text-gray-700 shadow-sm">
              {/* Next Step */}
              {/* <div className="flex items-center gap-2">
                <span className="font-medium text-gray-800">Diagnosis Process (Further Examination)</span>
                <div className='flex gap-2 cursor-pointer' onClick={handleSkip}>
                  <span className="text-gray-500">Next</span>
                  <ArrowForward fontSize="small" className="text-gray-500" />
                </div>
              </div> */}
            </div>
            {
              user?.role === "vet" ?
                <div className="flex gap-4">
                  <button
                    type="button"
                    className="inline-flex items-center justify-center rounded-md border border-gray-300 bg-transparent px-4 py-2 text-sm font-medium text-gray-600 hover:bg-gray-100 hover:text-gray-800 transition duration-150"
                    onClick={handleSkip}
                  >
                    Skip
                  </button>
                  {/* <button
                onClick={() => setStep("treatmentPopup")}
                className="inline-flex justify-center rounded-md border border-transparent bg-gray-500 px-4 py-2 text-sm font-medium text-white hover:bg-gray-700"
                disabled={isLoading}
              >
                Back
              </button> */}
                  <button
                    onClick={handleSubmit}
                    className="inline-flex justify-center rounded border border-transparent bg-secondary px-4 py-2 text-sm font-medium text-white hover:bg-secondary/80"
                    disabled={isLoading}
                  >
                    {isLoading ? "Saving..." : "Save and Next"}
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
      </div>
    </div>
  )
}

export default GeneralExamination