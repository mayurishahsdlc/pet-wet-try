import React, { useState, Fragment } from 'react';
import { Dialog, Transition } from '@headlessui/react';
import DatePicker from 'react-datepicker';
import { FaCalendarAlt, FaTimes, FaCopy } from 'react-icons/fa';
import 'react-datepicker/dist/react-datepicker.css';

const AnamnesisTab = ({ open, onClose, setStep }) => {
  const [formData, setFormData] = useState({
    Vaccination: { check: false, product: '', date: null },
    'Nail Clipping': { check: false, product: '' },
    'Anal Glands': { check: false, product: '' },
    Deworming: { check: false, product: '', months: '', type: 'Therapeutical' },
    Ectoparasites: {
      check: false,
      product: '',
      months: '',
      type: 'Therapeutical',
    },
    'Outdoor Cat': { check: false },
  });

  const list = [
    {
      id: 1,
      title: 'Vaccination',
      subTitle: 'Vaccination Today',
      check: true,
      date: true,
      type: false,
    },
    {
      id: 2,
      title: 'Nail Clipping',
      subTitle: 'Nail Clipping Today',
      check: true,
      date: false,
      type: false,
    },
    {
      id: 3,
      title: 'Anal Glands',
      subTitle: 'Anal glands emptying today',
      check: true,
      date: false,
      type: false,
    },
    {
      id: 4,
      title: 'Deworming',
      subTitle: 'Therapeutic deworming:',
      check: true,
      date: false,
      type: false,
      months: true,
    },
    {
      id: 5,
      title: 'Ectoparasites',
      subTitle: 'Therapeutic ectoparasite treatment:',
      check: true,
      date: false,
      type: false,
      months: true,
    },
    {
      id: 6,
      title: 'Outdoor Cat',
      subTitle: 'Outdoor cat?',
      check: true,
      date: false,
      type: false,
    },
  ];

  const handleChange = (title, field, value) => {
    setFormData({
      ...formData,
      [title]: { ...formData[title], [field]: value },
    });
  };

  const generateDisplayText = () => {
    const bulletPoints = [];

    // Vaccination
    if (formData.Vaccination.check) {
      let point = '• Vaccination';
      if (formData.Vaccination.product)
        point += ` with ${formData.Vaccination.product}`;
      if (formData.Vaccination.date)
        point += `. Next due: ${
          formData.Vaccination.date?.toLocaleDateString() || ''
        }`;
      bulletPoints.push(point);
    }

    // Nail Clipping
    if (formData['Nail Clipping'].check) {
      bulletPoints.push('• Nail clipping performed');
    }

    // Anal Glands
    if (formData['Anal Glands'].check) {
      bulletPoints.push('• Anal glands treatment performed');
    }

    // Deworming
    if (formData.Deworming.check) {
      let point = `• ${formData.Deworming.type} deworming`;
      if (formData.Deworming.months)
        point += ` (last ${formData.Deworming.months} months ago)`;
      bulletPoints.push(point);
    }

    // Ectoparasites
    if (formData.Ectoparasites.check) {
      let point = `• ${formData.Ectoparasites.type} ectoparasite treatment`;
      if (formData.Ectoparasites.months)
        point += ` (last ${formData.Ectoparasites.months} months ago)`;
      bulletPoints.push(point);
    }

    // Outdoor Cat
    bulletPoints.push(
      `• Patient is ${
        formData['Outdoor Cat'].check ? 'an outdoor cat' : 'not an outdoor cat'
      }`,
    );

    return bulletPoints.join('\n');
  };

  const handleCopyText = () => {
    navigator.clipboard.writeText(generateDisplayText());
    alert('Copied to clipboard!');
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
              <Dialog.Panel className="w-full max-w-5xl transform overflow-hidden rounded-lg bg-white p-6 text-left align-middle shadow-xl transition-all">
                <div className="flex justify-between items-center mb-6 relative">
                  <Dialog.Title className="text-2xl font-semibold text-center w-full pr-8">
                    Anamnesis Process (Prophylaxis)
                  </Dialog.Title>
                  <button
                    onClick={onClose}
                    className="text-gray-500 hover:text-gray-700 absolute right-0"
                  >
                    <FaTimes className="h-5 w-5" />
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    {list.map((item) => (
                      <div key={item.id} className="space-y-2">
                        <div className="flex items-center">
                          <div className="bg-[#0BD7EC] text-white text-xs px-3 py-1 rounded w-28 text-center">
                            {item.title}
                          </div>
                          <div className="text-xs ml-2 flex-1">
                            {item.subTitle}
                          </div>
                        </div>

                        {item.check && (
                          <div className="flex items-center space-x-4 ml-32">
                            <label className="flex items-center space-x-1">
                              <input
                                type="radio"
                                checked={formData[item.title]?.check}
                                onChange={() =>
                                  handleChange(item.title, 'check', true)
                                }
                                className="h-3 w-3"
                              />
                              <span className="text-xs">Yes</span>
                            </label>
                            <label className="flex items-center space-x-1">
                              <input
                                type="radio"
                                checked={!formData[item.title]?.check}
                                onChange={() =>
                                  handleChange(item.title, 'check', false)
                                }
                                className="h-3 w-3"
                              />
                              <span className="text-xs">No</span>
                            </label>
                          </div>
                        )}

                        {item.date && (
                          <div className="flex items-center">
                            <label className="text-xs w-28 text-right pr-2">
                              Next Date:
                            </label>
                            <div className="relative flex-1">
                              <FaCalendarAlt className="absolute left-2 top-2 text-gray-400 text-xs" />
                              <DatePicker
                                selected={formData[item.title]?.date}
                                onChange={(date) =>
                                  handleChange(item.title, 'date', date)
                                }
                                className="text-xs pl-6 py-1 border rounded w-full"
                                dateFormat="yyyy-MM-dd"
                                placeholderText="Select date"
                              />
                            </div>
                          </div>
                        )}

                        {item.months && (
                          <div className="flex items-center">
                            <label className="text-xs w-28 text-right pr-2">
                              Months ago:
                            </label>
                            <input
                              type="text"
                              value={formData[item.title]?.months || ''}
                              onChange={(e) =>
                                handleChange(
                                  item.title,
                                  'months',
                                  e.target.value,
                                )
                              }
                              className="text-xs px-2 py-1 border rounded w-16"
                              placeholder="0"
                            />
                          </div>
                        )}
                      </div>
                    ))}
                  </div>

                  <div className="space-y-4">
                    <div className="text-sm font-medium">Summary</div>
                    <div className="relative">
                      <textarea
                        value={generateDisplayText()}
                        readOnly
                        className="text-xs w-full h-64 p-2 border rounded pr-8"
                      />
                      <button
                        onClick={handleCopyText}
                        className="absolute right-2 top-2 text-gray-500 hover:text-gray-700"
                        title="Copy to clipboard"
                      >
                        <FaCopy className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>

                <div className="mt-6 flex justify-end gap-5">
                  <button
                    onClick={() => setStep('treatmentPopup')}
                    className="w-32 py-2 text-xs bg-gray-500 text-white rounded hover:bg-gray-700"
                  >
                    Back
                  </button>
                  <button
                    onClick={() => setStep(3)}
                    className="w-32 py-2 text-xs bg-secondary text-white rounded hover:bg-secondary/80"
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

export default AnamnesisTab;
