import React, { useState, Fragment } from 'react';
import { FaCopy, FaPen, FaTimes, FaUserAlt } from 'react-icons/fa';
import { apiPOST } from '../../../utils/apiHelper';
import { toast } from 'react-toastify';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';
import { Transition, Dialog } from '@headlessui/react';
import IndicationForm from '../../../components/Dropdowns/IndicationDropdown';
import MedicineDropdown from '../../../components/Dropdowns/MedicineDropdown';
import DosageFormDropdown from '../../../components/Dropdowns/DosageFormDropdown';
import FrequencyDropdown from '../../../components/Dropdowns/FrequencyDropdown';

const MedicationPlan = ({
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
  currentStep = 1,
  totalSteps = 3,
}) => {
  const [medications, setMedications] = useState([
    {
      indication: '',
      name: '',
      dosage: '',
      form: '',
      times: '',
      frequency: '',
      start: '',
      end: '',
      beforeFeeding: '',
      afterFeeding: '',
      amount: '',
    },
  ]);
  const [isEditing, setIsEditing] = useState(true);
  const [editorContent, setEditorContent] = useState('');
  const [showPatientInfo, setShowPatientInfo] = useState(false); // State to toggle patient info visibility

  if (!open) return null;

  const handleAddRow = () => {
    setMedications([
      ...medications,
      {
        indication: '',
        name: '',
        dosage: '',
        form: '',
        times: '',
        frequency: '',
        start: '',
        end: '',
        beforeFeeding: '',
        afterFeeding: '',
        amount: '',
      },
    ]);
  };

  const handleChange = (index, field, value) => {
    const updatedMeds = [...medications];
    updatedMeds[index][field] = value;
    setMedications(updatedMeds);
    updateEditorContent(updatedMeds);
  };

  const updateEditorContent = (meds) => {
    const content = meds
      .filter((med) => med.indication)
      .map((med) => {
        let text = `<p><strong>Indication:</strong> ${med.indication || '...'
          }, ${med.name}`;

        if (med.dosage) text += `, ${med.dosage}`;
        if (med.form) text += ` ${med.form}`;

        if (med.times) text += `, ${med.times} time${med.times > 1 ? 's' : ''}`;
        if (med.frequency) text += `, ${med.frequency}`;

        if (med.start) text += `, starting from ${med.start}`;
        if (med.end) text += `, until ${med.end}`;
        else if (med.start) text += `, continuous`;

        if (med.beforeFeeding)
          text += `, always ${med.beforeFeeding} min before feeding`;
        if (med.afterFeeding)
          text += `, always ${med.afterFeeding} min after feeding`;

        if (med.amount) {
          text += `. ${med.amount} ${med.form || (med.dosage ? 'pills' : 'applicator')
            }`;
          text += med.amount > 1 ? 's' : '';
          text += ' given.';
        } else {
          text += '.';
        }

        return text + '</p>';
      })
      .join('');

    setEditorContent(content);
  };

  const handleCopy = () => {
    const plainText = editorContent.replace(/<[^>]*>/g, '');
    navigator.clipboard.writeText(plainText);
    toast.success('Copied to clipboard');
  };

  const renderRow = (med, index) => (
    <tr key={index} className="border-b hover:bg-gray-50">
      {[
        'indication',
        'name',
        'dosage',
        'form',
        'times',
        'frequency',
        'start',
        'end',
        'beforeFeeding',
        'afterFeeding',
        'amount',
      ].map((field) => (
        <td key={field} className="p-1">
          {field === 'indication' ? (
            <IndicationForm
              value={med[field]}
              onChange={(val) => handleChange(index, field, val)}
              disabled={false}
            />
          ) : field === 'name' ? (
            <MedicineDropdown
              value={med[field]}
              onChange={(val) => handleChange(index, field, val)}
              disabled={false}
            />
          ) : field === 'form' ? (
            <DosageFormDropdown
              value={med[field]}
              onChange={(val) => handleChange(index, field, val)}
              disabled={false}
            />
          ) : field === 'frequency' ? (
            <FrequencyDropdown
              value={med[field]}
              onChange={(val) => handleChange(index, field, val)}
              disabled={false}
            />
          ) : field === 'start' || field === 'end' ? (
            <input
              type="date"
              value={med[field] || ''}
              onChange={(e) => handleChange(index, field, e.target.value)}
              className="border w-full p-1 text-sm focus:ring-2 focus:ring-blue-200 focus:outline-none rounded"
            />
          ) : (
            <>
              <input
                value={med[field] || ''}
                onChange={(e) => handleChange(index, field, e.target.value)}
                className="border w-full p-1 text-sm focus:ring-2 focus:ring-blue-200 focus:outline-none rounded"
                placeholder={field.includes('date') ? 'YYYY-MM-DD' : ''}
                disabled={false}
              />
              {(field === 'beforeFeeding' || field === 'afterFeeding') &&
                med[field] && (
                  <span className="text-xs text-gray-500 ml-1">min</span>
                )}
            </>
          )}
        </td>
      ))}
    </tr>
  );

  const handleSubmit = async () => {
    const payload = {
      medicationPlan: {
        medications: medications
          .filter((med) => med.name)
          .map((med) => ({
            indication: med.indication || '',
            name: med.name,
            dosage: med.dosage || '',
            form: med.form || '',
            timesPerDay: med.times || '',
            frequency: med.frequency || '',
            startDate: med.start || '',
            endDate: med.end || '',
            beforeFeeding: med.beforeFeeding ? `${med.beforeFeeding} min` : '',
            afterFeeding: med.afterFeeding ? `${med.afterFeeding} min` : '',
            amount: med.amount || '',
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
        toast.success('Medication Plan saved successfully');
        setStep('regularAppointment');
      } else {
        toast.error('Failed to save Medication Plan');
      }
    } catch (error) {
      console.error('Error:', error);
      toast.error('Failed to save Medication Plan');
    }
  };

  const handleSkip = () => {
    setStep('regularAppointment');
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

  // Toggle Patient Info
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
                    {/* <div className="w-5"></div> */}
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
                      Medication Plan (Treatment Process)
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

                {/* Main Content Section */}
                <div className="px-6 py-4 flex-grow overflow-y-auto">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Left side table */}
                    <div className="p-4 rounded-lg overflow-auto">
                      <h2 className="text-lg text-start font-bold text-gray-800 mb-4">
                        Medication Table
                      </h2>
                      <table className="min-w-full table-auto border-collapse border border-gray-200">
                        <thead>
                          <tr>
                            {[
                              'Indication',
                              'Medicine Name',
                              'Dosage Amount',
                              'Dosage Form',
                              'Times/Day',
                              'Frequency',
                              'Start Date',
                              'End Date',
                              'Before Feeding',
                              'After Feeding',
                              'Amount',
                            ].map((title, idx) => (
                              <th
                                key={idx}
                                className="border px-3 py-2 text-sm font-semibold text-gray-700"
                              >
                                {title}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>{medications.map(renderRow)}</tbody>
                      </table>
                      <button
                        onClick={handleAddRow}
                        className="mt-4 bg-secondary p-2 rounded-md text-white text-md hover:bg-secondary/80"
                      >
                        + Add Medication
                      </button>
                    </div>

                    {/* Right side editor or patient info */}
                    <div className="p-4 rounded-lg">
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
                                onClick={handleCopy}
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
                            modules={modules}
                            formats={formats}
                            readOnly={!isEditing}
                            className={`h-[300px] border-0 ${isEditing ? 'bg-white' : 'bg-gray-100'
                              }`}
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
                        onClick={() => setStep('treatmentPopup')}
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

export default MedicationPlan;
