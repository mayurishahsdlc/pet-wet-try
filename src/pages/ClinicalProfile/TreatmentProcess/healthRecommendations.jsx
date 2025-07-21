import React, { useEffect, useState } from "react"
import { FaCopy, FaUserAlt, FaWeight, FaCheck, FaTimes } from "react-icons/fa"
import { IoMdClose } from "react-icons/io"
import { toast } from "react-toastify"

import ReactQuill from "react-quill"
import "react-quill/dist/quill.snow.css"
import { Dialog, Transition } from "@headlessui/react"
import { ArrowBack } from "@mui/icons-material"
import { useSelector } from "react-redux"
import { apiGET, apiPOST } from "../../../utils/apiHelper"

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
            width: `${((currentStep - 1) / (totalSteps - 1)) * 100}%`,
          }}
        ></div>
        {steps.map((step, index) => {
          const stepNumber = index + 1
          const isCompleted = stepNumber < currentStep
          const isActive = stepNumber === currentStep
          return (
            <div key={stepNumber} className="flex flex-col items-center relative z-10 cursor-pointer">
              {/* Step Circle */}
              <div
                className={`
                w-8 h-8 rounded-full flex items-center justify-center text-xs font-medium transition-all duration-300
                ${isCompleted
                    ? "bg-secondary2 text-white"
                    : isActive
                      ? "bg-secondary2 text-white"
                      : "bg-gray-400 text-white"
                  }
              `}
              >
                {isCompleted ? <FaCheck className="w-3 h-3" /> : stepNumber}
              </div>
              {/* Step Label */}
              <span
                className={`
                mt-2 text-xs font-semibold transition-all duration-300
                ${isCompleted || isActive ? "text-black" : "text-gray-500"}
              `}
              >
                {step}
              </span>
            </div>
          )
        })}
      </div>
    </div>
  )
}

