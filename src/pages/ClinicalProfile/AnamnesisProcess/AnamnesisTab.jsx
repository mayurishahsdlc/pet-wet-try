import React, { useState, Fragment, useEffect } from 'react';
import { Dialog, Transition } from '@headlessui/react';
import DatePicker from 'react-datepicker';
import { FaCalendarAlt, FaTimes, FaCopy } from 'react-icons/fa';
import 'react-datepicker/dist/react-datepicker.css';
import { toast } from 'react-toastify';
import { apiPOST } from '../../../utils/apiHelper';

const AnamnesisTab = ({
  open,
  onClose,
  setStep,
  appointmentId,
  petId,
  ownerId,
  vetId,
}) => {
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
  const [editorText, setEditorText] = useState('');
  const [isManualEdit, setIsManualEdit] = useState(false);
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
      subTitle: 'Therapeutic deworming: ',
      check: true,
      date: false,
      type: false,
      months: true,
    },
    {
      id: 5,
      title: 'Ectoparasites',
      subTitle: 'Therapeutic ectoparasite treatment: ',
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

  const generateDisplayText = () => {
    const bulletPoints = [];

    if (formData.Vaccination.check) {
      let point = `• Vaccination (with ${
        formData.Vaccination.product || '...'
      }) "necessary"`;
      if (formData.Vaccination.date) {
        point += ` Next vaccination should take place on ${formData.Vaccination.date.toLocaleDateString()}.`;
      }
      bulletPoints.push(point);
    } else {
      bulletPoints.push(`• Vaccination "not necessary"`);
    }

    if (formData.Deworming.check) {
      let point = `• ${formData.Deworming.type} deworming "necessary"`;
      if (formData.Deworming.months) {
        point += ` Last deworming took place ${formData.Deworming.months} months ago.`;
      }
      bulletPoints.push(point);
    } else {
      bulletPoints.push(`• Deworming "not necessary"`);
    }

    if (formData.Ectoparasites.check) {
      let point = `• ${formData.Ectoparasites.type} ectoparasite treatment "necessary"`;
      if (formData.Ectoparasites.months) {
        point += ` Last ectoparasite treatment took place ${formData.Ectoparasites.months} months ago.`;
      }
      bulletPoints.push(point);
    } else {
      bulletPoints.push(`• Ectoparasite treatment "not necessary"`);
    }

    bulletPoints.push(
      `• Nail clipping ${
        formData['Nail Clipping'].check ? '"necessary"' : '"not necessary"'
      } today.`,
    );

    bulletPoints.push(
      `• Anal glands treatment ${
        formData['Anal Glands'].check ? '"necessary"' : '"not necessary"'
      } today.`,
    );

    bulletPoints.push(
      `• Patient is ${
        formData['Outdoor Cat'].check ? 'an outdoor ' : 'not an outdoor'
      }`,
      // } and ${
      //   formData['Outdoor Cat'].check ? '"necessary"' : '"not necessary"'
      // } to be considered.`,
    );

    return bulletPoints.join('\n\n');
  };

  useEffect(() => {
    if (!isManualEdit) {
      setEditorText(generateDisplayText());
    }
  }, [formData, isManualEdit]);

  const handleChange = (title, field, value) => {
    setFormData({
      ...formData,
      [title]: { ...formData[title], [field]: value },
    });
    setIsManualEdit(false);
  };

  const handleTextChange = (e) => {
    setEditorText(e.target.value);
    setIsManualEdit(true);
  };

  const handleCopyText = () => {
    navigator.clipboard.writeText(editorText);
    // alert('Copied to clipboard!');
  };

  const handleSubmit = async () => {
    const payload = {
      appointmentId,
      petId,
      ownerId,
      vetId,
      Prophylaxis: {
        vaccination: {
          performed: formData.Vaccination.check,
          // product: formData.Vaccination.product,
          nextDate: formData.Vaccination.date
            ? formData.Vaccination.date.toISOString()
            : null,
        },
        nailClipping: {
          // performed: formData['Nail Clipping'].check,
          product: formData['Nail Clipping'].product,
        },
        analGlands: {
          // performed: formData['Anal Glands'].check,
          product: formData['Anal Glands'].product,
        },
        deworming: {
          performed: formData.Deworming.check,
          type: formData.Deworming.type,
          // product: formData.Deworming.product,
          monthsAgo: formData.Deworming.months,
        },
        ectoparasites: {
          performed: formData.Ectoparasites.check,
          type: formData.Ectoparasites.type,
          // product: formData.Ectoparasites.product,
          monthsAgo: formData.Ectoparasites.months,
        },
        outdoorCat: formData['Outdoor Cat'].check,
        // notes: editorText,
      },
    };

    const updatePayload = {
      Prophylaxis: {
        vaccination: {
          performed: formData.Vaccination.check,
          product: formData.Vaccination.product,
          nextDate: formData.Vaccination.date
            ? formData.Vaccination.date.toISOString()
            : null,
        },
        nailClipping: {
          performed: formData['Nail Clipping'].check,
          product: formData['Nail Clipping'].product,
        },
        analGlands: {
          performed: formData['Anal Glands'].check,
          product: formData['Anal Glands'].product,
        },
        deworming: {
          performed: formData.Deworming.check,
          type: formData.Deworming.type,
          product: formData.Deworming.product,
          monthsAgo: formData.Deworming.months,
        },
        ectoparasites: {
          performed: formData.Ectoparasites.check,
          type: formData.Ectoparasites.type,
          product: formData.Ectoparasites.product,
          monthsAgo: formData.Ectoparasites.months,
        },
        outdoorCat: formData['Outdoor Cat'].check,
        notes: editorText,
      },
    };

    try {
      let response;
      if (appointmentId) {
        response = await apiPOST(
          '/treatment/update-treatment/67ea7c332f8dcda6b419b0d0',
          updatePayload,
        );
        if (response.status === 200) {
          toast.success('Treatment updated successfully');
          setStep(3);
        }
      } else {
        response = await apiPOST('/treatment/create-treatment', payload);
        if (response.status === 200) {
          toast.success('Treatment saved successfully');
          setStep(3);
        }
      }
    } catch (error) {
      console.error('Error:', error);
      toast.error('Failed to save treatment');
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
              <Dialog.Panel className="w-full max-w-4xl transform overflow-hidden rounded-lg bg-white p-6 text-left align-middle shadow-xl transition-all">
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
                    <div className="flex justify-between items-center">
                      <div className="text-sm font-medium">Summary</div>
                      {/* {isManualEdit && (
                        <button
                          onClick={handleRegenerateText}
                          className="text-xs text-blue-500 hover:text-blue-700"
                        >
                          Re-generate from form
                        </button>
                      )} */}
                    </div>
                    <div className="relative">
                      <textarea
                        value={editorText}
                        onChange={handleTextChange}
                        className="w-full h-100 p-3 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500 sm:text-sm pr-10"
                        placeholder="Summary"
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
              </Dialog.Panel>
            </Transition.Child>
          </div>
        </div>
      </Dialog>
    </Transition>
  );
};

export default AnamnesisTab;
