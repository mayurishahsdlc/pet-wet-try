import React, { useEffect, useState } from 'react';
import { Dialog, Transition } from '@headlessui/react';
import { Fragment } from 'react';
import { ChevronLeftIcon, ChevronRightIcon, XMarkIcon } from '@heroicons/react/24/outline';
import { apiGET, apiPOST } from '../../utils/apiHelper';
import { toast } from 'react-toastify';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';
import { IoIosCopy } from "react-icons/io";
import { FaShare } from "react-icons/fa";
import { MdCheckCircle } from "react-icons/md";
import { MdLocalPrintshop } from "react-icons/md";
import { GoDotFill } from "react-icons/go";
import CustomCheckbox from '../../components/CustomCheckbox';
import { jsPDF } from "jspdf";
import { uploadAssetToAWSWeb } from '../../utils/uploadAssetToAWSWeb';
import CircularProgress from '@mui/material/CircularProgress';
import Box from '@mui/material/Box';
import TreatmentStepper from '../../components/stepper/TreatmentStepper';
import { formatProphylaxis } from "../../utils/subprocessFormatters/formatProphylaxis";
import { formatFeeding } from "../../utils/subprocessFormatters/formatFeeding";
import { formatSymptoms } from "../../utils/subprocessFormatters/formatSymptoms";
import { formatPreviousDisease } from "../../utils/subprocessFormatters/formatPreviousDisease";
import { formatOtherPets } from "../../utils/subprocessFormatters/formatOtherPets";
import { formatGeneralExamination } from "../../utils/subprocessFormatters/formatGeneralExamination";
import { formatFurtherExamination } from "../../utils/subprocessFormatters/formatFurtherExamination";
import { formatDiagnosis } from "../../utils/subprocessFormatters/formatDiagnosis";
import { formatMedicationPlan } from "../../utils/subprocessFormatters/formatMedicationPlan";
import { formatRegularAppointments } from "../../utils/subprocessFormatters/formatRegularAppointments";
import { formatSurgery } from "../../utils/subprocessFormatters/formatSurgery";
import { Navigate, useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { formatHealthRecommendations } from "../../utils/subprocessFormatters/formatHealthRecommendations";
import anamnesisIcon from '../../images/treatmentIcons/anamnesis.svg';
import diagnosisIcon from '../../images/treatmentIcons/diagnosis.svg';
import treatmentIcon from '../../images/treatmentIcons/treatment.svg';

const TreatmentPop = ({
  open,
  onClose,
  appointmentId,
  petId,
  hospitalId,
  ownerId,
  setTreatmentResponse,
  vetId,
  setStep = { setStep },
}) => {
  const [treatmentData, setTreatmentData] = useState(null);
  const [noteData, setNoteData] = useState('');
  const [showNoteSection, setShowNoteSection] = useState(false);
  const [showRightPanel, setShowRightPanel] = useState(true);
  const [selectedSubProcesses, setSelectedSubProcesses] = useState([]);
  const [selectedSubProcessesForTreatment, setSelectedSubProcessesForTreatment] = useState([]);
  const [selectedSubProcessesToPrint, setSelectedSubProcessesToPrint] = useState(['medicationPlan', 'regularAppointments']);
  const [shareLoadingGroup, setShareLoadingGroup] = useState(null);
  const [showCompletionPopup, setShowCompletionPopup] = useState(false);
  const [showSummary, setShowSummary] = useState(false);
  const { user } = useSelector((state) => state.auth);
  const [currentStep, setCurrentStep] = useState('home');

  const subprocessFormatters = {
    prophylaxis: formatProphylaxis,
    feeding: formatFeeding,
    symptoms: formatSymptoms,
    previousDisease: formatPreviousDisease,
    otherPets: formatOtherPets,
    generalExamination: formatGeneralExamination,
    furtherExamination: formatFurtherExamination,
    diagnosis: formatDiagnosis,
    medicationPlan: formatMedicationPlan,
    regularAppointments: formatRegularAppointments,
    surgery: formatSurgery,
    healthRecommendations: formatHealthRecommendations
  };

  const isAnamnesisItemCompleted = (type) => {
    if (!treatmentData) return false;

    switch (type) {
      case 'prophylaxis':
        return treatmentData?.prophylaxis?.notes?.trim()?.length > 0;
      case 'feeding':
        return treatmentData?.feeding?.[0]?.notes?.trim()?.length > 0;
      case 'symptoms':
        return treatmentData?.symptoms?.note?.trim()?.length > 0;
      case 'previousDisease':
        return treatmentData?.previousDisease?.note?.trim()?.length > 0;
      case 'otherPets':
        return treatmentData?.otherPets?.note?.trim()?.length > 0;
      default:
        return false;
    }
  };

  const isDiagnosisItemCompleted = (type) => {
    if (!treatmentData) return false;

    switch (type) {
      case 'generalExamination':
        return treatmentData?.generalExamination?.diagnosisText?.trim()?.length > 0;
      case 'furtherExamination':
        return treatmentData?.furtherExamination?.note?.trim()?.length > 0;
      case 'diagnosis':
        return treatmentData?.diagnosis?.notes?.trim()?.length > 0;
      default:
        return false;
    }
  };

  const isTreatmentItemCompleted = (type) => {
    if (!treatmentData) return false;

    switch (type) {
      case 'medicationPlan':
        return treatmentData?.medicationPlan?.note?.trim()?.length > 0;
      case 'regularAppointments':
        return treatmentData?.regularAppointments?.note?.trim()?.length > 0;
      case 'surgery':
        return treatmentData?.surgery?.note?.trim()?.length > 0;
      case 'healthRecommendations':
        return treatmentData?.healthRecommendations?.note?.trim()?.length > 0;
      default:
        return false;
    }
  };

  const isAnamnesisProcessComplete = () => {
    const anamnesisItems = ['prophylaxis', 'feeding', 'symptoms', 'previousDisease', 'otherPets'];
    return anamnesisItems.some(item => isAnamnesisItemCompleted(item));
  };

  const isDiagnosisProcessComplete = () => {
    const diagnosisItems = ['generalExamination', 'furtherExamination', 'diagnosis'];
    return diagnosisItems.some(item => isDiagnosisItemCompleted(item));
  };

  const isTreatmentProcessComplete = () => {
    const treatmentItems = ['medicationPlan', 'regularAppointments', 'surgery', 'healthRecommendations'];
    return treatmentItems.some(item => isTreatmentItemCompleted(item));
  };

  const canEndTreatment = () => {
    const hasAnyAnamnesis = ['prophylaxis', 'feeding', 'symptoms', 'previousDisease', 'otherPets']
      .some(item => isAnamnesisItemCompleted(item));

    const hasAnyDiagnosis = ['generalExamination', 'furtherExamination', 'diagnosis']
      .some(item => isDiagnosisItemCompleted(item));

    const hasAnyTreatment = ['medicationPlan', 'regularAppointments', 'surgery', 'healthRecommendations']
      .some(item => isTreatmentItemCompleted(item));
    return hasAnyAnamnesis || hasAnyDiagnosis || hasAnyTreatment;
  };

  const isAllTreatmentProcessComplete = () => {
    return isAnamnesisProcessComplete() &&
      isDiagnosisProcessComplete() &&
      isTreatmentProcessComplete();
  };

  useEffect(() => {
    if (treatmentData && isAllTreatmentProcessComplete()) {
      setShowSummary(true);
      setCurrentStep('summary');
    }
  }, [treatmentData]);

  const getAllCompletedProcessData = async () => {
    try {
      const allProcesses = [
        'prophylaxis', 'feeding', 'symptoms', 'previousDisease', 'otherPets',
        'generalExamination', 'furtherExamination', 'diagnosis',
        'medicationPlan', 'regularAppointments', 'surgery', 'healthRecommendations'
      ];

      const query = `subProcesses=${allProcesses.join(",")}`;
      const response = await apiGET(`/treatment/get-treatment/${appointmentId}?${query}`);

      if (!response.status) return '';

      const data = response.data.data;
      const formattedChunks = [];

      for (const key of Object.keys(data)) {
        const formatter = subprocessFormatters[key];

        if (!formatter) continue;

        const subprocessData = data[key];
        if (!subprocessData) continue;

        const formattedText = formatter(subprocessData);
        if (formattedText && formattedText.trim()) {
          formattedChunks.push(formattedText.trim());
        }
      }

      return formattedChunks.join("\n\n");
    } catch (error) {
      console.error("Error fetching all treatment data", error);
      return '';
    }
  };

  const formatAppointmentDateTime = (dateTime) => {
    if (!dateTime) return "";
    const date = new Date(dateTime);
    return date.toLocaleString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    });
  };

  const getAppointmentDuration = (startTime, endTime) => {
    if (!startTime || !endTime) return "";
    const start = new Date(startTime);
    const end = new Date(endTime);
    const durationMs = end - start;
    const durationMinutes = Math.floor(durationMs / (1000 * 60));
    return `${durationMinutes} minutes`;
  };

  const getAppointmentStatus = (status) => {
    const statusColors = {
      'Open': 'text-green-600 bg-green-100',
      'Scheduled': 'text-blue-600 bg-blue-100',
      'In Progress': 'text-yellow-600 bg-yellow-100',
      'Completed': 'text-gray-600 bg-gray-100',
      'Cancelled': 'text-red-600 bg-red-100'
    };

    return (
      <span className={`px-2 py-1 rounded-full text-xs font-medium ${statusColors[status] || 'text-gray-600 bg-gray-100'}`}>
        {status}
      </span>
    );
  };

  const [appointmentData, setAppointmentData] = useState(null);

  useEffect(() => {
    const fetchAppointmentData = async () => {
      try {
        const response = await apiGET(`/appointments/${appointmentId}`);
        if (response.status === 200) {
          setAppointmentData(response.data.data);
        }
      } catch (error) {
        console.error('Error fetching appointment data:', error);
      }
    };

    if (appointmentId) {
      fetchAppointmentData();
    }
  }, [appointmentId]);

  const navigate = useNavigate();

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

  const fetchTreatmentDataToCopy = async (subProcesses = []) => {
    try {
      const query = subProcesses.length ? `subProcesses=${subProcesses.join(",")}` : "";
      const response = await apiGET(`/treatment/get-treatment/${appointmentId}?${query}`);

      if (!response.status) return;

      const data = response.data.data;
      const formattedChunks = [];

      for (const key of Object.keys(data)) {
        const formatter = subprocessFormatters[key];

        if (!formatter) {
          console.warn(`No formatter found for subprocess key: ${key}`);
          continue;
        }

        const subprocessData = data[key];
        if (!subprocessData) {
          console.warn(`No data available for subprocess: ${key}`);
          continue;
        }

        const formattedText = formatter(subprocessData);
        if (formattedText && formattedText.trim()) {
          formattedChunks.push(formattedText.trim());
        }
      }

      const dataToCopy = formattedChunks.join("\n\n");
      if (dataToCopy) {
        await navigator.clipboard.writeText(dataToCopy);
        alert("Data copied to clipboard!");
      }
    } catch (error) {
      console.error("Error fetching treatment data", error);
    }
  };

  const fetchAndPrintTreatmentData = async (subProcesses = []) => {
    try {
      const query = subProcesses.length
        ? `subProcesses=${subProcesses.join(",")}`
        : "";
      const response = await apiGET(`/treatment/get-treatment/${appointmentId}?${query}`);

      if (!response.status) return;

      const data = response.data.data;
      const formattedChunks = [];

      for (const key of Object.keys(data)) {
        const formatter = subprocessFormatters[key];

        if (!formatter) {
          console.warn(`No formatter found for subprocess key: ${key}`);
          continue;
        }

        const subprocessData = data[key];
        if (!subprocessData) {
          console.warn(`No data available for subprocess: ${key}`);
          continue;
        }

        let formattedText = formatter(subprocessData);
        if (formattedText && formattedText.trim()) {
          formattedText = formattedText
            .replace(/💊/g, "")
            .replace(/📅/g, "")
            .replace(/🏥/g, "");
          formattedChunks.push(formattedText.trim());
        }
      }

      const dataToPrint = formattedChunks.join("\n\n");

      const doc = new jsPDF({
        orientation: "portrait",
        unit: "pt",
        format: "a4",
      });

      doc.setFontSize(10);

      const margin = 40;
      const pageHeight = doc.internal.pageSize.height;
      const lineHeight = 16;
      let y = margin;

      const lines = doc.splitTextToSize(dataToPrint, 500);

      lines.forEach((line) => {
        if (y + lineHeight > pageHeight - margin) {
          doc.addPage();
          y = margin;
        }
        doc.text(line, margin, y);
        y += lineHeight;
      });

      const pdfBlob = doc.output("blob");
      const file = new File([pdfBlob], "treatment-report.pdf", { type: "application/pdf" });

      const uploadedUrl = await uploadAssetToAWSWeb(file);

      await updateTreatment(uploadedUrl);

      doc.save("treatment-report.pdf");

      console.log("PDF uploaded to:", uploadedUrl);
      return uploadedUrl;

    } catch (error) {
      console.error("Error generating/uploading treatment PDF", error);
    }
  };

  const handleEndTreatmentAPI = async () => {
    try {
      const payload = {
        status: 'completed',
        completedAt: new Date().toISOString(),
        isTreatmentEnded: true
      };

      const response = await apiPOST(
        `/treatment/update-treatment/${appointmentId}`,
        payload
      );

      if (response.status === 200) {
        toast.success('Treatment completed successfully!');
        setShowCompletionPopup(true);
      } else {
        toast.error('Failed to complete treatment');
      }
    } catch (error) {
      console.error('Error ending treatment:', error);
      toast.error('Failed to complete treatment');
    }
  };

  const updateTreatment = async (treatmentPDFUrl) => {
    const payload = {
      treatmentPDFUrl,
    };

    try {
      const response = await apiPOST(
        `/treatment/update-treatment/${appointmentId}`,
        payload
      );

      if (response.status === 200) {
        toast.success('PDF uploaded and treatment updated successfully');
      } else {
        toast.error('Treatment update failed');
      }
    } catch (error) {
      console.error('Error updating treatment with PDF URL', error);
      toast.error('Failed to update treatment');
    }
  };

  const shareSelectedProcesses = async (subProcesses = [], groupKey) => {
    try {
      setShareLoadingGroup(groupKey);

      if (!subProcesses.length) return;

      const query = `subProcesses=${subProcesses.join(",")}`;
      const response = await apiGET(`/treatment/get-treatment/${appointmentId}?${query}`);

      if (!response?.status || !response?.data?.data) {
        toast.error("Failed to fetch treatment data.");
        return;
      }

      const data = response.data.data;
      const formattedChunks = [];

      for (const key of Object.keys(data)) {
        const formatter = subprocessFormatters[key];

        if (!formatter) {
          console.warn(`No formatter for subprocess key: ${key}`);
          continue;
        }

        const subprocessData = data[key];
        if (!subprocessData) {
          console.warn(`No data available for subprocess: ${key}`);
          continue;
        }

        const formattedText = formatter(subprocessData);
        if (formattedText && formattedText.trim()) {
          formattedChunks.push(formattedText.trim());
        }
      }

      const formattedText = formattedChunks.join("\n\n");

      if (!formattedText) {
        toast.warning("No data to share after formatting.");
        return;
      }

      const postPayload = {
        values: subProcesses,
        formattedText,
      };

      const shareResponse = await apiPOST(`/treatment/share-treatment-details/${appointmentId}`, postPayload);

      if (shareResponse?.data?.status && shareResponse?.data?.code === 200) {
        toast.success(shareResponse.data.msg || "Shared successfully.");
      } else {
        toast.error(shareResponse?.data?.msg || "Failed to share treatment.");
      }

    } catch (error) {
      console.error("Error sharing treatment data:", error);
      toast.error("Failed to share treatment data.");
    } finally {
      setShareLoadingGroup(null);
    }
  };

  useEffect(() => {
    const fetchTreatmentData = async () => {
      try {
        const response = await apiGET(
          `/treatment/get-treatment/${appointmentId}`,
        );
        const isDataEmpty = response.status === false || response.status >= 400;
        if (setTreatmentResponse) {
          setTreatmentResponse({
            ...response,
            isDataEmpty: isDataEmpty
          });
        }
        if (response.status) {
          setTreatmentData(response.data.data);
        }
      } catch (error) {
        console.error('Error fetching treatment data', error);
      }
    };

    fetchTreatmentData();
  }, [appointmentId, setTreatmentResponse]);

  const isStepCompleted = (step) => {
    if (!treatmentData) return false;

    switch (step) {
      case 'anamnesis':
        return treatmentData.otherPets !== undefined;
      case 'diagnosis':
        return treatmentData.generalExamination !== undefined;
      case 'treatment':
        return treatmentData.surgery !== undefined;
      default:
        return false;
    }
  };

  const getStepStyle = (step) => {
    return 'bg-white text-black p-4';
  };

  const handleNoteClick = (type) => {
    if (type === 'prophylaxis') {
      setNoteData(treatmentData?.prophylaxis?.notes || 'No Summary found');
    } else if (type === 'feeding') {
      setNoteData(treatmentData?.feeding?.[0]?.notes || 'No Summary found');
    } else if (type === 'symptoms') {
      setNoteData(treatmentData?.symptoms?.note || 'No Summary found');
    } else if (type === 'previousDisease') {
      setNoteData(treatmentData?.previousDisease?.note || 'No Summary found');
    } else if (type === 'otherPets') {
      setNoteData(treatmentData?.otherPets?.note || 'No Summary found');
    } else if (type === 'generalExamination') {
      setNoteData(
        treatmentData?.generalExamination?.diagnosisText || 'No Summary found',
      );
    } else if (type === 'furtherExamination') {
      setNoteData(
        treatmentData?.furtherExamination?.note || 'No Summary found',
      );
    } else if (type === 'diagnosis') {
      setNoteData(treatmentData?.diagnosis?.notes || 'No Summary found');
    } else if (type === 'medicationPlan') {
      setNoteData(treatmentData?.medicationPlan?.note || 'No Summary found');
    } else if (type === 'regularAppointments') {
      setNoteData(
        treatmentData?.regularAppointments?.note || 'No Summary found',
      );
    } else if (type === 'surgery') {
      setNoteData(treatmentData?.surgery?.note || 'No Summary found');
    } else if (type === 'healthRecommendations') {
      setNoteData(treatmentData?.healthRecommendations?.note || 'No Summary found');
    }
    setShowNoteSection(true);
  };

  const handleCancel = () => {
    setShowNoteSection(false);
  };

  const handleEndTreatment = () => {
    handleEndTreatmentAPI();
  };

  const getPetAge = (dob) => {
    if (!dob) return "";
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

  const SummaryView = () => {
    const [summaryData, setSummaryData] = useState('');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
      const loadSummaryData = async () => {
        setLoading(true);
        const data = await getAllCompletedProcessData();
        setSummaryData(data);
        setLoading(false);
      };

      loadSummaryData();
    }, []);

    const handleCopyAllData = async () => {
      if (summaryData) {
        await navigator.clipboard.writeText(summaryData);
        toast.success("Complete treatment summary copied to clipboard!");
      }
    };

    const handleShareAllData = async () => {
      try {
        const allProcesses = [
          'prophylaxis', 'feeding', 'symptoms', 'previousDisease', 'otherPets',
          'generalExamination', 'furtherExamination', 'diagnosis',
          'medicationPlan', 'regularAppointments', 'surgery', 'healthRecommendations'
        ];

        await shareSelectedProcesses(allProcesses, 'summary');
      } catch (error) {
        console.error("Error sharing summary:", error);
      }
    };

    const handlePrintAllData = async () => {
      try {
        const allProcesses = [
          'prophylaxis', 'feeding', 'symptoms', 'previousDisease', 'otherPets',
          'generalExamination', 'furtherExamination', 'diagnosis',
          'medicationPlan', 'regularAppointments', 'surgery', 'healthRecommendations'
        ];

        await fetchAndPrintTreatmentData(allProcesses);
      } catch (error) {
        console.error("Error printing summary:", error);
      }
    };

    return (
      <div className="flex flex-col lg:grid lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg p-6 order-2 lg:order-1">
          <div className='flex justify-center items-center mb-6'>
            <div className="text-center p-2 sm:p-4 rounded-2xl text-white bg-secondary text-base sm:text-xl font-semibold">
              ✅ Treatment Complete - Summary
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* <div>
              <div className="mb-4 sm:mb-6 border-2 p-3 sm:p-4 rounded-md border-green-500 bg-green-50">
                <h2 className="text-base sm:text-lg font-medium mb-3 text-green-800">Summary Actions</h2>
                <div className="flex flex-col gap-3">
                  <button
                    onClick={handleCopyAllData}
                    className="flex items-center justify-center gap-2 bg-blue-500 text-white py-2 px-4 rounded hover:bg-blue-600 transition text-sm"
                  >
                    <IoIosCopy />
                    Copy Complete Summary
                  </button>
                  <button
                    onClick={handleShareAllData}
                    className="flex items-center justify-center gap-2 bg-green-500 text-white py-2 px-4 rounded hover:bg-green-600 transition text-sm"
                    disabled={shareLoadingGroup === 'summary'}
                  >
                    <FaShare />
                    Share Complete Summary
                    {shareLoadingGroup === 'summary' && (
                      <CircularProgress color="inherit" size={16} />
                    )}
                  </button>
                  <button
                    onClick={handlePrintAllData}
                    className="flex items-center justify-center gap-2 bg-purple-400 text-white py-2 px-4 rounded hover:bg-purple-500 transition text-sm"
                  >
                    <MdLocalPrintshop />
                    Print Complete Summary
                  </button>
                </div>
              </div>
            </div> */}

            {/* <div className="mb-4 sm:mb-6 border-2 p-3 sm:p-4 rounded-md border-secondary2">
              <div>
                <div className='flex flex-col sm:flex-row sm:justify-between sm:items-center mb-2 gap-2 sm:gap-0'>
                  <h2 className="text-base sm:text-lg font-medium">Complete Treatment Summary</h2>
                </div>
                <div className="border rounded-md">
                  {loading ? (
                    <div className="flex justify-center items-center h-96">
                      <CircularProgress />
                    </div>
                  ) : (
                    <ReactQuill
                      value={summaryData}
                      readOnly={true}
                      modules={{ toolbar: false }}
                      className="h-96"
                    />
                  )}
                </div>
              </div>
            </div> */}
          </div>

          {/* ADD THE COMPLETED PROCESS SECTIONS HERE */}
          <div className="mt-6">
            {/* Anamnesis Section */}
            {isAnamnesisProcessComplete() && (
              <div className="mb-6 sm:mb-9 border-2 p-3 sm:p-4 rounded-md border-secondary2">
                <div>
                  <div className='flex flex-col sm:flex-row sm:justify-between sm:items-center mb-2 gap-2 sm:gap-0'>
                    <h2 className="text-base sm:text-lg font-medium">Anamnesis Text</h2>
                    <div className='flex gap-2 self-end sm:self-auto'>
                      <div className='text-lg sm:text-xl cursor-pointer'>
                        <IoIosCopy className="cursor-pointer" title="Check items to Copy"
                          onClick={() => fetchTreatmentDataToCopy(
                            selectedSubProcesses.filter(item => ['prophylaxis', 'feeding', 'symptoms', 'previousDisease', 'otherPets'].includes(item)))}
                        />
                      </div>
                      <div className='text-lg sm:text-xl cursor-pointer'>
                        <FaShare className="cursor-pointer" title="Check items to Share"
                          onClick={() => shareSelectedProcesses(
                            selectedSubProcesses.filter(item => ['prophylaxis', 'feeding', 'symptoms', 'previousDisease', 'otherPets'].includes(item)), 'anamnesis')}
                        />
                        {shareLoadingGroup === 'anamnesis' && (
                          <Box sx={{ display: 'flex' }}>
                            <CircularProgress color="white" size={22} />
                          </Box>
                        )}
                      </div>
                    </div>
                  </div>
                  <ul className="space-y-0">
                    {['prophylaxis', 'feeding', 'symptoms', 'previousDisease', 'otherPets'].map((item) => (
                      <li key={item} className="flex justify-center items-center">
                        {isAnamnesisItemCompleted(item) ?
                          <MdCheckCircle className='text-green-500 w-4 sm:w-5 ml-1' /> :
                          <GoDotFill className='ml-1 text-sm sm:text-base' />
                        }
                        <button
                          className="w-full text-left text-sm sm:text-base rounded-md py-1 px-2 hover:bg-gray-100 hover:text-secondary2 transition"
                          onClick={() => handleNoteClick(item)}
                        >
                          <div className='flex justify-between items-center'>
                            {item === 'prophylaxis' ? 'Prophylaxis' :
                              item === 'feeding' ? 'Feeding' :
                                item === 'symptoms' ? 'Symptoms' :
                                  item === 'previousDisease' ? 'Previous Disease' :
                                    item === 'otherPets' ? 'Other Pets' : ""}
                          </div>
                        </button>
                        <div className='ml-2 mr-1'>
                          {isAnamnesisItemCompleted(item) && (
                            <input
                              type="checkbox"
                              checked={selectedSubProcesses.includes(item)}
                              onChange={() => {
                                setSelectedSubProcesses((prev) =>
                                  prev.includes(item)
                                    ? prev.filter((p) => p !== item)
                                    : [...prev, item]
                                );
                              }}
                              className="form-checkbox h-3 w-3 sm:h-4 sm:w-4 text-teal-500"
                            />
                          )}
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            {/* Diagnosis Section */}
            {isDiagnosisProcessComplete() && (
              <div className="mb-4 sm:mb-6 border-2 p-2 sm:p-3 rounded-md border-secondary2">
                <div>
                  <div className='flex flex-col sm:flex-row sm:justify-between sm:items-center mb-2 gap-2 sm:gap-0'>
                    <h2 className="text-black text-base sm:text-lg font-medium">Diagnosis Text</h2>
                    <div className='flex gap-2 self-end sm:self-auto'>
                      <div className='text-lg sm:text-xl cursor-pointer'>
                        <IoIosCopy className="cursor-pointer" title="Check items to Copy"
                          onClick={() => fetchTreatmentDataToCopy(
                            selectedSubProcesses.filter(item => ['generalExamination', 'furtherExamination', 'diagnosis'].includes(item)))} />
                      </div>
                      <div className='text-lg sm:text-xl cursor-pointer'>
                        <FaShare className="cursor-pointer" title="Check items to Share"
                          onClick={() => shareSelectedProcesses(
                            selectedSubProcesses.filter(item => ['generalExamination', 'furtherExamination', 'diagnosis'].includes(item)), 'diagnosis')}
                        />
                        {shareLoadingGroup === 'diagnosis' && (
                          <Box sx={{ display: 'flex' }}>
                            <CircularProgress color="white" size={22} />
                          </Box>
                        )}
                      </div>
                    </div>
                  </div>
                  <ul className="space-y-0">
                    {['generalExamination', 'furtherExamination', 'diagnosis'].map((item) => (
                      <li key={item} className="flex justify-center items-center">
                        {isDiagnosisItemCompleted(item) ?
                          <MdCheckCircle className='text-green-500 w-4 sm:w-5 ml-1' /> :
                          <GoDotFill className='ml-1 text-sm sm:text-base' />
                        }
                        <button
                          className="w-full text-left text-sm sm:text-base rounded-md py-1 px-2 hover:bg-gray-100 hover:text-secondary2 transition"
                          onClick={() => handleNoteClick(item)}
                        >
                          <div className='flex justify-between'>
                            {item === 'generalExamination' ? 'General Examination'
                              : item === 'furtherExamination' ? 'Further Examination' : 'Diagnosis'}
                          </div>
                        </button>
                        <div className='ml-2 mr-1'>
                          {isDiagnosisItemCompleted(item) && (
                            <input
                              type="checkbox"
                              checked={selectedSubProcesses.includes(item)}
                              onChange={() => {
                                setSelectedSubProcesses((prev) =>
                                  prev.includes(item)
                                    ? prev.filter((p) => p !== item)
                                    : [...prev, item]
                                );
                              }}
                              className="form-checkbox h-3 w-3 sm:h-4 sm:w-4 text-teal-500"
                            />
                          )}
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            {/* Treatment Section */}
            {isTreatmentProcessComplete() && (
              <div className="mb-4 sm:mb-6 border-2 p-2 sm:p-3 rounded-md border-secondary2">
                <div>
                  <div className='flex flex-col sm:flex-row sm:items-center sm:justify-between mb-2 gap-2 sm:gap-0'>
                    <h2 className="text-black text-base sm:text-lg font-medium">Treatment Text</h2>
                    <div className='flex gap-2 self-end sm:self-auto'>
                      <div className='text-lg sm:text-xl cursor-pointer'>
                        <IoIosCopy
                          className="cursor-pointer"
                          title="Check items to Copy"
                          onClick={() => fetchTreatmentDataToCopy(selectedSubProcessesForTreatment)}
                        />
                      </div>
                      <div className='text-lg sm:text-xl cursor-pointer'>
                        <FaShare className="cursor-pointer" title="Check items to Share"
                          onClick={() => shareSelectedProcesses(selectedSubProcessesForTreatment, 'treatment')}
                        />
                        {shareLoadingGroup === 'treatment' && (
                          <Box sx={{ display: 'flex' }}>
                            <CircularProgress color="white" size={22} />
                          </Box>
                        )}
                      </div>
                      <div className='text-lg sm:text-xl cursor-pointer'>
                        <MdLocalPrintshop className="cursor-pointer" title="Check items to Print"
                          onClick={() => fetchAndPrintTreatmentData(
                            selectedSubProcessesToPrint.filter(item => ['medicationPlan', 'regularAppointments', 'surgery'].includes(item)))}
                        />
                      </div>
                    </div>
                  </div>
                  <ul className="space-y-0">
                    {['medicationPlan', 'regularAppointments', 'surgery', 'healthRecommendations'].map((item) => (
                      <li key={item} className="flex justify-center items-center">
                        {isTreatmentItemCompleted(item) ?
                          <MdCheckCircle className='text-green-500 w-4 sm:w-5 ml-1' /> :
                          <GoDotFill className='ml-1 text-sm sm:text-base' />
                        }
                        <button
                          className="w-full text-left text-sm sm:text-base rounded-md py-1 px-2 hover:bg-gray-100 hover:text-secondary2 transition"
                          onClick={() => handleNoteClick(item)}
                        >
                          <div className='flex justify-between'>
                            {item === 'medicationPlan' ? 'Medication Plan'
                              : item === 'regularAppointments' ? 'Regular Appointments'
                                : item === 'surgery' ? 'Surgery'
                                  : item === 'healthRecommendations' ? 'Health Recommendations'
                                    : ""}
                          </div>
                        </button>
                        <div className='ml-1 sm:ml-2 mr-1'>
                          {isTreatmentItemCompleted(item) && (
                            <input
                              type="checkbox"
                              checked={selectedSubProcessesForTreatment.includes(item)}
                              onChange={() => {
                                setSelectedSubProcessesForTreatment((prev) =>
                                  prev.includes(item) ? prev.filter((p) => p !== item) : [...prev, item]
                                );
                              }}
                              className="form-checkbox h-3 w-3 sm:h-4 sm:w-4 text-teal-500"
                            />
                          )}
                        </div>
                        <div className='ml-1 sm:ml-2 mr-1'>
                          {isTreatmentItemCompleted(item) && (
                            <input
                              type="checkbox"
                              checked={selectedSubProcessesToPrint.includes(item)}
                              className="form-checkbox h-3 w-3 sm:h-4 sm:w-4 text-teal-500"
                              onChange={() => {
                                if (item === 'surgery') {
                                  setSelectedSubProcessesToPrint((prev) =>
                                    prev.includes(item)
                                      ? prev.filter((p) => p !== item)
                                      : [...prev, item]
                                  );
                                }
                              }}
                            />
                          )}
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </div>

          {/* Navigation Buttons */}
          <div className="flex justify-center gap-4 mt-6">
            <button
              className="bg-gray-400 text-white rounded-md py-2 px-6 hover:bg-gray-500 transition text-sm"
              onClick={() => {
                setShowSummary(false);
                setCurrentStep('home');
              }}
            >
              Back to Overview
            </button>
            {user?.role === "vet" && (
              <button
                onClick={handleEndTreatment}
                className="bg-buttonPrimary text-white py-2 px-6 rounded-md hover:bg-buttonPrimary transition text-sm"
              >
                End Treatment
              </button>
            )}
          </div>
        </div>

        {/* Patient Info Panel */}
        <div className="relative lg:pl-6 order-1 lg:order-2">
          <div className="bg-white rounded-lg p-2 sm:p-6">
            <h1 className="text-center text-black font-semibold mb-4 sm:mb-6 text-lg sm:text-xl">
              Patient Info
            </h1>

            <div className="space-y-4 sm:space-y-6">
              <div className='mb-6 p-4 rounded-md border-secondary2 text-sm sm:text-base'>
                <div>
                  <h2 className="mb-2 break-words">
                    <span className="text-secondary2 font-medium">Clinic Pet ID: </span>
                    <span className="font-medium">{ownerAndPetData?.petDetails?._id}</span>
                  </h2>
                </div>

                <div>
                  <h2 className="mb-2 break-words">
                    <span className="text-secondary2 font-medium">FitPez Pet ID: </span>
                    <span className="font-medium">{ownerAndPetData?.petDetails?._id}</span>
                  </h2>
                </div>

                <div>
                  <h2 className="mb-2 break-words">
                    <span className="text-secondary2 font-medium">FitPez User ID: </span>
                    <span className="font-medium">{ownerAndPetData?.petOwnerDetails?._id}</span>
                  </h2>
                </div>

                <div>
                  <h2 className="text-black font-medium mb-2 break-words">
                    <span className='text-secondary2 font-medium'>Owner:</span>{' '}
                    {ownerAndPetData?.petOwnerDetails?.surName} {ownerAndPetData?.petOwnerDetails?.firstName}
                  </h2>
                </div>

                <div>
                  <h2 className="text-black font-medium mb-2 break-words">
                    <span className='text-secondary2 font-medium'>Pet:</span>  {ownerAndPetData?.petDetails?.petName}
                  </h2>
                </div>

                <div>
                  <h2 className="text-black font-medium mb-2 break-words">
                    <span className='text-secondary2 font-medium'>Age:</span>  {getPetAge(ownerAndPetData?.petDetails?.dateOfBirth)}
                  </h2>
                </div>

                <div>
                  <h2 className="text-black font-medium mb-2 break-words">
                    <span className='text-secondary2 font-medium'>Breed:</span>  {ownerAndPetData?.petDetails?.petBreed}
                  </h2>
                </div>

                <div>
                  <h2 className="text-black font-medium mb-2 break-words">
                    <span className='text-secondary2 font-medium'>Sex:</span>  {ownerAndPetData?.petDetails?.gender}
                  </h2>
                </div>

                <div>
                  <h2 className="text-black font-medium mb-2 break-words">
                    <span className='text-secondary2 font-medium'>Weight:</span>  {ownerAndPetData?.petDetails?.weight ? ownerAndPetData?.petDetails?.weight + "kg" : ""}
                  </h2>
                </div>

                <div>
                  <h2 className="text-black font-medium mb-2 break-words">
                    <span className='text-secondary2 font-medium'>Height:</span>  {ownerAndPetData?.petDetails?.height ? ownerAndPetData?.petDetails?.height + "cm" : ""}
                  </h2>
                </div>
              </div>

              <div className="mt-4 sm:mt-6">
                <h2 className="text-black text-center font-medium mb-3 sm:mb-4 text-base sm:text-lg">
                  Treatment Summary
                </h2>
                <div className="bg-green-50 p-3 sm:p-4 rounded-lg space-y-3 text-sm sm:text-base border-2 border-green-200">
                  <div className="space-y-2">
                    <div className="flex flex-col sm:flex-row sm:justify-between">
                      <span className="text-green-700 font-medium mb-1 sm:mb-0">Status:</span>
                      <span className="font-medium text-left sm:text-right text-green-600">✅ Complete</span>
                    </div>

                    <div className="flex flex-col sm:flex-row sm:justify-between">
                      <span className="text-green-700 font-medium mb-1 sm:mb-0">Completed Processes:</span>
                      <span className="font-medium text-left sm:text-right text-green-600">All 3 Processes</span>
                    </div>

                    <div className="flex flex-col sm:flex-row sm:justify-between">
                      <span className="text-green-700 font-medium mb-1 sm:mb-0">Completed At:</span>
                      <span className="font-medium text-left sm:text-right text-green-600">
                        {new Date().toLocaleString()}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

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
              <Dialog.Panel className="w-full max-w-7xl transform overflow-hidden rounded-2xl bg-white p-6 text-left align-middle shadow-xl transition-all">
                <div className="relative mb-4">
                  <Dialog.Title
                    as="h3"
                    className="text-lg sm:text-xl font-semibold leading-6 text-gray-900 text-center pr-8 sm:pr-0"
                  >
                    Appointment Details
                  </Dialog.Title>
                  <button
                    type="button"
                    className="absolute top-0 right-0 rounded-md bg-white text-gray-400 hover:text-gray-500 focus:outline-none p-1"
                    onClick={onClose}
                  >
                    <XMarkIcon className="h-5 w-5 sm:h-6 sm:w-6" aria-hidden="true" />
                  </button>
                </div>

                <TreatmentStepper
                  currentStep={currentStep}
                  setStep={setStep}
                  isAnamnesisComplete={isAnamnesisProcessComplete()}
                  isDiagnosisComplete={isDiagnosisProcessComplete()}
                  isTreatmentComplete={isTreatmentProcessComplete()}
                  isAllProcessesComplete={isAllTreatmentProcessComplete()}
                  isSummaryComplete={isAllTreatmentProcessComplete()}
                  showSummary={showSummary || isAllTreatmentProcessComplete()}
                  onSummaryClick={() => {
                    setShowSummary(true);
                    setCurrentStep('summary');
                  }}
                />

                {showSummary ? (
                  <SummaryView />
                ) : (
                  <div className="flex flex-col lg:grid lg:grid-cols-2 gap-6">
                    {/* Left Panel - Original Content */}
                    <div className="bg-white rounded-lg p-6 order-2 lg:order-1">
                      <div className='flex justify-center items-center'>
                        <button onClick={() => {
                          setStep(2);
                          setCurrentStep('anamnesis');
                        }}
                          className=" text-center p-2 sm:p-4  rounded-2xl  text-white bg-secondary2 text-base sm:text-xl font-semibold mb-6">
                          Start Treatment Process
                        </button>
                      </div>
                      <p className="text-center text-gray-600 text-sm font-light mb-6">
                        or click on a sub process below
                      </p>

                      {isAllTreatmentProcessComplete() && (
                        <div className="flex justify-center items-center mb-6">
                          <button
                            onClick={() => {
                              setShowSummary(true);
                              setCurrentStep('summary');
                            }}
                            className="text-center p-2 sm:p-4 rounded-2xl text-white bg-green-500 text-base sm:text-xl font-semibold transition-colors"
                          >
                            View Complete Summary
                          </button>
                        </div>
                      )}

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <div
                            className="mb-4 sm:mb-6 border-2 p-3 sm:p-4 rounded-md border-secondary2"
                          >
                            <h2 className="flex items-center justify-between text-base sm:text-lg font-medium mb-2 sm:mb-3">
                              Anamnesis Process
                              <img src={anamnesisIcon} alt="icon" className="w-8 h-8" />
                            </h2>
                            <ul className="list-decimal pl-4 sm:pl-5 space-y-2 sm:space-y-3 marker:text-secondary2">
                              <li>
                                <span
                                  onClick={() => {
                                    setStep(2);
                                    setCurrentStep('anamnesis');
                                  }}
                                  className="text-secondary2 hover:underline cursor-pointer text-sm sm:text-base"
                                >
                                  Prophylaxis
                                </span>
                              </li>
                              <li>
                                <span
                                  onClick={() => setStep(3)}
                                  className="text-secondary2 hover:underline cursor-pointer text-sm sm:text-base"
                                >
                                  Feeding
                                </span>
                              </li>
                              <li>
                                <span
                                  onClick={() => setStep(4)}
                                  className="text-secondary2 hover:underline cursor-pointer text-sm sm:text-base"
                                >
                                  Symptoms
                                </span>
                              </li>
                              <li>
                                <span
                                  onClick={() => setStep(5)}
                                  className="text-secondary2 hover:underline cursor-pointer text-sm sm:text-base"
                                >
                                  Previous Disease
                                </span>
                              </li>
                              <li>
                                <span
                                  onClick={() => setStep(6)}
                                  className="text-secondary2 hover:underline cursor-pointer text-sm sm:text-base"
                                >
                                  Other Pets
                                </span>
                              </li>
                            </ul>
                          </div>

                          <div
                            className={`mb-4 sm:mb-6 border-2 p-3 sm:p-4 rounded-md border-secondary2 ${getStepStyle('diagnosis')}`}
                          >
                            <h2 className="flex items-center justify-between text-black text-base sm:text-lg font-medium mb-2">
                              Diagnosis Process
                              <img src={diagnosisIcon} alt="Diagnosis Icon" className="w-8 h-8" />
                            </h2>
                            <ul className="list-decimal pl-4 sm:pl-5 space-y-2 sm:space-y-3 marker:text-secondary2">
                              <li>
                                <span
                                  onClick={() => {
                                    setStep("generalExamination");
                                    setCurrentStep('diagnosis');
                                  }}
                                  className="text-secondary2 hover:underline cursor-pointer text-sm sm:text-base"
                                >
                                  General Examination
                                </span>
                              </li>
                              <li>
                                <span
                                  onClick={() => setStep("diagnosisFurtherExamination")}
                                  className="text-secondary2 hover:underline cursor-pointer text-sm sm:text-base"
                                >
                                  Further Examination
                                </span>
                              </li>
                              <li>
                                <span
                                  onClick={() => setStep("furtherExam")}
                                  className="text-secondary2 hover:underline cursor-pointer text-sm sm:text-base"
                                >
                                  Diagnosis
                                </span>
                              </li>
                            </ul>
                          </div>

                          <div
                            className={`mb-4 sm:mb-6 border-2 p-3 sm:p-4 rounded-md border-secondary2 ${getStepStyle('treatment')}`}
                          >
                            <h2 className="flex items-center justify-between text-black text-base sm:text-lg font-medium mb-2">
                              Treatment Process
                              <img src={treatmentIcon} alt="Treatment Icon" className="w-8 h-8" />
                            </h2>
                            <ul className="list-decimal pl-4 sm:pl-5 space-y-2 sm:space-y-3 marker:text-secondary2">
                              <li>
                                <span
                                  onClick={() => {
                                    setStep("medicationPlan");
                                    setCurrentStep('treatment');
                                  }}
                                  className="text-secondary2 hover:underline cursor-pointer text-sm sm:text-base"
                                >
                                  Medication Plan
                                </span>
                              </li>
                              <li>
                                <span
                                  onClick={() => setStep("regularAppointment")}
                                  className="text-secondary2 hover:underline cursor-pointer text-sm sm:text-base"
                                >
                                  Regular Appointments
                                </span>
                              </li>
                              <li>
                                <span
                                  onClick={() => setStep("surgery")}
                                  className="text-secondary2 hover:underline cursor-pointer text-sm sm:text-base"
                                >
                                  Surgery
                                </span>
                              </li>
                              <li>
                                <span
                                  onClick={() => setStep("healthRecommendations")}
                                  className="text-secondary2 hover:underline cursor-pointer text-sm sm:text-base"
                                >
                                  Health Recommendations
                                </span>
                              </li>
                            </ul>
                          </div>
                        </div>

                        <div>
                          {isAnamnesisProcessComplete() && (
                            <div className="mb-6 sm:mb-9 border-2 p-3 sm:p-4 rounded-md border-secondary2">
                              <div>
                                <div className='flex flex-col sm:flex-row sm:justify-between sm:items-center mb-2 gap-2 sm:gap-0'>
                                  <h2 className="text-base sm:text-lg font-medium">Anamnesis Text</h2>
                                  <div className='flex gap-2 self-end sm:self-auto'>
                                    <div className='text-lg sm:text-xl cursor-pointer'>
                                      <IoIosCopy className="cursor-pointer" title="Check items to Copy"
                                        onClick={() => fetchTreatmentDataToCopy(
                                          selectedSubProcesses.filter(item => ['prophylaxis', 'feeding', 'symptoms', 'previousDisease', 'otherPets'].includes(item)))}
                                      />
                                    </div>
                                    <div className='text-lg sm:text-xl cursor-pointer'>
                                      <FaShare className="cursor-pointer" title="Check items to Share"
                                        onClick={() => shareSelectedProcesses(
                                          selectedSubProcesses.filter(item => ['prophylaxis', 'feeding', 'symptoms', 'previousDisease', 'otherPets'].includes(item)), 'anamnesis')}
                                      />
                                      {shareLoadingGroup === 'anamnesis' && (
                                        <Box sx={{ display: 'flex' }}>
                                          <CircularProgress color="white" size={22} />
                                        </Box>
                                      )}
                                    </div>
                                  </div>
                                </div>
                                <ul className="space-y-0">
                                  {['prophylaxis', 'feeding', 'symptoms', 'previousDisease', 'otherPets'].map((item) => (
                                    <li key={item} className="flex justify-center items-center">
                                      {
                                        isAnamnesisItemCompleted(item) ? <MdCheckCircle className='text-green-500 w-4 sm:w-5 ml-1' /> : <GoDotFill className='ml-1 text-sm sm:text-base' />
                                      }
                                      <button
                                        className="w-full text-left text-sm sm:text-base rounded-md py-1 px-2 hover:bg-gray-100 hover:text-secondary2 transition"
                                        onClick={() => handleNoteClick(item)}
                                      >
                                        <div className='flex justify-between items-center'>
                                          {
                                            item === 'prophylaxis' ? 'Prophylaxis' :
                                              item === 'feeding' ? 'Feeding' :
                                                item === 'symptoms' ? 'Symptoms' :
                                                  item === 'previousDisease' ? 'Previous Disease' :
                                                    item === 'otherPets' ? 'Other Pets' : ""
                                          }
                                        </div>
                                      </button>
                                      <div className='ml-2 mr-1'>
                                        {isAnamnesisItemCompleted(item) ? <input
                                          type="checkbox"
                                          checked={selectedSubProcesses.includes(item)}
                                          onChange={() => {
                                            setSelectedSubProcesses((prev) =>
                                              prev.includes(item)
                                                ? prev.filter((p) => p !== item)
                                                : [...prev, item]
                                            );
                                          }}
                                          className="form-checkbox h-3 w-3 sm:h-4 sm:w-4 text-teal-500"
                                        />
                                          : ""}
                                      </div>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            </div>
                          )}
                          {isDiagnosisProcessComplete() && (
                            <div className="mb-4 sm:mb-6 border-2 p-2 sm:p-3 rounded-md border-secondary2">
                              <div>
                                <div className='flex flex-col sm:flex-row sm:justify-between sm:items-center mb-2 gap-2 sm:gap-0'>
                                  <h2 className="text-black text-base sm:text-lg font-medium">Diagnosis Text</h2>
                                  <div className='flex gap-2 self-end sm:self-auto'>
                                    <div className='text-lg sm:text-xl cursor-pointer'>
                                      <IoIosCopy className="cursor-pointer" title="Check items to Copy"
                                        onClick={() => fetchTreatmentDataToCopy(
                                          selectedSubProcesses.filter(item => ['generalExamination', 'furtherExamination', 'diagnosis'].includes(item)))} />
                                    </div>
                                    <div className='text-lg sm:text-xl cursor-pointer'>
                                      <FaShare className="cursor-pointer" title="Check items to Share"
                                        onClick={() => shareSelectedProcesses(
                                          selectedSubProcesses.filter(item => ['generalExamination', 'furtherExamination', 'diagnosis'].includes(item)), 'diagnosis')}
                                      />
                                      {shareLoadingGroup === 'diagnosis' && (
                                        <Box sx={{ display: 'flex' }}>
                                          <CircularProgress color="white" size={22} />
                                        </Box>
                                      )}
                                    </div>
                                  </div>
                                </div>
                                <ul className="space-y-0">
                                  {['generalExamination', 'furtherExamination', 'diagnosis'].map((item) => (
                                    <li key={item} className="flex justify-center items-center">
                                      {
                                        isDiagnosisItemCompleted(item) ? <MdCheckCircle className='text-green-500 w-4 sm:w-5 ml-1' /> : <GoDotFill className='ml-1 text-sm sm:text-base' />
                                      }
                                      <button
                                        className="w-full text-left text-sm sm:text-base rounded-md py-1 px-2 hover:bg-gray-100 hover:text-secondary2 transition"
                                        onClick={() => handleNoteClick(item)}
                                      >
                                        <div className='flex justify-between'>
                                          {
                                            item === 'generalExamination' ? 'General Examination'
                                              : item === 'furtherExamination' ? 'Further Examination' : 'Diagnosis'
                                          }
                                        </div>
                                      </button>
                                      <div className='ml-2 mr-1'>
                                        {isDiagnosisItemCompleted(item) ?
                                          <input
                                            type="checkbox"
                                            checked={selectedSubProcesses.includes(item)}
                                            onChange={() => {
                                              setSelectedSubProcesses((prev) =>
                                                prev.includes(item)
                                                  ? prev.filter((p) => p !== item)
                                                  : [...prev, item]
                                              );
                                            }}
                                            className="form-checkbox h-3 w-3 sm:h-4 sm:w-4 text-teal-500"
                                          />
                                          : ""}
                                      </div>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            </div>
                          )}
                          {isTreatmentProcessComplete() && (
                            <div className="mb-4 sm:mb-6 border-2 p-2 sm:p-3 rounded-md border-secondary2">
                              <div>
                                <div className='flex flex-col sm:flex-row sm:items-center sm:justify-between mb-2 gap-2 sm:gap-0'>
                                  <h2 className="text-black text-base sm:text-lg font-medium">Treatment Text</h2>
                                  <div className='flex gap-2 self-end sm:self-auto'>
                                    <div className='text-lg sm:text-xl cursor-pointer'>
                                      <IoIosCopy
                                        className="cursor-pointer"
                                        title="Check items to Copy"
                                        onClick={() => fetchTreatmentDataToCopy(selectedSubProcessesForTreatment)}
                                      />
                                    </div>
                                    <div className='text-lg sm:text-xl cursor-pointer'>
                                      <FaShare className="cursor-pointer" title="Check items to Share"
                                        onClick={() => shareSelectedProcesses(selectedSubProcessesForTreatment, 'treatment')}
                                      />
                                      {shareLoadingGroup === 'treatment' && (
                                        <Box sx={{ display: 'flex' }}>
                                          <CircularProgress color="white" size={22} />
                                        </Box>
                                      )}
                                    </div>
                                    <div className='text-lg sm:text-xl cursor-pointer'>
                                      <MdLocalPrintshop className="cursor-pointer" title="Check items to Print"
                                        onClick={() => fetchAndPrintTreatmentData(
                                          selectedSubProcessesToPrint.filter(item => ['medicationPlan', 'regularAppointments', 'surgery'].includes(item)))}
                                      />
                                    </div>
                                  </div>
                                </div>
                                <ul className="space-y-0">
                                  {['medicationPlan', 'regularAppointments', 'surgery', 'healthRecommendations'].map((item) => (
                                    <li key={item} className="flex justify-center items-center">
                                      {
                                        isTreatmentItemCompleted(item) ? <MdCheckCircle className='text-green-500 w-4 sm:w-5 ml-1' /> : <GoDotFill className='ml-1 text-sm sm:text-base' />
                                      }
                                      <button
                                        className="w-full text-left text-sm sm:text-base rounded-md py-1 px-2 hover:bg-gray-100 hover:text-secondary2 transition"
                                        onClick={() => handleNoteClick(item)}
                                      >
                                        <div className='flex justify-between'>
                                          {
                                            item === 'medicationPlan' ? 'Medication Plan'
                                              : item === 'regularAppointments' ? 'Regular Appointments'
                                                : item === 'surgery' ? 'Surgery'
                                                  : item === 'healthRecommendations' ? 'Health Recommendations'
                                                    : ""
                                          }
                                        </div>
                                      </button>
                                      <div className='ml-1 sm:ml-2 mr-1'>
                                        {
                                          isTreatmentItemCompleted(item) ? <input
                                            type="checkbox"
                                            checked={selectedSubProcessesForTreatment.includes(item)}
                                            onChange={() => {
                                              setSelectedSubProcessesForTreatment((prev) =>
                                                prev.includes(item) ? prev.filter((p) => p !== item) : [...prev, item]
                                              );
                                            }}
                                            className="form-checkbox h-3 w-3 sm:h-4 sm:w-4 text-teal-500"
                                          />
                                            : ""}
                                      </div>
                                      <div className='ml-1 sm:ml-2 mr-1'>
                                        {isTreatmentItemCompleted(item) && (
                                          <input
                                            type="checkbox"
                                            checked={selectedSubProcessesToPrint.includes(item)}
                                            className="form-checkbox h-3 w-3 sm:h-4 sm:w-4 text-teal-500"
                                            onChange={() => {
                                              if (item === 'surgery') {
                                                setSelectedSubProcessesToPrint((prev) =>
                                                  prev.includes(item)
                                                    ? prev.filter((p) => p !== item)
                                                    : [...prev, item]
                                                );
                                              }
                                            }}
                                          />
                                        )}
                                      </div>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className={`relative lg:pl-6 order-1 lg:order-2 ${showRightPanel ? 'block' : 'hidden'} `}>
                      {showNoteSection ? (
                        <div className="bg-white rounded-lg p-6">
                          <h1 className="text-center text-black text-xl font-semibold mb-6">
                            Summary
                          </h1>
                          <div className="border rounded-md">
                            <ReactQuill
                              value={noteData}
                              onChange={(content) => setNoteData(content)}
                              readOnly={true}
                              modules={{ toolbar: false }}
                              className="h-96"
                            />
                          </div>
                          <div className="flex justify-center mt-6">
                            <button
                              className="bg-buttonPrimary text-white rounded-md py-2 px-6 hover:bg-buttonPrimary transition"
                              onClick={handleCancel}
                            >
                              Close
                            </button>
                          </div>
                        </div>
                      ) : (
                        <div className="bg-white rounded-lg p-2 sm:p-6">
                          <h1 className="text-center text-black font-semibold mb-4 sm:mb-6 text-lg sm:text-xl">
                            Patient Info
                          </h1>

                          <div className="space-y-4 sm:space-y-6">
                            <div className='mb-6 p-4 rounded-md border-secondary2 text-sm sm:text-base'>
                              <div>
                                <h2 className="mb-2 break-words">
                                  <span className="text-secondary2 font-medium">Clinic Pet ID: </span>
                                  <span className="font-medium">{ownerAndPetData?.petDetails?._id}</span>
                                </h2>
                              </div>

                              <div>
                                <h2 className="mb-2 break-words">
                                  <span className="text-secondary2 font-medium">FitPez Pet ID: </span>
                                  <span className="font-medium">{ownerAndPetData?.petDetails?._id}</span>
                                </h2>
                              </div>

                              <div>
                                <h2 className="mb-2 break-words">
                                  <span className="text-secondary2 font-medium">FitPez User ID: </span>
                                  <span className="font-medium">{ownerAndPetData?.petOwnerDetails?._id}</span>
                                </h2>
                              </div>

                              <div>
                                <h2 className="text-black font-medium mb-2 break-words">
                                  <span className='text-secondary2 font-medium'>Owner:</span>{' '}
                                  {ownerAndPetData?.petOwnerDetails?.surName} {ownerAndPetData?.petOwnerDetails?.firstName}
                                </h2>
                              </div>

                              <div>
                                <h2 className="text-black font-medium mb-2 break-words">
                                  <span className='text-secondary2 font-medium'>Pet:</span>  {ownerAndPetData?.petDetails?.petName}
                                </h2>
                              </div>

                              <div>
                                <h2 className="text-black font-medium mb-2 break-words">
                                  <span className='text-secondary2 font-medium'>Age:</span>  {getPetAge(ownerAndPetData?.petDetails?.dateOfBirth)}
                                </h2>
                              </div>

                              <div>
                                <h2 className="text-black font-medium mb-2 break-words">
                                  <span className='text-secondary2 font-medium'>Breed:</span>  {ownerAndPetData?.petDetails?.petBreed}
                                </h2>
                              </div>

                              <div>
                                <h2 className="text-black font-medium mb-2 break-words">
                                  <span className='text-secondary2 font-medium'>Sex:</span>  {ownerAndPetData?.petDetails?.gender}
                                </h2>
                              </div>

                              <div>
                                <h2 className="text-black font-medium mb-2 break-words">
                                  <span className='text-secondary2 font-medium'>Weight:</span>  {ownerAndPetData?.petDetails?.weight ? ownerAndPetData?.petDetails?.weight + "kg" : ""}
                                </h2>
                              </div>

                              <div>
                                <h2 className="text-black font-medium mb-2 break-words">
                                  <span className='text-secondary2 font-medium'>Height:</span>  {ownerAndPetData?.petDetails?.height ? ownerAndPetData?.petDetails?.height + "cm" : ""}
                                </h2>
                              </div>
                            </div>

                            <div className="mt-4 sm:mt-6">
                              <h2 className="text-black text-center font-medium mb-3 sm:mb-4 text-base sm:text-lg">
                                Patient Medical History
                              </h2>
                              <div className="bg-gray-50 p-3 sm:p-4 rounded-lg space-y-3 text-sm sm:text-base">
                                <div className="space-y-2">
                                  <div className="flex flex-col sm:flex-row sm:justify-between">
                                    <span className="text-secondary2 font-medium mb-1 sm:mb-0">Previous Visits:</span>
                                    <span className="font-medium text-left sm:text-right">5</span>
                                  </div>

                                  <div className="flex flex-col sm:flex-row sm:justify-between">
                                    <span className="text-secondary2 font-medium mb-1 sm:mb-0">Last Vaccination:</span>
                                    <span className="font-medium text-left sm:text-right">
                                      {ownerAndPetData?.petDetails?.lastVaccination || 'Not recorded'}
                                    </span>
                                  </div>

                                  <div className="flex flex-col sm:flex-row sm:justify-between">
                                    <span className="text-secondary2 font-medium mb-1 sm:mb-0">Medical Conditions:</span>
                                    <span className="font-medium text-left sm:text-right">
                                      {ownerAndPetData?.petDetails?.medicalConditions || 'Fever'}
                                    </span>
                                  </div>

                                  <div className="flex flex-col sm:flex-row sm:justify-between">
                                    <span className="text-secondary2 font-medium mb-1 sm:mb-0">Current Medications:</span>
                                    <span className="font-medium text-left sm:text-right">
                                      {ownerAndPetData?.petDetails?.currentMedications || 'None'}
                                    </span>
                                  </div>
                                </div>
                              </div>
                            </div>

                            <div className="mt-4 sm:mt-8">
                              <h2 className="text-black text-center font-medium mb-3 sm:mb-4 text-base sm:text-lg">
                                Appointment Details
                              </h2>
                              <div className="bg-gray-50 p-3 sm:p-4 rounded-lg space-y-3 text-sm sm:text-base">
                                <div className="grid grid-cols-1 gap-3">
                                  <div className="flex flex-col sm:flex-row sm:justify-between">
                                    <span className="text-secondary2 font-medium mb-1 sm:mb-0">Appointment ID:</span>
                                    <span className="font-medium text-left sm:text-right break-all sm:break-normal">{appointmentId || 'N/A'}</span>
                                  </div>

                                  <div className="flex flex-col sm:flex-row sm:justify-between">
                                    <span className="text-secondary2 font-medium mb-1 sm:mb-0">Date & Time:</span>
                                    <span className="font-medium text-left sm:text-right">
                                      {appointmentData?.appointmentDateTime ?
                                        formatAppointmentDateTime(appointmentData.appointmentDateTime) :
                                        '20 June 2025'}
                                    </span>
                                  </div>

                                  <div className="flex flex-col sm:flex-row sm:justify-between">
                                    <span className="text-secondary2 font-medium mb-1 sm:mb-0">End Time:</span>
                                    <span className="font-medium text-left sm:text-right">
                                      {appointmentData?.appointmentEndDateTime ?
                                        new Date(appointmentData.appointmentEndDateTime).toLocaleTimeString('en-US', {
                                          hour: '2-digit',
                                          minute: '2-digit',
                                          hour12: true
                                        }) :
                                        '12:30'}
                                    </span>
                                  </div>

                                  <div className="flex flex-col sm:flex-row sm:justify-between">
                                    <span className="text-secondary2 font-medium mb-1 sm:mb-0">Duration:</span>
                                    <span className="font-medium text-left sm:text-right">
                                      {appointmentData?.appointmentDateTime && appointmentData?.appointmentEndDateTime ?
                                        getAppointmentDuration(appointmentData.appointmentDateTime, appointmentData.appointmentEndDateTime) :
                                        '30 min.'}
                                    </span>
                                  </div>

                                  {appointmentData?.selectedServices && appointmentData.selectedServices.length > 0 && (
                                    <div className="flex flex-col sm:flex-row sm:justify-between">
                                      <span className="text-secondary2 font-medium mb-1 sm:mb-0">Services:</span>
                                      <span className="font-medium text-left sm:text-right">
                                        {appointmentData.selectedServices.length} service(s)
                                      </span>
                                    </div>
                                  )}
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {!showSummary && user?.role === "vet" && canEndTreatment() && (
                  <div className='flex justify-center items-center mt-6'>
                    <button
                      onClick={handleEndTreatment}
                      className="w-70 bg-buttonPrimary text-white py-2 px-6 rounded-lg hover:bg-buttonPrimary transition"
                      disabled={!canEndTreatment()}
                    >
                      End Treatment
                    </button>
                  </div>
                )}

              </Dialog.Panel>
            </Transition.Child>
          </div>
        </div>
      </Dialog>
    </Transition>
  );
};

export default TreatmentPop;