const HealthRecommendations = ({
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
  currentStep = 4,
  totalSteps = 4,
}) => {
  const steps = ["Medication Plan", "Regular Treatment Reminder", "Surgery", "Health Recommendations"]
  console.log(appointmentId);

  const { user } = useSelector((state) => state.auth)

  const [sections, setSections] = useState({
    nutrition: false,
    exercise: false,
    supplements: false,
    behavioral: false,
    homecare: false,
    additional: false,
  })

  const [editableRecommendationText, setEditableRecommendationText] = useState("")
  const [isEditing, setIsEditing] = useState(true)
  const [showPatientInfo, setShowPatientInfo] = useState(false)
  const [treatmentData, setTreatmentData] = useState(null)

  useEffect(() => {
    const fetchTreatmentData = async () => {
      try {
        const response = await apiGET(`/treatment/get-treatment/${appointmentId}`)
        if (response.status) {
          setTreatmentData(response.data.data)
        }
      } catch (error) {
        console.error("Error fetching treatment data", error)
      }
    }
    fetchTreatmentData()
  }, [])

  const [subOptions, setSubOptions] = useState({
    // Nutrition & Feeding
    dietPlan: false,
    feedingSchedule: false,
    weightManagement: false,
    specialDiet: false,
    treats: false,

    // Exercise & Physical Wellness
    dailyExercise: false,
    physicalTherapy: false,
    activityRestrictions: false,
    playTime: false,

    // Supplement & Supportive Care
    vitamins: false,
    jointSupport: false,
    digestiveSupport: false,
    skinCoat: false,

    // Behavioral & Training
    behaviorModification: false,
    trainingTips: false,
    socialization: false,
    stressManagement: false,

    // Home Care & Grooming
    groomingSchedule: false,
    dentalCare: false,
    earCleaning: false,
    nailTrimming: false,

    // Additional Recommendations
    environmentalChanges: false,
    safetyTips: false,
    emergencyPrep: false,
    followUpSchedule: false,
  })

  const [customInputs, setCustomInputs] = useState({
    dietDetails: "",
    exerciseDetails: "",
    supplementDetails: "",
    behaviorDetails: "",
    groomingDetails: "",
    additionalDetails: "",
  })

  useEffect(() => {
    setEditableRecommendationText(generateRecommendationText())
  }, [sections, subOptions, customInputs])

  const handleSectionChange = (section) => {
    setSections((prev) => ({
      ...prev,
      [section]: !prev[section],
    }))
  }

  const handleSubOptionChange = (option) => {
    setSubOptions((prev) => ({
      ...prev,
      [option]: !prev[option],
    }))
  }

  const handleCustomInputChange = (field, value) => {
    setCustomInputs((prev) => ({
      ...prev,
      [field]: value,
    }))
  }

  const togglePatientInfo = () => {
    setShowPatientInfo((prev) => !prev)
  }

  const nutritionTemplate = `
    <h3>Nutrition & Feeding Recommendations:</h3>
    <ul>
      <li><strong>Recommended Diet:</strong> High-quality commercial pet food appropriate for age and activity level</li>
      <li><strong>Feeding Schedule:</strong> 2-3 meals per day at consistent times</li>
      <li><strong>Portion Control:</strong> Follow feeding guidelines based on current weight and body condition</li>
      <li><strong>Weight Management:</strong> Monitor body condition score regularly</li>
      <li><strong>Treats:</strong> Limit to 10% of daily caloric intake</li>
      <li><strong>Fresh Water:</strong> Always available and changed daily</li>
    </ul>
  `

  const exerciseTemplate = `
    <h3>Exercise & Physical Wellness Recommendations:</h3>
    <ul>
      <li><strong>Daily Exercise:</strong> 30-60 minutes of appropriate physical activity</li>
      <li><strong>Walking Schedule:</strong> Regular walks suited to pet's age and fitness level</li>
      <li><strong>Play Activities:</strong> Interactive games and mental stimulation</li>
      <li><strong>Activity Monitoring:</strong> Observe for signs of fatigue or discomfort</li>
      <li><strong>Rest Periods:</strong> Adequate recovery time between activities</li>
    </ul>
  `

  const supplementTemplate = `
    <h3>Supplement & Supportive Care Recommendations:</h3>
    <ul>
      <li><strong>Joint Support:</strong> Glucosamine and chondroitin for older pets</li>
      <li><strong>Omega-3 Fatty Acids:</strong> For skin, coat, and joint health</li>
      <li><strong>Probiotics:</strong> For digestive health support</li>
      <li><strong>Multivitamins:</strong> As recommended by veterinarian</li>
      <li><strong>Dosage Instructions:</strong> Follow manufacturer guidelines</li>
    </ul>
  `

  const behavioralTemplate = `
    <h3>Behavioral & Training Recommendations:</h3>
    <ul>
      <li><strong>Basic Training:</strong> Reinforce basic commands and house rules</li>
      <li><strong>Positive Reinforcement:</strong> Use treats and praise for good behavior</li>
      <li><strong>Socialization:</strong> Gradual exposure to new environments and experiences</li>
      <li><strong>Stress Management:</strong> Create calm, safe spaces at home</li>
      <li><strong>Mental Stimulation:</strong> Puzzle toys and training exercises</li>
    </ul>
  `

  const homecareTemplate = `
    <h3>Home Care & Grooming Recommendations:</h3>
    <ul>
      <li><strong>Brushing:</strong> Regular brushing based on coat type</li>
      <li><strong>Bathing:</strong> Monthly or as needed with pet-appropriate shampoo</li>
      <li><strong>Dental Care:</strong> Daily teeth brushing or dental chews</li>
      <li><strong>Nail Trimming:</strong> Every 2-4 weeks or as needed</li>
      <li><strong>Ear Cleaning:</strong> Weekly inspection and cleaning as needed</li>
    </ul>
  `

  const additionalTemplate = `
    <h3>Additional Recommendations & Practical Tips:</h3>
    <ul>
      <li><strong>Regular Check-ups:</strong> Annual or bi-annual veterinary visits</li>
      <li><strong>Vaccination Schedule:</strong> Keep up to date with recommended vaccines</li>
      <li><strong>Parasite Prevention:</strong> Regular flea, tick, and worm prevention</li>
      <li><strong>Emergency Preparedness:</strong> Know location of nearest emergency vet</li>
      <li><strong>Pet Insurance:</strong> Consider coverage for unexpected medical costs</li>
      <li><strong>ID and Microchipping:</strong> Ensure proper identification</li>
    </ul>
  `

  const generateRecommendationText = () => {
    let htmlContent = ""

    if (sections.nutrition) {
      // htmlContent += "<h2>Nutrition & Feeding Recommendations</h2><ul>"
      // if (subOptions.dietPlan) htmlContent += "<li>Customized diet plan based on age, weight, and health status</li>"
      // if (subOptions.feedingSchedule) htmlContent += "<li>Structured feeding schedule with appropriate portions</li>"
      // if (subOptions.weightManagement) htmlContent += "<li>Weight management program with regular monitoring</li>"
      // if (subOptions.specialDiet) htmlContent += "<li>Special dietary requirements for health conditions</li>"
      // if (subOptions.treats) htmlContent += "<li>Healthy treat options and portion control guidelines</li>"
      // htmlContent += "</ul>"
      if (customInputs.dietDetails) {
        htmlContent += `<p><strong>Additional Diet Notes:</strong> ${customInputs.dietDetails}</p>`
      }
      // htmlContent += nutritionTemplate
    }

    if (sections.exercise) {
      // htmlContent += "<h2>Exercise & Physical Wellness Recommendations</h2><ul>"
      // if (subOptions.dailyExercise) htmlContent += "<li>Daily exercise routine tailored to pet's needs</li>"
      // if (subOptions.physicalTherapy) htmlContent += "<li>Physical therapy exercises for rehabilitation</li>"
      // if (subOptions.activityRestrictions) htmlContent += "<li>Activity restrictions due to health conditions</li>"
      // if (subOptions.playTime) htmlContent += "<li>Interactive play sessions for mental stimulation</li>"
      // htmlContent += "</ul>"
      if (customInputs.exerciseDetails) {
        htmlContent += `<p><strong>Additional Exercise Notes:</strong> ${customInputs.exerciseDetails}</p>`
      }
      // htmlContent += exerciseTemplate
    }

    if (sections.supplements) {
      // htmlContent += "<h2>Supplement & Supportive Care Recommendations</h2><ul>"
      // if (subOptions.vitamins) htmlContent += "<li>Vitamin supplementation as needed</li>"
      // if (subOptions.jointSupport) htmlContent += "<li>Joint support supplements for mobility</li>"
      // if (subOptions.digestiveSupport) htmlContent += "<li>Digestive health supplements and probiotics</li>"
      // if (subOptions.skinCoat) htmlContent += "<li>Skin and coat health supplements</li>"
      // htmlContent += "</ul>"
      if (customInputs.supplementDetails) {
        htmlContent += `<p><strong>Additional Supplement Notes:</strong> ${customInputs.supplementDetails}</p>`
      }
      // htmlContent += supplementTemplate
    }

    if (sections.behavioral) {
      // htmlContent += "<h2>Behavioral & Training Recommendations</h2><ul>"
      // if (subOptions.behaviorModification) htmlContent += "<li>Behavior modification techniques</li>"
      // if (subOptions.trainingTips) htmlContent += "<li>Training tips and positive reinforcement methods</li>"
      // if (subOptions.socialization) htmlContent += "<li>Socialization strategies and exposure therapy</li>"
      // if (subOptions.stressManagement) htmlContent += "<li>Stress management and anxiety reduction techniques</li>"
      // htmlContent += "</ul>"
      if (customInputs.behaviorDetails) {
        htmlContent += `<p><strong>Additional Behavioral Notes:</strong> ${customInputs.behaviorDetails}</p>`
      }
      // htmlContent += behavioralTemplate
    }

    if (sections.homecare) {
      // htmlContent += "<h2>Home Care & Grooming Recommendations</h2><ul>"
      // if (subOptions.groomingSchedule) htmlContent += "<li>Regular grooming schedule and techniques</li>"
      // if (subOptions.dentalCare) htmlContent += "<li>Daily dental care routine</li>"
      // if (subOptions.earCleaning) htmlContent += "<li>Ear cleaning and inspection guidelines</li>"
      // if (subOptions.nailTrimming) htmlContent += "<li>Nail trimming schedule and technique</li>"
      // htmlContent += "</ul>"
      if (customInputs.groomingDetails) {
        htmlContent += `<p><strong>Additional Grooming Notes:</strong> ${customInputs.groomingDetails}</p>`
      }
      // htmlContent += homecareTemplate
    }

    if (sections.additional) {
      // htmlContent += "<h2>Additional Recommendations & Practical Tips</h2><ul>"
      // if (subOptions.environmentalChanges)
      //   htmlContent += "<li>Environmental modifications for pet safety and comfort</li>"
      // if (subOptions.safetyTips) htmlContent += "<li>Home safety tips and hazard prevention</li>"
      // if (subOptions.emergencyPrep) htmlContent += "<li>Emergency preparedness and first aid basics</li>"
      // if (subOptions.followUpSchedule) htmlContent += "<li>Follow-up appointment schedule</li>"
      // htmlContent += "</ul>"
      if (customInputs.additionalDetails) {
        htmlContent += `<p><strong>Additional Notes:</strong> ${customInputs.additionalDetails}</p>`
      }
      // htmlContent += additionalTemplate
    }

    return htmlContent || "<p>No health recommendations entered yet.</p>"
  }

  const handleCopy = () => {
    const plainText = editableRecommendationText.replace(/<[^>]*>/g, "")
    navigator.clipboard.writeText(plainText)
    toast.success("Copied to clipboard")
  }

  const getPetAge = (dob) => {
    if (!dob) return "-"
    const birthDate = new Date(dob)
    const today = new Date()
    let age = today.getFullYear() - birthDate.getFullYear()
    const monthDiff = today.getMonth() - birthDate.getMonth()
    const dayDiff = today.getDate() - birthDate.getDate()
    if (monthDiff < 0 || (monthDiff === 0 && dayDiff < 0)) {
      age--
    }
    return `${age} year${age !== 1 ? "s" : ""}`
  }

  const [ownerAndPetData, setownerAndPetData] = useState(null)

  useEffect(() => {
    const fetchData = async () => {
      const response = await apiGET(`/doctor-appointment/get-owner-pet-details/${appointmentId}`)
      try {
        if (response.status === 200) {
          setownerAndPetData(response.data.data)
        }
      } catch (error) {
        console.error("Error fetching data:", error)
      }
    }
    fetchData()
  }, [])

  const handleSubmit = async () => {
    const payload = {
      healthRecommendations: {
        nutrition: sections.nutrition
          ? {
            dietPlan: subOptions.dietPlan,
            feedingSchedule: subOptions.feedingSchedule,
            weightManagement: subOptions.weightManagement,
            specialDiet: subOptions.specialDiet,
            treats: subOptions.treats,
            customNotes: customInputs.dietDetails,
          }
          : null,
        exercise: sections.exercise
          ? {
            dailyExercise: subOptions.dailyExercise,
            physicalTherapy: subOptions.physicalTherapy,
            activityRestrictions: subOptions.activityRestrictions,
            playTime: subOptions.playTime,
            customNotes: customInputs.exerciseDetails,
          }
          : null,
        supplements: sections.supplements
          ? {
            vitamins: subOptions.vitamins,
            jointSupport: subOptions.jointSupport,
            digestiveSupport: subOptions.digestiveSupport,
            skinCoat: subOptions.skinCoat,
            customNotes: customInputs.supplementDetails,
          }
          : null,
        behavioral: sections.behavioral
          ? {
            behaviorModification: subOptions.behaviorModification,
            trainingTips: subOptions.trainingTips,
            socialization: subOptions.socialization,
            stressManagement: subOptions.stressManagement,
            customNotes: customInputs.behaviorDetails,
          }
          : null,
        homecare: sections.homecare
          ? {
            groomingSchedule: subOptions.groomingSchedule,
            dentalCare: subOptions.dentalCare,
            earCleaning: subOptions.earCleaning,
            nailTrimming: subOptions.nailTrimming,
            customNotes: customInputs.groomingDetails,
          }
          : null,
        additional: sections.additional
          ? {
            environmentalChanges: subOptions.environmentalChanges,
            safetyTips: subOptions.safetyTips,
            emergencyPrep: subOptions.emergencyPrep,
            followUpSchedule: subOptions.followUpSchedule,
            customNotes: customInputs.additionalDetails,
          }
          : null,
        note: editableRecommendationText,
      },
    }

    try {
      const response = await apiPOST(`/treatment/update-treatment/${appointmentId}`, payload)

      console.log(response);

      if (response.status === 200) {
        toast.success("Health recommendations saved successfully")
        onClose()
      } else {
        toast.error("Failed to save health recommendations")
      }
    } catch (error) {
      console.error("Error:", error)
      toast.error("Failed to save health recommendations")
    }
  }

  const handleSkip = () => {
    onClose()
  }

  const modules = {
    toolbar: [
      [{ header: [1, 2, false] }],
      ["bold", "italic", "underline", "strike", "blockquote"],
      [{ list: "ordered" }, { list: "bullet" }],
      ["link", "clean"],
    ],
  }

  const formats = ["header", "bold", "italic", "underline", "strike", "blockquote", "list", "bullet", "link"]

  const [appointments, setAppointments] = useState([])

  useEffect(() => {
    const fetchAppointments = async () => {
      try {
        const response = await apiGET(`/appointments/pet/${petId}`)
        if (response.status === 200) {
          setAppointments(response.data.data)
        }
      } catch (error) {
        console.error("Error fetching appointments:", error)
      }
    }
    fetchAppointments()
  }, [petId])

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
                <Stepper currentStep={currentStep} totalSteps={totalSteps} steps={steps} />
                <div className="relative bg-gray-100">
                  <div className="flex justify-between items-center px-6 py-4 border-b">
                    <span onClick={() => setStep("treatmentPopup")}>
                      <ArrowBack className="w-5 cursor-pointer" />
                    </span>
                    <Dialog.Title as="h2" className="text-2xl text-center font-bold text-gray-800">
                      Treatment Process
                    </Dialog.Title>
                    <div className="flex gap-4 items-center">
                      {/* Owner Info */}
                      <div className="">
                        <div className="text-sm text-left text-gray-800">
                          <div>
                            <span className="font-semibold">Owner:</span> {ownerAndPetData?.petOwnerDetails?.surName}{" "}
                            {ownerAndPetData?.petOwnerDetails?.firstName}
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
                            <span className="font-semibold">Age:</span>{" "}
                            {getPetAge(ownerAndPetData?.petDetails?.dateOfBirth)}
                          </div>
                          <div className="flex items-center gap-2">
                            <FaWeight className="text-gray-600" />
                            <span>{ownerAndPetData?.petDetails?.weight} kg</span>
                          </div>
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
                          checked={sections.nutrition}
                          onChange={() => handleSectionChange("nutrition")}
                          className="h-4 w-4 text-blue-600 rounded"
                        />
                        <span className="text-sm font-medium">Nutrition & Feeding Recommendations</span>
                      </label>
                      <label className="flex items-center space-x-2">
                        <input
                          type="checkbox"
                          checked={sections.exercise}
                          onChange={() => handleSectionChange("exercise")}
                          className="h-4 w-4 text-blue-600 rounded"
                        />
                        <span className="text-sm font-medium">Exercise & Physical Wellness Recommendations</span>
                      </label>
                      <label className="flex items-center space-x-2">
                        <input
                          type="checkbox"
                          checked={sections.supplements}
                          onChange={() => handleSectionChange("supplements")}
                          className="h-4 w-4 text-blue-600 rounded"
                        />
                        <span className="text-sm font-medium">Supplement & Supportive Care Recommendations</span>
                      </label>
                      <label className="flex items-center space-x-2">
                        <input
                          type="checkbox"
                          checked={sections.behavioral}
                          onChange={() => handleSectionChange("behavioral")}
                          className="h-4 w-4 text-blue-600 rounded"
                        />
                        <span className="text-sm font-medium">Behavioral & Training Recommendations</span>
                      </label>
                      <label className="flex items-center space-x-2">
                        <input
                          type="checkbox"
                          checked={sections.homecare}
                          onChange={() => handleSectionChange("homecare")}
                          className="h-4 w-4 text-blue-600 rounded"
                        />
                        <span className="text-sm font-medium">Home Care & Grooming Recommendations</span>
                      </label>
                      <label className="flex items-center space-x-2">
                        <input
                          type="checkbox"
                          checked={sections.additional}
                          onChange={() => handleSectionChange("additional")}
                          className="h-4 w-4 text-blue-600 rounded"
                        />
                        <span className="text-sm font-medium">Additional Recommendations & Practical Tips</span>
                      </label>
                    </div>

                    {sections.nutrition && (
                      <div className="mt-4 space-y-2 pl-6 mb-6">
                        <h3 className="font-medium mb-2">Nutrition & Feeding Options</h3>
                        {/* {[
                          { id: "dietPlan", label: "Customized diet plan" },
                          { id: "feedingSchedule", label: "Structured feeding schedule" },
                          { id: "weightManagement", label: "Weight management program" },
                          { id: "specialDiet", label: "Special dietary requirements" },
                          { id: "treats", label: "Healthy treat guidelines" },
                        ].map((option) => (
                          <div key={option.id} className="flex items-center space-x-2">
                            <input
                              type="checkbox"
                              checked={subOptions[option.id]}
                              onChange={() => handleSubOptionChange(option.id)}
                              className="h-4 w-4 text-blue-600 rounded"
                            />
                            <span className="text-sm">{option.label}</span>
                          </div>
                        ))} */}
                        <div className="mt-3">
                          <textarea
                            value={customInputs.dietDetails}
                            onChange={(e) => handleCustomInputChange("dietDetails", e.target.value)}
                            placeholder="Additional diet notes..."
                            className="w-full border border-gray-300 focus:border-secondary2 focus:outline-none p-2 rounded text-sm"
                            rows="2"
                          />
                        </div>
                      </div>
                    )}

                    {sections.exercise && (
                      <div className="mt-4 space-y-2 pl-6 mb-6">
                        <h3 className="font-medium mb-2">Exercise & Physical Wellness Options</h3>
                        {/* {[
                          { id: "dailyExercise", label: "Daily exercise routine" },
                          { id: "physicalTherapy", label: "Physical therapy exercises" },
                          { id: "activityRestrictions", label: "Activity restrictions" },
                          { id: "playTime", label: "Interactive play sessions" },
                        ].map((option) => (
                          <div key={option.id} className="flex items-center space-x-2">
                            <input
                              type="checkbox"
                              checked={subOptions[option.id]}
                              onChange={() => handleSubOptionChange(option.id)}
                              className="h-4 w-4 text-blue-600 rounded"
                            />
                            <span className="text-sm">{option.label}</span>
                          </div>
                        ))} */}
                        <div className="mt-3">
                          <textarea
                            value={customInputs.exerciseDetails}
                            onChange={(e) => handleCustomInputChange("exerciseDetails", e.target.value)}
                            placeholder="Additional exercise notes..."
                            className="w-full border border-gray-300 focus:border-secondary2 focus:outline-none p-2 rounded text-sm"
                            rows="2"
                          />
                        </div>
                      </div>
                    )}

                    {sections.supplements && (
                      <div className="mt-4 space-y-2 pl-6 mb-6">
                        <h3 className="font-medium mb-2">Supplement & Supportive Care Options</h3>
                        {/* {[
                          { id: "vitamins", label: "Vitamin supplementation" },
                          { id: "jointSupport", label: "Joint support supplements" },
                          { id: "digestiveSupport", label: "Digestive health supplements" },
                          { id: "skinCoat", label: "Skin and coat supplements" },
                        ].map((option) => (
                          <div key={option.id} className="flex items-center space-x-2">
                            <input
                              type="checkbox"
                              checked={subOptions[option.id]}
                              onChange={() => handleSubOptionChange(option.id)}
                              className="h-4 w-4 text-blue-600 rounded"
                            />
                            <span className="text-sm">{option.label}</span>
                          </div>
                        ))} */}
                        <div className="mt-3">
                          <textarea
                            value={customInputs.supplementDetails}
                            onChange={(e) => handleCustomInputChange("supplementDetails", e.target.value)}
                            placeholder="Additional supplement notes..."
                            className="w-full border border-gray-300 focus:border-secondary2 focus:outline-none p-2 rounded text-sm"
                            rows="2"
                          />
                        </div>
                      </div>
                    )}

                    {sections.behavioral && (
                      <div className="mt-4 space-y-2 pl-6 mb-6">
                        <h3 className="font-medium mb-2">Behavioral & Training Options</h3>
                        {/* {[
                          { id: "behaviorModification", label: "Behavior modification techniques" },
                          { id: "trainingTips", label: "Training tips and methods" },
                          { id: "socialization", label: "Socialization strategies" },
                          { id: "stressManagement", label: "Stress management techniques" },
                        ].map((option) => (
                          <div key={option.id} className="flex items-center space-x-2">
                            <input
                              type="checkbox"
                              checked={subOptions[option.id]}
                              onChange={() => handleSubOptionChange(option.id)}
                              className="h-4 w-4 text-blue-600 rounded"
                            />
                            <span className="text-sm">{option.label}</span>
                          </div>
                        ))} */}
                        <div className="mt-3">
                          <textarea
                            value={customInputs.behaviorDetails}
                            onChange={(e) => handleCustomInputChange("behaviorDetails", e.target.value)}
                            placeholder="Additional behavioral notes..."
                            className="w-full border border-gray-300 focus:border-secondary2 focus:outline-none p-2 rounded text-sm"
                            rows="2"
                          />
                        </div>
                      </div>
                    )}

                    {sections.homecare && (
                      <div className="mt-4 space-y-2 pl-6 mb-6">
                        <h3 className="font-medium mb-2">Home Care & Grooming Options</h3>
                        {/* {[
                          { id: "groomingSchedule", label: "Regular grooming schedule" },
                          { id: "dentalCare", label: "Daily dental care routine" },
                          { id: "earCleaning", label: "Ear cleaning guidelines" },
                          { id: "nailTrimming", label: "Nail trimming schedule" },
                        ].map((option) => (
                          <div key={option.id} className="flex items-center space-x-2">
                            <input
                              type="checkbox"
                              checked={subOptions[option.id]}
                              onChange={() => handleSubOptionChange(option.id)}
                              className="h-4 w-4 text-blue-600 rounded"
                            />
                            <span className="text-sm">{option.label}</span>
                          </div>
                        ))} */}
                        <div className="mt-3">
                          <textarea
                            value={customInputs.groomingDetails}
                            onChange={(e) => handleCustomInputChange("groomingDetails", e.target.value)}
                            placeholder="Additional grooming notes..."
                            className="w-full border border-gray-300 focus:border-secondary2 focus:outline-none p-2 rounded text-sm"
                            rows="2"
                          />
                        </div>
                      </div>
                    )}

                    {sections.additional && (
                      <div className="mt-4 space-y-2 pl-6 mb-6">
                        <h3 className="font-medium mb-2">Additional Recommendations Options</h3>
                        {/* {[
                          { id: "environmentalChanges", label: "Environmental modifications" },
                          { id: "safetyTips", label: "Home safety tips" },
                          { id: "emergencyPrep", label: "Emergency preparedness" },
                          { id: "followUpSchedule", label: "Follow-up schedule" },
                        ].map((option) => (
                          <div key={option.id} className="flex items-center space-x-2">
                            <input
                              type="checkbox"
                              checked={subOptions[option.id]}
                              onChange={() => handleSubOptionChange(option.id)}
                              className="h-4 w-4 text-blue-600 rounded"
                            />
                            <span className="text-sm">{option.label}</span>
                          </div>
                        ))} */}
                        <div className="mt-3">
                          <textarea
                            value={customInputs.additionalDetails}
                            onChange={(e) => handleCustomInputChange("additionalDetails", e.target.value)}
                            placeholder="Additional recommendations..."
                            className="w-full border border-gray-300 focus:border-secondary2 focus:outline-none p-2 rounded text-sm"
                            rows="2"
                          />
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="p-2 flex flex-col h-full">
                    {showPatientInfo ? (
                      <div className="bg-white rounded-lg shadow-lg w-95 p-5 h-full overflow-y-auto">
                        <div className="flex justify-between items-center mb-4">
                          <h1 className="text-black font-semibold">Base Info</h1>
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
                            <h2 className="text-black font-medium mb-2">sex: {ownerAndPetData?.petDetails?.gender}</h2>
                          </div>
                          <div>
                            <h2 className="text-black font-medium mb-2">
                              Weight:{" "}
                              {ownerAndPetData?.petDetails?.weight ? ownerAndPetData?.petDetails?.weight + "kg" : ""}
                            </h2>
                          </div>
                          <div>
                            <h2 className="text-black font-medium mb-2">
                              Height:{" "}
                              {ownerAndPetData?.petDetails?.height ? ownerAndPetData?.petDetails?.height + "cm" : ""}
                            </h2>
                          </div>
                          <div className="mt-6">
                            <h2 className="text-black text-center font-medium mb-4">Appointments History</h2>
                            <div className="bg-gray-50 p-4 rounded-lg max-h-40 overflow-y-auto">
                              {appointments.length > 0 ? (
                                appointments.map((appointment, index) => (
                                  <div
                                    key={index}
                                    className="text-sm mb-2 p-2 bg-white rounded border-l-4 border-secondary2"
                                  >
                                    <div className="flex justify-between">
                                      <span className="font-medium">
                                        {new Date(appointment.date).toLocaleDateString()}
                                      </span>
                                      <span className="text-gray-600">{appointment.status}</span>
                                    </div>
                                    <div className="text-gray-600 text-xs mt-1">
                                      {appointment.reason || "Regular checkup"}
                                    </div>
                                  </div>
                                ))
                              ) : (
                                <div className="text-gray-500 text-sm text-center py-4">No previous appointments</div>
                              )}
                            </div>
                          </div>
                          <div className="mt-6">
                            <h2 className="text-black text-center font-medium mb-4">Patient Medical History</h2>
                            <div className="bg-gray-50 p-4 rounded-lg space-y-3">
                              <div className="text-sm space-y-2">
                                <div className="flex justify-between">
                                  <span className="font-medium">Previous Visits:</span>
                                  <span className="font-medium">5</span>
                                </div>
                                <div className="flex justify-between">
                                  <span className="font-medium">Last Vaccination:</span>
                                  <span className="font-medium">
                                    {ownerAndPetData?.petDetails?.lastVaccination || "Not recorded"}
                                  </span>
                                </div>
                                <div className="flex justify-between">
                                  <span className="font-medium">Medical Conditions:</span>
                                  <span className="font-medium">
                                    {ownerAndPetData?.petDetails?.medicalConditions || "None"}
                                  </span>
                                </div>
                                <div className="flex justify-between">
                                  <span className="font-medium">Current Medications:</span>
                                  <span className="font-medium">
                                    {ownerAndPetData?.petDetails?.currentMedications || "None"}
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
                          <h2 className="text-md font-bold text-black">Anamnesis Text</h2>
                          <button
                            onClick={togglePatientInfo}
                            className="inline-flex items-center px-3 py-1 bg-secondary2 text-white rounded"
                          >
                            <FaUserAlt className="mr-2" />
                            {showPatientInfo ? "Hide Patient Info" : "View Patient Info"}
                          </button>
                          <div className="flex gap-2">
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
                              value={editableRecommendationText}
                              onChange={setEditableRecommendationText}
                              modules={modules}
                              formats={formats}
                              readOnly={!isEditing}
                              className={`h-[100%] border-0 ${isEditing ? "bg-white" : "bg-gray-100"}`}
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
                    </div>
                    {user?.role === "vet" ? (
                      <div className="flex gap-4">
                        <button
                          type="button"
                          className="inline-flex items-center justify-center rounded-md border border-gray-300 bg-transparent px-4 py-2 text-sm font-medium text-gray-600 hover:bg-gray-100 hover:text-gray-800 transition duration-150"
                          onClick={handleSkip}
                        >
                          Skip
                        </button>
                        <button
                          onClick={handleSubmit}
                          className="inline-flex justify-center rounded border border-transparent bg-secondary px-4 py-2 text-sm font-medium text-white hover:bg-secondary/80"
                        >
                          Save and Complete
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        className="inline-flex items-center justify-center rounded-md border border-gray-300 bg-transparent px-4 py-2 text-sm font-medium text-gray-600 hover:bg-gray-100 hover:text-gray-800 transition duration-150"
                        onClick={handleSkip}
                      >
                        Complete
                      </button>
                    )}
                  </div>
                </div>
              </Dialog.Panel>
            </Transition.Child>
          </div>
        </div>
      </Dialog>
    </Transition>
  )
}

export default HealthRecommendations
