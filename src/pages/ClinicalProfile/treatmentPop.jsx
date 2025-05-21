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

const TreatmentPop = ({
  open,
  onClose,
  appointmentId,
  petId,
  hospitalId,
  ownerId,
  vetId,
  setStep = { setStep },
}) => {
  const [treatmentData, setTreatmentData] = useState(null);
  const [noteData, setNoteData] = useState('');
  const [showNoteSection, setShowNoteSection] = useState(false);
  const [showRightPanel, setShowRightPanel] = useState(true);
  const [selectedSubProcesses, setSelectedSubProcesses] = useState([]);
  const [selectedSubProcessesToPrint, setSelectedSubProcessesToPrint] = useState(['MedicationPlan', 'RegularAppointments']);

  const subprocessFormatters = {
    Prophylaxis: formatProphylaxis,
    Feeding: formatFeeding,
    Symptoms: formatSymptoms,
    PreviousDisease: formatPreviousDisease,
    OtherPets: formatOtherPets,
    GeneralExamination: formatGeneralExamination,
    FurtherExamination: formatFurtherExamination,
    Diagnosis: formatDiagnosis,
    MedicationPlan: formatMedicationPlan,
    RegularAppointments: formatRegularAppointments,
    Surgery: formatSurgery
  };

  const apiToFormatterKeyMap = {
    prophylaxis: "Prophylaxis",
    feeding: "Feeding",
    symptoms: "Symptoms",
    previousDisease: "PreviousDisease",
    otherPets: "OtherPets",
    generalExamination: "GeneralExamination",
    furtherExamination: "FurtherExamination",
    diagnosis: "Diagnosis",
    medicationPlan: "MedicationPlan",
    regularAppointments: "RegularAppointments",
    surgery: "Surgery"
  };

  const fetchTreatmentDataToCopy = async (subProcesses = []) => {
    try {
      const query = subProcesses.length ? `subProcesses=${subProcesses.join(",")}` : "";
      const response = await apiGET(`/treatment/get-treatment/6815c54757fe097f7bac25b1?${query}`);

      if (!response.status) return;

      const data = response.data.data;
      const formattedChunks = [];

      for (const key of Object.keys(data)) {
        const formatterKey = apiToFormatterKeyMap[key];
        const formatter = subprocessFormatters[formatterKey];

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
      const response = await apiGET(`/treatment/get-treatment/6815c54757fe097f7bac25b1?${query}`);

      if (!response.status) return;

      const data = response.data.data;
      const formattedChunks = [];

      for (const key of Object.keys(data)) {
        const formatterKey = apiToFormatterKeyMap[key];
        const formatter = subprocessFormatters[formatterKey];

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

      // Create PDF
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

      // Convert to blob and file
      const pdfBlob = doc.output("blob");
      const file = new File([pdfBlob], "treatment-report.pdf", { type: "application/pdf" });

      // Upload to AWS
      const uploadedUrl = await uploadAssetToAWSWeb(file);

      // Save to backend
      await updateTreatment(uploadedUrl);

      // Optionally download
      doc.save("treatment-report.pdf");

      console.log("PDF uploaded to:", uploadedUrl);
      return uploadedUrl;

    } catch (error) {
      console.error("Error generating/uploading treatment PDF", error);
    }
  };


  const updateTreatment = async (treatmentPDFUrl) => {
    const payload = {
      treatmentPDFUrl,
    };

    try {
      const response = await apiPOST(
        '/treatment/update-treatment/6815c54757fe097f7bac25b1',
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


  // const fetchAndPrintTreatmentData = async (subProcesses = []) => {
  //   try {
  //     const query = subProcesses.length ? `subProcesses=${subProcesses.join(",")}` : "";
  //     const response = await apiGET(`/treatment/get-treatment/6815c54757fe097f7bac25b1?${query}`);

  //     if (!response.status) return;

  //     const data = response.data.data;
  //     const formattedChunks = [];

  //     for (const key of Object.keys(data)) {
  //       const formatterKey = apiToFormatterKeyMap[key];
  //       const formatter = subprocessFormatters[formatterKey];

  //       if (!formatter) {
  //         console.warn(`No formatter found for subprocess key: ${key}`);
  //         continue;
  //       }

  //       const subprocessData = data[key];
  //       if (!subprocessData) {
  //         console.warn(`No data available for subprocess: ${key}`);
  //         continue;
  //       }

  //       let formattedText = formatter(subprocessData);
  //       if (formattedText && formattedText.trim()) {
  //         // Replace emojis with compatible tags
  //         formattedText = formattedText
  //           .replace(/💊/g, "[Medication]")
  //           .replace(/📅/g, "[Appointments]")
  //           .replace(/🏥/g, "[Surgery]");
  //         formattedChunks.push(formattedText.trim());
  //       }
  //     }

  //     const dataToPrint = formattedChunks.join("\n\n");

  //     const doc = new jsPDF({
  //       orientation: "portrait",
  //       unit: "pt",
  //       format: "a4"
  //     });

  //     doc.setFontSize(10);

  //     const margin = 40;
  //     const pageHeight = doc.internal.pageSize.height;
  //     const lineHeight = 16;
  //     let y = margin;

  //     const lines = doc.splitTextToSize(dataToPrint, 500);

  //     lines.forEach((line) => {
  //       if (y + lineHeight > pageHeight - margin) {
  //         doc.addPage();
  //         y = margin;
  //       }
  //       doc.text(line, margin, y);
  //       y += lineHeight;
  //     });

  //     // Convert to Blob
  //     const pdfBlob = doc.output("blob");

  //     // Create a File from Blob
  //     const file = new File([pdfBlob], "treatment-report.pdf", { type: "application/pdf" });

  //     // Upload to AWS
  //     const uploadedUrl = await uploadAssetToAWSWeb(file);

  //      updateTreatment(uploadedUrl)

  //     console.log("PDF uploaded to:", uploadedUrl);

  //     // Optional: Download locally
  //     doc.save("treatment-report.pdf");

  //     // Optional: return uploaded URL

  //     console.log(uploadedUrl);


  //     return uploadedUrl;

  //   } catch (error) {
  //     console.error("Error in PDF generation/upload", error);
  //   }
  // };

  // const handleSubmit = async () => {
  //   const payload = {
  //     otherPets: {
  //       effected: otherPetsEffected === 'yes',
  //       note: editorContent,
  //     },
  //   };

  //   try {
  //     const response = await apiPOST(
  //       '/treatment/update-treatment/6815c54757fe097f7bac25b1',
  //       payload,
  //     );

  //     if (response.status === 200) {
  //       toast.success('Other pets information saved successfully');
  //       setStep(7);
  //     } else {
  //       toast.error('Failed to save other pets information');
  //     }
  //   } catch (error) {
  //     console.error('Error:', error);
  //     toast.error('Failed to save other pets information');
  //   }
  // };

  const shareSelectedProcesses = async (subProcesses = []) => {
    try {
      if (!subProcesses.length) return;

      for (const subProcess of subProcesses) {
        const payload = { value: subProcess };
        const response = await apiPOST(`/treatment/share-treatment-details/6815c54757fe097f7bac25b1`, payload);

        if (response?.data?.status && response?.data?.code === 200) {
          toast.success(response.data.data);
        }
      }
    } catch (error) {
      console.error("Error sharing treatment data:", error);
      toast.error("Failed to share treatment data.");
    }
  };

  useEffect(() => {
    const fetchTreatmentData = async () => {
      try {
        const response = await apiGET(
          '/treatment/get-treatment/6815c54757fe097f7bac25b1',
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

  const isDiagnosisItemCompleted = (type) => {
    if (!treatmentData) return false;

    switch (type) {
      case 'GeneralExamination':
        return treatmentData?.generalExamination?.diagnosisText?.trim()?.length > 0;
      case 'FurtherExamination':
        return treatmentData?.furtherExamination?.note?.trim()?.length > 0;
      case 'Diagnosis':
        return treatmentData?.diagnosis?.notes?.trim()?.length > 0;
      default:
        return false;
    }
  };

  const isTreatmentItemCompleted = (type) => {
    if (!treatmentData) return false;

    switch (type) {
      case 'MedicationPlan':
        return treatmentData?.medicationPlan?.note?.trim()?.length > 0;
      case 'RegularAppointments':
        return treatmentData?.regularAppointments?.note?.trim()?.length > 0;
      case 'Surgery':
        return treatmentData?.surgery?.note?.trim()?.length > 0;
      default:
        return false;
    }
  };

  const isAnamnesisItemCompleted = (type) => {
    if (!treatmentData) return false;

    switch (type) {
      case 'Prophylaxis':
        return treatmentData?.Prophylaxis?.notes?.trim()?.length > 0;
      case 'Feeding':
        return treatmentData?.Feeding?.[0]?.notes?.trim()?.length > 0;
      case 'Symptoms':
        return treatmentData?.Symptoms?.note?.trim()?.length > 0;
      case 'PreviousDisease':
        return treatmentData?.previousDisease?.note?.trim()?.length > 0;
      case 'OtherPets':
        return treatmentData?.otherPets?.note?.trim()?.length > 0;
      default:
        return false;
    }
  };

  const getStepStyle = (step) => {
    return 'bg-white text-black p-4';
  };

  const handleNoteClick = (type) => {
    if (type === 'Prophylaxis') {
      setNoteData(treatmentData?.Prophylaxis?.notes || 'No Summary found');
    } else if (type === 'Feeding') {
      setNoteData(treatmentData?.Feeding?.[0]?.notes || 'No Summary found');
    } else if (type === 'Symptoms') {
      setNoteData(treatmentData?.Symptoms?.note || 'No Summary found');
    } else if (type === 'PreviousDisease') {
      setNoteData(treatmentData?.previousDisease?.note || 'No Summary found');
    } else if (type === 'OtherPets') {
      setNoteData(treatmentData?.otherPets?.note || 'No Summary found');
    } else if (type === 'GeneralExamination') {
      setNoteData(
        treatmentData?.generalExamination?.diagnosisText || 'No Summary found',
      );
    } else if (type === 'FurtherExamination') {
      setNoteData(
        treatmentData?.furtherExamination?.note || 'No Summary found',
      );
    } else if (type === 'Diagnosis') {
      setNoteData(treatmentData?.diagnosis?.notes || 'No Summary found');
    } else if (type === 'MedicationPlan') {
      setNoteData(treatmentData?.medicationPlan?.note || 'No Summary found');
    } else if (type === 'RegularAppointments') {
      setNoteData(
        treatmentData?.regularAppointments?.note || 'No Summary found',
      );
    } else if (type === 'Surgery') {
      setNoteData(treatmentData?.surgery?.note || 'No Summary found');
    }
    setShowNoteSection(true);
  };

  const handleCancel = () => {
    setShowNoteSection(false);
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
                    className="text-xl font-semibold leading-6 text-gray-900 text-center"
                  >
                    Appointment Details
                  </Dialog.Title>
                  <button
                    type="button"
                    className="absolute top-0 right-0 rounded-md bg-white text-gray-400 hover:text-gray-500 focus:outline-none"
                    onClick={onClose}
                  >
                    <XMarkIcon className="h-6 w-6" aria-hidden="true" />
                  </button>
                </div>


                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* Left Panel */}
                  <div className="bg-white rounded-lg p-6">
                    <h1 className="text-center text-black text-xl font-semibold mb-6">
                      Treatment
                    </h1>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {/* Process Sections */}
                      <div>
                        {/* Anamnesis Process */}
                        <div
                          className="mb-6 cursor-pointer border-2 p-4 rounded-md border-teal-500"
                          onClick={() => setStep(2)}
                        >
                          <h2 className="text-lg font-medium mb-3">Anamnesis Process</h2>
                          <ul className="list-decimal pl-5 space-y-3">
                            <li>Prophylaxis</li>
                            <li>Feeding</li>
                            <li>Symptoms</li>
                            <li>Previous Disease</li>
                            <li>Other Pets</li>
                          </ul>
                        </div>

                        {/* Diagnosis Process */}
                        <div
                          className={`mb-6 cursor-pointer border-2 p-4 rounded-md border-teal-500 ${getStepStyle('diagnosis')}`}
                          onClick={() => setStep('generalExamination')}
                        >
                          <h2 className="text-black text-lg font-medium mb-2">
                            Diagnosis Process
                          </h2>
                          <ul className="list-decimal pl-5 space-y-3">
                            <li>General Examination</li>
                            <li>Further Examination</li>
                            <li>Diagnosis</li>
                          </ul>
                        </div>

                        {/* Treatment Process */}
                        <div
                          className={`mb-6 cursor-pointer border-2 p-4 rounded-md border-teal-500 ${getStepStyle('treatment')}`}
                          onClick={() => setStep('medicationPlan')}
                        >
                          <h2 className="text-black text-lg font-medium mb-2">
                            Treatment Process
                          </h2>
                          <ul className="list-decimal pl-5 space-y-3">
                            <li>Medication Plan</li>
                            <li>Regular Appointments</li>
                            <li>Surgery</li>
                          </ul>
                        </div>
                      </div>

                      {/* Text Sections */}
                      <div>
                        {/* Anamnesis Text */}
                        <div className="mb-6 border-2 p-4 rounded-md border-teal-500">
                          <div>
                            <div className='flex justify-between items-center mb-2'>
                              <h2 className="text-lg font-medium">Anamnesis Text</h2>
                              <div className='flex gap-2'>
                                <div className='text-xl cursor-pointer'>
                                  <IoIosCopy className="cursor-pointer" title="Check items to Copy"
                                    onClick={() => fetchTreatmentDataToCopy(
                                      selectedSubProcesses.filter(item => ['Prophylaxis', 'Feeding', 'Symptoms', 'PreviousDisease', 'OtherPets'].includes(item)))}
                                  />
                                </div>
                                <div className='text-xl cursor-pointer'>
                                  <FaShare className="cursor-pointer" title="Check items to Share"
                                    onClick={() => shareSelectedProcesses(
                                      selectedSubProcesses.filter(item => ['Prophylaxis', 'Feeding', 'Symptoms', 'PreviousDisease', 'OtherPets'].includes(item)))}
                                  />
                                </div>
                              </div>
                            </div>
                            <ul className="space-y-0">
                              {['Prophylaxis', 'Feeding', 'Symptoms', 'PreviousDisease', 'OtherPets'].map((item) => (
                                <li key={item} className="flex justify-center items-center">
                                  {
                                    isAnamnesisItemCompleted(item) ? <MdCheckCircle className='text-green-500 w-5 ml-1' /> : <GoDotFill className='ml-1' />
                                  }
                                  <button
                                    className="w-full text-left rounded-md py-1 px-2 hover:bg-gray-100 hover:text-teal-500 transition"
                                    onClick={() => handleNoteClick(item)}
                                  >
                                    <div className='flex justify-between items-center'>
                                      {item === 'PreviousDisease' ? 'Previous Disease' :
                                        item === 'OtherPets' ? 'Other Pets' : item}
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
                                      className="form-checkbox h-4 w-4 text-teal-500"
                                    />
                                      : ""}
                                  </div>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>

                        {/* Diagnosis Text */}
                        <div className="mb-6 border-2 p-3 rounded-md border-teal-500">
                          <div>
                            <div className='flex justify-between items-center mb-2'>
                              <h2 className="text-black text-lg font-medium">Diagnosis Text</h2>
                              <div className='flex gap-2'>
                                <div className='text-xl cursor-pointer'>
                                  <IoIosCopy className="cursor-pointer" title="Check items to Copy"
                                    onClick={() => fetchTreatmentDataToCopy(
                                      selectedSubProcesses.filter(item => ['GeneralExamination', 'FurtherExamination', 'Diagnosis'].includes(item)))} />
                                </div>
                                <div className='text-xl cursor-pointer'>
                                  <FaShare className="cursor-pointer" title="Check items to Share"
                                    onClick={() => shareSelectedProcesses(
                                      selectedSubProcesses.filter(item => ['GeneralExamination', 'FurtherExamination', 'Diagnosis'].includes(item)))}
                                  />
                                </div>
                              </div>
                            </div>
                            <ul className="space-y-0">
                              {['GeneralExamination', 'FurtherExamination', 'Diagnosis'].map((item) => (
                                <li key={item} className="flex justify-center items-center">
                                  {
                                    isDiagnosisItemCompleted(item) ? <MdCheckCircle className='text-green-500 w-5 ml-1' /> : <GoDotFill className='ml-1' />
                                  }
                                  <button
                                    className="w-full text-left rounded-md py-1 px-2 hover:bg-gray-100 hover:text-teal-500 transition"
                                    onClick={() => handleNoteClick(item)}
                                  >
                                    <div className='flex justify-between'>
                                      {item === 'GeneralExamination'
                                        ? 'General Examination'
                                        : item === 'FurtherExamination'
                                          ? 'Further Examination'
                                          : 'Diagnosis'}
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
                                        className="form-checkbox h-4 w-4 text-teal-500"
                                      />
                                      : ""}
                                  </div>
                                </li>
                              ))}
                            </ul>
                          </div>

                        </div>

                        {/* Treatment Text */}
                        <div className="mb-6 border-2 p-3 rounded-md border-teal-500">
                          <div>
                            <div className='flex items-center justify-between mb-2'>
                              <h2 className="text-black text-lg font-medium">Treatment Text</h2>
                              <div className='flex gap-2'>
                                <div className='text-xl cursor-pointer'>
                                  <IoIosCopy className="cursor-pointer" title="Check items to Copy"
                                    onClick={() => fetchTreatmentDataToCopy(
                                      selectedSubProcesses.filter(item => ['MedicationPlan', 'RegularAppointments', 'Surgery'].includes(item)))} />
                                </div>
                                <div className='text-xl cursor-pointer'>
                                  <FaShare className="cursor-pointer" title="Check items to Share"
                                    onClick={() => shareSelectedProcesses(
                                      selectedSubProcesses.filter(item => ['MedicationPlan', 'RegularAppointments', 'Surgery'].includes(item)))}
                                  />
                                </div>
                                <div className='text-xl cursor-pointer'>
                                  <MdLocalPrintshop className="cursor-pointer" title="Check items to Print"
                                    onClick={() => fetchAndPrintTreatmentData(
                                      selectedSubProcessesToPrint.filter(item => ['MedicationPlan', 'RegularAppointments', 'Surgery'].includes(item)))}
                                  />
                                </div>
                              </div>
                            </div>
                            <ul className="space-y-0">
                              {['MedicationPlan', 'RegularAppointments', 'Surgery'].map((item) => (
                                <li key={item} className="flex justify-center items-center">
                                  {
                                    isTreatmentItemCompleted(item) ? <MdCheckCircle className='text-green-500 w-5 ml-1' /> : <GoDotFill className='ml-1' />
                                  }
                                  <button
                                    className="w-full text-left rounded-md py-1 px-2 hover:bg-gray-100 hover:text-teal-500 transition"
                                    onClick={() => handleNoteClick(item)}
                                  >
                                    <div className='flex justify-between'>

                                      {item === 'MedicationPlan'
                                        ? 'Medication Plan'
                                        : item === 'RegularAppointments'
                                          ? 'Regular Appointments'
                                          : 'Surgery'}
                                    </div>
                                  </button>
                                  <div className='ml-2 mr-1'>
                                    {
                                      isTreatmentItemCompleted(item) ? <input
                                        type="checkbox"
                                        checked={selectedSubProcesses.includes(item)}
                                        onChange={() => {
                                          setSelectedSubProcesses((prev) =>
                                            prev.includes(item)
                                              ? prev.filter((p) => p !== item)
                                              : [...prev, item]
                                          );
                                        }}
                                        className="form-checkbox h-4 w-4 text-teal-500"
                                      />
                                        : ""}
                                  </div>
                                  <div className='ml-2 mr-1'>
                                    {isTreatmentItemCompleted(item) && (
                                      <input
                                        type="checkbox"
                                        checked={selectedSubProcessesToPrint.includes(item)}
                                        className="form-checkbox h-4 w-4 text-teal-500"
                                        onChange={() => {
                                          if (item === 'Surgery') {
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
                      </div>
                    </div>
                  </div>

                  {/* Toggle Button for Right Panel - Displayed when panel is closed */}
                  {!showRightPanel && (
                    <div className="absolute top-1/2 left-1/2 transform -translate-y-1/2">
                      <button
                        onClick={() => setShowRightPanel(true)}
                        className="bg-teal-500 text-white p-2 rounded-full shadow hover:bg-teal-600 transition"
                        aria-label="Show right panel"
                      >
                        <ChevronLeftIcon className="h-5 w-5" />
                      </button>
                    </div>
                  )}

                  {/* Right Panel */}
                  <div className={`relative pl-6 ${showRightPanel ? 'block' : 'hidden'}`}>
                    <div className="absolute -left-4 top-1/2 transform -translate-y-1/2">
                      <button
                        onClick={() => setShowRightPanel(false)}
                        className="bg-teal-500 text-white p-2 rounded-full shadow hover:bg-teal-600 transition"
                        aria-label="Hide right panel"
                      >
                        <ChevronRightIcon className="h-5 w-5" />
                      </button>
                    </div>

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
                            className="bg-teal-500 text-white rounded-md py-2 px-6 hover:bg-teal-600 transition"
                            onClick={handleCancel}
                          >
                            Close
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="bg-white rounded-lg p-6">
                        <h1 className="text-center text-black text-xl font-semibold mb-6">
                          Base Info
                        </h1>

                        <div className="space-y-6">
                          <div className='mb-6 cursor-pointer border-2 p-4 rounded-md border-teal-500'>
                            <div>
                              <h2 className="mb-2">
                                <span className="text-teal-500 text-lg font-medium">Clinic Pet ID: </span>
                                <span className="font-normal">{hospitalId || '67ee4ec3e17806cb17e4591f'}</span>
                              </h2>
                            </div>

                            <div>
                              <h2 className="mb-2">
                                <span className="text-teal-500 text-lg font-medium">FitPez Pet ID: </span>
                                <span className="font-normal">{petId || '678b7b192a22f70980965d9'}</span>
                              </h2>
                            </div>

                            <div>
                              <h2 className="mb-2">
                                <span className="text-teal-500 text-lg font-medium">FitPez User ID: </span>
                                <span className="font-normal">{ownerId || '67c9269c192cb5f341d02dcd'}</span>
                              </h2>
                            </div>
                          </div>

                          <div className="mt-8">
                            <h2 className="text-black text-center text-lg font-medium mb-2">
                              Appointments
                            </h2>
                            <textarea
                              value={''}
                              onChange={() => { }}
                              className="w-full h-40 p-2 text-sm border rounded focus:outline-none focus:ring-2 focus:ring-teal-500"
                            />
                          </div>

                          <div>
                            <h2 className="text-black text-center text-lg font-medium mb-2">
                              Patient Info History
                            </h2>
                            <textarea
                              value={''}
                              onChange={() => { }}
                              className="w-full h-40 p-2 text-sm border rounded focus:outline-none focus:ring-2 focus:ring-teal-500"
                            />
                          </div>
                        </div>
                      </div>
                    )}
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

export default TreatmentPop;