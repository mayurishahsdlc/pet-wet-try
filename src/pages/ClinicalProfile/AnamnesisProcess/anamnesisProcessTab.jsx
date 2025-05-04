import React, { useState, Fragment, useEffect } from 'react';
import { Dialog, Transition } from '@headlessui/react';
import { FaCopy, FaTimes } from 'react-icons/fa';
import { toast } from 'react-toastify';
import { apiPOST } from '../../../utils/apiHelper';

const AnamnesisProcessTab = ({ open, onClose, setStep, appointmentId }) => {
  const [formData, setFormData] = useState({
    'Dry Food': { checked: false, details: '' },
    'Wet Food': { checked: false, details: '' },
    BARF: { checked: false, details: '' },
    'Treats/Snacks': { checked: false, details: '' },
    'Individual Food': { checked: false, details: '' },
  });

  const [editorText, setEditorText] = useState('');

  const list = [
    { id: 1, title: 'Dry Food' },
    { id: 2, title: 'Wet Food' },
    { id: 3, title: 'BARF' },
    { id: 4, title: 'Treats/Snacks' },
    { id: 5, title: 'Individual Food' },
  ];

  useEffect(() => {
    const generatedText =
      list
        .map((item) => {
          const data = formData[item.title];
          if (!data.checked) return null;

          switch (item.title) {
            case 'Dry Food':
              return `Pet is fed with dry food${
                data.details ? ` (especially with ${data.details})` : ''
              }`;
            case 'Wet Food':
              return `Pet is fed with wet food${
                data.details ? ` (especially with ${data.details})` : ''
              }`;
            case 'BARF':
              return `Pet is fed with BARF${
                data.details ? ` (especially with ${data.details})` : ''
              }`;
            case 'Treats/Snacks':
              return `Pet receives treats/snacks${
                data.details ? ` (especially ${data.details})` : ''
              }`;
            case 'Individual Food':
              return `Pet has individual dietary requirements${
                data.details ? ` (${data.details})` : ''
              }`;
            default:
              return null;
          }
        })
        .filter(Boolean)
        .join('.\n\n') + (editorText.includes('Feeding Summary:') ? '' : '.');

    setEditorText((prev) => {
      const baseText = 'Feeding Summary:\n\n';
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

  const handleEditorChange = (e) => {
    setEditorText(e.target.value);
  };

  const handleCopyText = () => {
    navigator.clipboard.writeText(editorText);
    // You can add a toast notification here if you want
    // alert('Copied to clipboard!');
  };

  const handleSubmit = async () => {
    const feedingData = {
      DryFood: {
        fed: formData['Dry Food'].checked,
        details: formData['Dry Food'].details,
      },
      WetFood: {
        fed: formData['Wet Food'].checked,
        details: formData['Wet Food'].details,
      },
      BARF: {
        fed: formData['BARF'].checked,
        details: formData['BARF'].details,
      },
      TreatsSnacks: {
        fed: formData['Treats/Snacks'].checked,
        details: formData['Treats/Snacks'].details,
      },
      IndividualFood: {
        fed: formData['Individual Food'].checked,
        details: formData['Individual Food'].details,
      },
    };

    const payload = {
      appointmentId,
      feeding: feedingData,
    };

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
              <Dialog.Panel className="w-full max-w-4xl transform overflow-hidden rounded-2xl bg-white p-6 text-left align-middle shadow-xl transition-all">
                <div className="flex items-center justify-between mb-4 relative">
                  <div className="w-5"></div>

                  <Dialog.Title
                    as="h3"
                    className="text-2xl font-bold leading-6 text-gray-900 absolute left-1/2 transform -translate-x-1/2"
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

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="p-4 rounded-lg">
                    {/* <Dialog.Title
                      as="h3"
                      className="text-sm font-medium leading-6 text-gray-900 mb-4"
                    >
                      Anamnesis Feeding
                    </Dialog.Title> */}
                    <div className="space-y-4 mt-5">
                      {list.map((item) => (
                        <div key={item.id} className="space-y-2">
                          <div className="flex items-center">
                            <input
                              type="checkbox"
                              id={item.title}
                              checked={formData[item.title].checked}
                              onChange={() => handleCheckboxChange(item.title)}
                              className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                            />
                            <label
                              htmlFor={item.title}
                              className="ml-2 block text-sm font-medium text-gray-700"
                            >
                              {item.title}
                            </label>
                          </div>
                          {formData[item.title].checked && (
                            <div className="ml-6">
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
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="p-4">
                    <div className="flex justify-between items-center mb-4">
                      {/* <Dialog.Title
                        as="h3"
                        className="text-sm font-medium leading-6 text-gray-900"
                      >
                        Feeding Summary
                      </Dialog.Title> */}
                    </div>
                    <div className="relative">
                      <textarea
                        value={editorText}
                        onChange={handleEditorChange}
                        className="w-full h-64 p-3 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500 sm:text-sm pr-10"
                        placeholder="Feeding information will appear here automatically..."
                      />
                      <button
                        onClick={handleCopyText}
                        className="absolute right-2 top-2 text-gray-500 hover:text-gray-700 focus:outline-none"
                        title="Copy to clipboard"
                      >
                        <FaCopy className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>

                <div className="mt-6 flex justify-end gap-5">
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
              </Dialog.Panel>
            </Transition.Child>
          </div>
        </div>
      </Dialog>
    </Transition>
  );
};

export default AnamnesisProcessTab;
