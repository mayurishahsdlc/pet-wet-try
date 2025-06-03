import React, { useState, Fragment, useEffect } from 'react';
import { FaCopy, FaPen, FaTimes, FaUserAlt } from 'react-icons/fa';
import { toast } from 'react-toastify';
import { apiPOST } from '../../../utils/apiHelper';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';
import { Transition, Dialog } from '@headlessui/react';
import { subtypeOptions } from '../../../common/subtypes';

const treatmentOptions = ['vaccination', 'nail clipping', 'Ektoparasite Treatment', 'Fecal Test', 'Blood Pressure Checkup', 'Dental Examination', 'Nail Clipping', 'Emptying Anal Glands', 'Urine Test', 'Ultrasound Checkup', 'X-Ray Checkup', 'Cardial Checkup', 'Orthopedical Checkup'];
const frequencyUnits = ['day', 'week', 'month', 'year'];
const frequencyNumbers = [1, 2, 3, 4, 5, 6, 7, 8, 9];

const RegularAppointments = ({
  open,
  onClose,
  setStep,
  appointmentId,
  hospitalId,
  petId,
  ownerId,
  age,
  breed,
  sex,
  weight,
  currentStep = 2,
  totalSteps = 3,
}) => {
  const [appointments, setAppointments] = useState([
    {
      treatment: '',
      subtype: '',
      frequencyNum: 1,
      frequencyUnit: 'month',
      startDate: '',
      endDate: '',
    },
  ]);
  const [editorContent, setEditorContent] = useState('');
  const [isEditing, setIsEditing] = useState(true);
  const [showPatientInfo, setShowPatientInfo] = useState(false); // State to toggle patient info visibility

  useEffect(() => {
    setEditorContent(generateDisplayText());
  }, [appointments]);

  const handleChange = (index, field, value) => {
    const updated = [...appointments];
    updated[index][field] = value;
    setAppointments(updated);
  };

  const addAppointment = () => {
    setAppointments([
      ...appointments,
      {
        treatment: '',
        subtype: '',
        frequencyNum: 1,
        frequencyUnit: 'month',
        startDate: '',
        endDate: '',
      },
    ]);
  };

  const generateAppointmentData = () => {
    return appointments.map((appt) => ({
      treatment: appt.treatment,
      subtype: appt.subtype || '',
      frequency: {
        number: parseInt(appt.frequencyNum) || 1,
        unit: appt.frequencyUnit,
      },
      startDate: appt.startDate || '',
      endDate: appt.endDate || '',
      isContinuous: !appt.endDate,
    }));
  };

  const generateDisplayText = () => {
    return generateAppointmentData()
      .map((appt) => {
        let text = `Indication: ${appt.treatment}`;
        if (appt.subtype) text += ` (${appt.subtype})`;
        text += `, every ${appt.frequency.number} ${appt.frequency.unit}`;
        if (appt.startDate)
          text += `, starting from ${formatDate(appt.startDate)}`;
        if (appt.endDate) text += `, until ${formatDate(appt.endDate)}`;
        else text += `, continuous.`;
        return text;
      })
      .join('<br/><br/>');
  };

  const formatDate = (date) => {
    return date.split('-').reverse().join('.');
  };

  const handleCopyText = () => {
    const plainText = editorContent.replace(/<[^>]*>/g, '');
    navigator.clipboard.writeText(plainText);
    toast.success('Copied to clipboard!');
  };

  const toggleEditMode = () => {
    setIsEditing((prev) => !prev);
  };

  const handleSubmit = async () => {
    const payload = {
      regularAppointments: {
        appointments: appointments.map((appt) => ({
          treatmentType: appt.treatment,
          subtype: appt.subtype || null,
          frequency: {
            value: parseInt(appt.frequencyNum) || 1,
            unit: appt.frequencyUnit,
          },
          startDate: appt.startDate || null,
          endDate: appt.endDate || null,
          isContinuous: !appt.endDate,
        })),
        note: editorContent,
      },
    };

    try {
      const response = await apiPOST(
        `/treatment/update-treatment/${appointmentId}`,
        payload,
      );

      if (response.status === 200) {
        toast.success('Regular appointments saved successfully');
        setStep('surgery');
      } else {
        toast.error('Failed to save regular appointments');
      }
    } catch (error) {
      console.error('Error:', error);
      toast.error('Failed to save regular appointments');
    }
  };

  const handleSkip = () => {
    setStep('surgery');
  }

  // Toggle Patient Info visibility
  const togglePatientInfo = () => {
    setShowPatientInfo((prev) => !prev);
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
                {/* Header */}
                <div className="bg-gray-50 px-6 py-4 border-b border-gray-200 flex-shrink-0">
                  <div className="flex items-center justify-between">
                    <button
                      onClick={togglePatientInfo}
                      className="inline-flex items-center px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors"
                    >
                      <FaUserAlt className="mr-2" />
                      {showPatientInfo
                        ? 'Hide Patient Info'
                        : 'View Patient Info'}
                    </button>
                    <Dialog.Title
                      as="h3"
                      className="text-xl font-bold leading-6 text-gray-900"
                    >
                      Treatment Process (Regular Appointments)
                    </Dialog.Title>

                    {/* View Patient Info Button */}

                    <button
                      onClick={onClose}
                      className="text-gray-500 hover:text-gray-700 focus:outline-none"
                    >
                      <FaTimes className="h-5 w-5" />
                    </button>
                  </div>
                </div>

                {/* Main Content */}
                <div className="px-6 py-4 flex-grow overflow-y-auto">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-4 mt-6 overflow-y-auto pr-2">
                      {appointments.map((appt, index) => (
                        <div
                          key={index}
                          className="bg-gray-50 p-4 rounded-lg border border-gray-200"
                        >
                          <div className="grid grid-cols-2 gap-3 mb-3">
                            <div>
                              <label className="block text-xs font-medium text-gray-500 mb-1">
                                Treatment
                              </label>
                              <select
                                value={appt.treatment}
                                onChange={(e) =>
                                  handleChange(
                                    index,
                                    'treatment',
                                    e.target.value,
                                  )
                                }
                                className="w-full p-2 text-sm border rounded focus:ring-2 focus:ring-blue-200 focus:outline-none"
                              >
                                <option value="">Select Treatment</option>
                                {treatmentOptions.map((opt) => (
                                  <option key={opt} value={opt}>
                                    {opt}
                                  </option>
                                ))}
                              </select>
                            </div>

                            <div>
                              <label className="block text-xs font-medium text-gray-500 mb-1">
                                Subtype
                              </label>
                              <select
                                value={appt.subtype}
                                onChange={(e) =>
                                  handleChange(index, 'subtype', e.target.value)
                                }
                                className="w-full p-2 text-sm border rounded focus:ring-2 focus:ring-blue-200 focus:outline-none"
                              >
                                <option value="">Select Subtype</option>
                                {subtypeOptions.map((opt) => (
                                  <option key={opt} value={opt}>
                                    {opt}
                                  </option>
                                ))}
                              </select>
                            </div>
                          </div>

                          <div className="grid grid-cols-2 gap-3 mb-3">
                            <div>
                              <label className="block text-xs font-medium text-gray-500 mb-1">
                                Frequency
                              </label>
                              <div className="flex gap-2">
                                <select
                                  value={appt.frequencyNum}
                                  onChange={(e) =>
                                    handleChange(
                                      index,
                                      'frequencyNum',
                                      e.target.value,
                                    )
                                  }
                                  className="w-1/2 p-2 text-sm border rounded focus:ring-2 focus:ring-blue-200 focus:outline-none"
                                >
                                  {frequencyNumbers.map((n) => (
                                    <option key={n} value={n}>
                                      {n}
                                    </option>
                                  ))}
                                </select>
                                <select
                                  value={appt.frequencyUnit}
                                  onChange={(e) =>
                                    handleChange(
                                      index,
                                      'frequencyUnit',
                                      e.target.value,
                                    )
                                  }
                                  className="w-1/2 p-2 text-sm border rounded focus:ring-2 focus:ring-blue-200 focus:outline-none"
                                >
                                  {frequencyUnits.map((unit) => (
                                    <option key={unit} value={unit}>
                                      {unit}
                                    </option>
                                  ))}
                                </select>
                              </div>
                            </div>

                            <div>
                              <label className="block text-xs font-medium text-gray-500 mb-1">
                                Start Date
                              </label>
                              <input
                                type="date"
                                value={appt.startDate}
                                onChange={(e) =>
                                  handleChange(
                                    index,
                                    'startDate',
                                    e.target.value,
                                  )
                                }
                                className="w-full p-2 text-sm border rounded focus:ring-2 focus:ring-blue-200 focus:outline-none"
                              />
                            </div>
                          </div>

                          <div>
                            <label className="block text-xs font-medium text-gray-500 mb-1">
                              End Date (optional)
                            </label>
                            <input
                              type="date"
                              value={appt.endDate}
                              onChange={(e) =>
                                handleChange(index, 'endDate', e.target.value)
                              }
                              className="w-full p-2 text-sm border rounded focus:ring-2 focus:ring-blue-200 focus:outline-none"
                            />
                          </div>
                        </div>
                      ))}

                      <button
                        onClick={addAppointment}
                        className="w-full py-2 bg-secondary text-white rounded-lg hover:bg-secondary/80 transition-colors flex items-center justify-center gap-2"
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="h-5 w-5"
                          viewBox="0 0 20 20"
                          fill="currentColor"
                        >
                          <path
                            fillRule="evenodd"
                            d="M10 5a1 1 0 011 1v3h3a1 1 0 110 2h-3v3a1 1 0 11-2 0v-3H6a1 1 0 110-2h3V6a1 1 0 011-1z"
                            clipRule="evenodd"
                          />
                        </svg>
                        Add Appointment
                      </button>
                    </div>

                    {/* Right Side - Editor or Patient Info */}
                    <div className="p-4">
                      {showPatientInfo ? (
                        <div className="bg-white rounded-lg shadow-lg p-6">
                          <div className="flex justify-between items-center mb-4">
                            <h1 className="text-black text-xl font-semibold">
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
                              <h2 className="text-black text-lg font-medium mb-2">
                                Clinic Pet ID: {hospitalId}
                              </h2>
                            </div>

                            <div>
                              <h2 className="text-black text-lg font-medium mb-2">
                                FitPez Pet ID: {petId}
                              </h2>
                            </div>

                            <div>
                              <h2 className="text-black text-lg font-medium mb-2">
                                FitPez User ID: {ownerId}
                              </h2>
                            </div>
                            <div>
                            <h2 className="text-black text-lg font-medium mb-2">
                              Age: {age}
                            </h2>
                          </div>
                          <div>
                            <h2 className="text-black text-lg font-medium mb-2">
                              Breed: {breed}
                            </h2>
                          </div>
                          <div>
                            <h2 className="text-black text-lg font-medium mb-2">
                              sex: {sex}
                            </h2>
                          </div>
                          <div>
                            <h2 className="text-black text-lg font-medium mb-2">
                              Weight: {weight}
                            </h2>
                          </div>

                            <div>
                              <h2 className="text-black text-center text-lg font-medium mb-2">
                                Appointments
                              </h2>
                              <textarea
                                value={''}
                                onChange={() => { }}
                                className="w-full h-40 p-2 text-sm border rounded focus:outline-none focus:ring-2 focus:ring-secondary"
                              />
                            </div>

                            <div>
                              <h2 className="text-black text-center text-lg font-medium mb-2">
                                Patient Info History
                              </h2>
                              <textarea
                                value={''}
                                onChange={() => { }}
                                className="w-full h-40 p-2 text-sm border rounded focus:outline-none focus:ring-2 focus:ring-secondary"
                              />
                            </div>
                          </div>
                        </div>
                      ) : (
                        <div className="space-y-4">
                          <div className="flex justify-between items-center mb-2">
                            <h2 className="text-md font-bold text-black">
                              Anamnesis Text
                            </h2>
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
                                onClick={handleCopyText}
                                className="text-gray-500 hover:text-gray-700 flex items-center gap-1 text-sm p-1"
                                title="Copy to Clipboard"
                              >
                                <FaCopy size={14} />
                              </button>
                            </div>
                          </div>
                          <ReactQuill
                            value={editorContent}
                            onChange={setEditorContent}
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
                            className={`h-[300px] border-0 ${isEditing ? 'bg-white' : 'bg-gray-100'
                              }`}
                            readOnly={!isEditing}
                          />
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Footer Section */}
                <div className="bg-gray-50 mt-30 px-6 py-4 border-t border-gray-200">
                  <div className="flex justify-between items-center">
                    <div className="text-sm text-gray-600">
                      Step {currentStep} of {totalSteps}
                    </div>
                    <div className='flex gap-4'>
                      <button
                        type="button"
                        className="inline-flex items-center justify-center rounded-md border border-gray-300 bg-transparent px-4 py-2 text-sm font-medium text-gray-600 hover:bg-gray-100 hover:text-gray-800 transition duration-150"
                        onClick={handleSkip}
                      >
                        Skip
                      </button>
                      <button
                        type="button"
                        className="inline-flex justify-center rounded-md border border-transparent bg-gray-500 px-4 py-2 text-sm font-medium text-white hover:bg-gray-700"
                        onClick={() => setStep('medicationPlan')}
                      >
                        Back
                      </button>
                      <button
                        type="button"
                        className="inline-flex justify-center rounded border border-transparent bg-secondary px-4 py-2 text-sm font-medium text-white hover:bg-secondary/80"
                        onClick={handleSubmit}
                      >
                        Save and Next
                      </button>
                    </div>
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

export default RegularAppointments;
