import React, { useState, Fragment, useEffect } from 'react';
import { Dialog, Transition } from '@headlessui/react';
import {
  FaCopy,
  FaPen,
  FaTimes,
  FaCalendarAlt,
  FaUserAlt,
} from 'react-icons/fa';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import { toast } from 'react-toastify';
import { apiPOST } from '../../../utils/apiHelper';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';
import backArrow from "../../../images/icon/backarrow.svg"

const AnamnesisProcessTab = ({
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
  currentStep = 2,
  totalSteps = 5,
}) => {
  const [formData, setFormData] = useState({
    'Dry Food': { checked: false, details: '', date: null },
    'Wet Food': { checked: false, details: '', date: null },
    BARF: { checked: false, details: '', date: null },
    'Treats/Snacks': { checked: false, details: '', date: null },
    'Individual Food': { checked: false, details: '', date: null },
  });

  const [editorContent, setEditorContent] = useState('');
  const [isEditing, setIsEditing] = useState(true);
  const [showPatientInfo, setShowPatientInfo] = useState(false);

  const list = [
    { id: 1, title: 'Dry Food', subText: 'Pet is fed with dry food.' },
    { id: 2, title: 'Wet Food', subText: 'Pet is fed with wet food.' },
    { id: 3, title: 'BARF', subText: 'Pet is fed with BARF.' },
    {
      id: 4,
      title: 'Treats/Snacks',
      subText: 'Pet is fed with treats/snacks.',
    },
    {
      id: 5,
      title: 'Individual Food',
      subText: 'Pet has individual dietary requirements.',
    },
  ];

  useEffect(() => {
    const generatedText =
      list
        .map((item) => {
          const data = formData[item.title];
          if (!data.checked) return null;

          let text = '';
          switch (item.title) {
            case 'Dry Food':
              text = `Pet is fed with dry food${data.details ? ` (especially with ${data.details})` : ''
                }`;
              break;
            case 'Wet Food':
              text = `Pet is fed with wet food${data.details ? ` (especially with ${data.details})` : ''
                }`;
              break;
            case 'BARF':
              text = `Pet is fed with BARF${data.details ? ` (especially with ${data.details})` : ''
                }`;
              break;
            case 'Treats/Snacks':
              text = `Pet receives treats/snacks${data.details ? ` (especially ${data.details})` : ''
                }`;
              break;
            case 'Individual Food':
              text = `Pet has individual dietary requirements${data.details ? ` (${data.details})` : ''
                }`;
              break;
            default:
              return null;
          }

          if (data.date) {
            text += ` since ${data.date.toLocaleDateString()}`;
          }
          return text;
        })
        .filter(Boolean)
        .join('.<br/><br/>') + (editorContent.includes('') ? '' : '.');

    setEditorContent((prev) => {
      const baseText = '';
      if (generatedText.trim().length > 0) {
        return baseText + generatedText;
      }
      return prev.startsWith(baseText) ? prev : baseText + prev;
    });
  }, [formData]);

  const handleCheckboxChange = (title) => {
    setFormData({
      ...formData,
      [title]: {
        ...formData[title],
        checked: !formData[title].checked,
        details: formData[title].checked ? '' : formData[title].details,
        date: formData[title].checked ? null : formData[title].date,
      },
    });
  };

  const handleDetailsChange = (title, value) => {
    setFormData({
      ...formData,
      [title]: {
        ...formData[title],
        details: value,
      },
    });
  };

  const handleDateChange = (title, date) => {
    setFormData({
      ...formData,
      [title]: {
        ...formData[title],
        date: date,
      },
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

  const togglePatientInfo = () => {
    setShowPatientInfo((prev) => !prev);
  };

  const handleSubmit = async () => {
    const payload = {
      feeding: [
        {
          dryFood: formData['Dry Food'].checked,
          with: formData['Dry Food'].details,
          notes: editorContent, // Include notes in the first item
        },
        {
          wetFood: formData['Wet Food'].checked,
          with: formData['Wet Food'].details,
        },
        {
          barf: formData['BARF'].checked,
          with: formData['BARF'].details,
        },
        {
          treatsSnacks: formData['Treats/Snacks'].checked,
          with: formData['Treats/Snacks'].details,
        },
        {
          individualFood: formData['Individual Food'].checked,
          with: formData['Individual Food'].details,
        },
      ],
    };

    console.log('Payload:', payload);

    try {
      const response = await apiPOST(
        `/treatment/update-treatment/${appointmentId}`,
        payload,
      );

      if (response.status === 200) {
        toast.success('Feeding information saved successfully');
        setStep(4);
      } else {
        toast.error('Failed to save feeding information');
      }
    } catch (error) {
      console.error('Error:', error);
      toast.error('Failed to save feeding information');
    }
  };

  const handleSkip = () => {
    setStep(4);
  }

  const toggleEditMode = () => {
    setIsEditing((prev) => !prev);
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
              <Dialog.Panel className="w-full md:max-w-6xl h-[98vh] overflow-y-auto flex flex-col transform bg-white shadow-xl transition-all">
                <div className="bg-gray-50 px-6 py-4 border-b border-gray-200">
                  <div className="flex items-center justify-between">
                    <span onClick={() => setStep("treatmentPopup")}>
                      <img src={backArrow} alt="backArrow" className='w-5 cursor-pointer' />
                    </span>

                    <Dialog.Title
                      as="h3"
                      className="text-xl font-bold leading-6 text-gray-900"
                    >
                      Anamnesis Process (Feeding)
                    </Dialog.Title>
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
                    <div className="p-4 rounded-lg">
                      <div className="space-y-4">
                        {list.map((item) => (
                          <div key={item.id} className="space-y-2">
                            <div className="flex items-center">
                              <input
                                type="checkbox"
                                id={item.title}
                                checked={formData[item.title].checked}
                                onChange={() =>
                                  handleCheckboxChange(item.title)
                                }
                                className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                              />
                              <label
                                htmlFor={item.title}
                                className="ml-2 block text-md font-bold text-gray-700"
                              >
                                {item.title}
                              </label>
                            </div>
                            <div className="ml-6 text-left">
                              <p className="mt-1 text-sm text-gray-500">
                                {item.subText}
                              </p>
                            </div>
                            {formData[item.title].checked && (
                              <div className="ml-6 space-y-2">
                                <input
                                  type="text"
                                  value={formData[item.title].details}
                                  onChange={(e) =>
                                    handleDetailsChange(
                                      item.title,
                                      e.target.value,
                                    )
                                  }
                                  className="block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-2 border"
                                  placeholder={`Details about ${item.title}`}
                                />

                                {(formData[item.title].details ||
                                  formData[item.title].date) && (
                                    <p className="mt-2 text-sm text-gray-500">
                                      Pet is fed with {item.title.toLowerCase()}.
                                      {formData[item.title].details
                                        ? ` (especially with ${formData[item.title].details
                                        })`
                                        : ''}
                                      {formData[item.title].date
                                        ? ` since ${formData[
                                          item.title
                                        ].date.toLocaleDateString()}`
                                        : ''}
                                    </p>
                                  )}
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
                              Clinic Pet ID: {hospitalId}
                            </h2>
                          </div>

                          <div>
                            <h2 className="text-black font-medium mb-2">
                              FitPez Pet ID: {petId}
                            </h2>
                          </div>

                          <div>
                            <h2 className="text-black font-medium mb-2">
                              FitPez User ID: {ownerId}
                            </h2>
                          </div>
                          <div>
                            <h2 className="text-black font-medium mb-2">
                              Age: {age}
                            </h2>
                          </div>
                          <div>
                            <h2 className="text-black font-medium mb-2">
                              Breed: {breed}
                            </h2>
                          </div>
                          <div>
                            <h2 className="text-black font-medium mb-2">
                              sex: {sex}
                            </h2>
                          </div>
                          <div>
                            <h2 className="text-black font-medium mb-2">
                              Weight: {weight}
                            </h2>
                          </div>

                          <div>
                            <h2 className="text-black text-center font-medium mb-2">
                              Appointments
                            </h2>
                            <textarea
                              value={''}
                              onChange={() => { }}
                              className="w-full h-40 p-2 text-sm border rounded focus:outline-none focus:ring-2 focus:ring-secondary"
                            />
                          </div>

                          <div>
                            <h2 className="text-black text-center  font-medium mb-2">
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
                        <div className="h-[300px]">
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
                            className={`h-[100%] rounded-md ${isEditing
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
                        onClick={() => setStep(2)}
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

export default AnamnesisProcessTab;
