import React, { useState, Fragment, useEffect } from 'react';
import { Dialog, Transition } from '@headlessui/react';
import DatePicker from 'react-datepicker';
import { FaCalendarAlt, FaTimes, FaCopy, FaPen } from 'react-icons/fa';
import 'react-datepicker/dist/react-datepicker.css';
import { toast } from 'react-toastify';
import { apiPOST } from '../../../utils/apiHelper';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';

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
  const [editorContent, setEditorContent] = useState('');
  const [isEditing, setIsEditing] = useState(false);

  const list = [
    {
      id: 1,
      title: 'Vaccination',
      subText: 'Vaccination Today',
      check: true,
      date: true,
      type: false,
    },
    {
      id: 2,
      title: 'Nail Clipping',
      subText: 'Nail Clipping Today',
      check: true,
      date: false,
      type: false,
    },
    {
      id: 3,
      title: 'Anal Glands',
      subText: 'Anal glands emptying today',
      check: true,
      date: false,
      type: false,
    },
    {
      id: 4,
      title: 'Deworming',
      subText: 'Therapeutic deworming',
      check: true,
      date: false,
      type: false,
      months: true,
    },
    {
      id: 5,
      title: 'Ectoparasites',
      subText: 'Therapeutic ectoparasite treatment',
      check: true,
      date: false,
      type: false,
      months: true,
    },
    {
      id: 6,
      title: 'Outdoor Cat',
      subText: 'Outdoor cat?',
      check: true,
      date: false,
      type: false,
    },
  ];

  useEffect(() => {
    const bulletPoints = [];

    if (formData.Vaccination.check) {
      let point = `Vaccination (with ${
        formData.Vaccination.product || '...'
      }) "necessary"`;
      if (formData.Vaccination.date) {
        point += ` Next vaccination should take place on ${formData.Vaccination.date.toLocaleDateString()}.`;
      }
      bulletPoints.push(point);
    } else {
      bulletPoints.push(`Vaccination "not necessary"`);
    }

    if (formData.Deworming.check) {
      let point = `${formData.Deworming.type} deworming "necessary"`;
      if (formData.Deworming.months) {
        point += ` Last deworming took place ${formData.Deworming.months} months ago.`;
      }
      bulletPoints.push(point);
    } else {
      bulletPoints.push(`Deworming "not necessary"`);
    }

    if (formData.Ectoparasites.check) {
      let point = `${formData.Ectoparasites.type} ectoparasite treatment "necessary"`;
      if (formData.Ectoparasites.months) {
        point += ` Last ectoparasite treatment took place ${formData.Ectoparasites.months} months ago.`;
      }
      bulletPoints.push(point);
    } else {
      bulletPoints.push(`Ectoparasite treatment "not necessary"`);
    }

    bulletPoints.push(
      `Nail clipping ${
        formData['Nail Clipping'].check ? '"necessary"' : '"not necessary"'
      } today.`,
    );

    bulletPoints.push(
      `Anal glands treatment ${
        formData['Anal Glands'].check ? '"necessary"' : '"not necessary"'
      } today.`,
    );

    bulletPoints.push(
      `Patient is ${
        formData['Outdoor Cat'].check ? 'an outdoor ' : 'not an outdoor'
      }`,
    );

    const generatedText = bulletPoints.join('.<br/><br/>');
    setEditorContent((prev) => {
      if (!isEditing) {
        return generatedText;
      }
      return prev;
    });
  }, [formData, isEditing]);

  const handleChange = (title, field, value) => {
    setFormData({
      ...formData,
      [title]: { ...formData[title], [field]: value },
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

  const toggleEditMode = () => {
    setIsEditing((prev) => !prev);
  };
  const id = '6815c54757fe097f7bac25b1';
  const handleSubmit = async () => {
    const payload = {
      appointmentId,
      petId,
      ownerId,
      vetId,
      Prophylaxis: {
        vaccination: {
          performed: formData.Vaccination.check,
          nextDate: formData.Vaccination.date
            ? formData.Vaccination.date.toISOString()
            : null,
        },
        nailClipping: {
          product: formData['Nail Clipping'].product,
        },
        analGlands: {
          product: formData['Anal Glands'].product,
        },
        deworming: {
          performed: formData.Deworming.check,
          type: formData.Deworming.type,
          monthsAgo: formData.Deworming.months,
        },
        ectoparasites: {
          performed: formData.Ectoparasites.check,
          type: formData.Ectoparasites.type,
          monthsAgo: formData.Ectoparasites.months,
        },
        outdoorCat: formData['Outdoor Cat'].check,
        notes: editorContent,
      },
    };
    const updatepayload = {
      Prophylaxis: {
        vaccination: {
          performed: formData.Vaccination.check,
          nextDate: formData.Vaccination.date
            ? formData.Vaccination.date.toISOString()
            : null,
        },
        nailClipping: {
          product: formData['Nail Clipping'].product,
        },
        analGlands: {
          product: formData['Anal Glands'].product,
        },
        deworming: {
          performed: formData.Deworming.check,
          type: formData.Deworming.type,
          monthsAgo: formData.Deworming.months,
        },
        ectoparasites: {
          performed: formData.Ectoparasites.check,
          type: formData.Ectoparasites.type,
          monthsAgo: formData.Ectoparasites.months,
        },
        outdoorCat: formData['Outdoor Cat'].check,
        notes: editorContent,
      },
    };
    try {
      let response;
      if (id) {
        response = await apiPOST(
          '/treatment/update-treatment/6815c54757fe097f7bac25b1',
          updatepayload,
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
              <Dialog.Panel className="w-full  md:max-w-6xl overflow-y-auto transform bg-white shadow-xl transition-all">
                <div className="bg-gray-50 px-6 py-4 border-b border-gray-200">
                  <div className="flex items-center justify-between">
                    <div className="w-5"></div>
                    <Dialog.Title
                      as="h3"
                      className="text-xl font-bold leading-6 text-gray-900"
                    >
                      Anamnesis Process (Prophylaxis)
                    </Dialog.Title>
                    <button
                      onClick={onClose}
                      className="text-gray-500 hover:text-gray-700 focus:outline-none"
                    >
                      <FaTimes className="h-5 w-5" />
                    </button>
                  </div>
                </div>

                <div className="px-6 py-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="p-4 rounded-lg">
                      <div className="space-y-4">
                        {list.map((item) => (
                          <div key={item.id} className="space-y-2">
                            <div className="flex mr-10">
                              <div className="bg-[#0BD7EC] text-white text-xs  py-1 rounded w-28 text-center">
                                {item.title}
                              </div>
                              <div className="text-xs ml-2 font-medium flex-1">
                                {item.subText}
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
                                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                                  />
                                  <span className="text-sm">Yes</span>
                                </label>
                                <label className="flex items-center space-x-1">
                                  <input
                                    type="radio"
                                    checked={!formData[item.title]?.check}
                                    onChange={() =>
                                      handleChange(item.title, 'check', false)
                                    }
                                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                                  />
                                  <span className="text-sm">No</span>
                                </label>
                              </div>
                            )}

                            {item.date && (
                              <div className="flex items-center ml-32 mt-2">
                                <div className="w-full">
                                  <span className="text-sm mr-5 font-medium ">
                                    Next Vaccination date
                                  </span>

                                  <div className="relative w-full mt-1">
                                    <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none z-10">
                                      <FaCalendarAlt className="text-gray-400" />
                                    </div>

                                    <DatePicker
                                      selected={formData[item.title]?.date}
                                      onChange={(date) =>
                                        handleChange(item.title, 'date', date)
                                      }
                                      className="block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-2 pl-10 border"
                                      dateFormat="yyyy-MM-dd"
                                      placeholderText="Select date"
                                    />
                                  </div>
                                </div>
                              </div>
                            )}

                            {item.months && (
                              <div className="flex items-center ml-32 mt-2">
                                <label className="text-sm mr-2">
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
                                  className="block w-16 rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-2 border"
                                  placeholder="0"
                                />
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="p-4">
                      <div className="flex justify-between items-center mb-2">
                        <h2 className="text-md font-bold text-black">
                          Anamnesis Text
                        </h2>
                        <div className="flex space-x-2">
                          <button
                            onClick={handleCopyText}
                            className="text-gray-500 hover:text-gray-700 focus:outline-none flex items-center text-sm"
                            title="Copy to clipboard"
                          >
                            <FaCopy className="h-3 w-3 mr-1" />
                            Copy
                          </button>
                          <button
                            onClick={toggleEditMode}
                            className="text-gray-500 hover:text-gray-700 focus:outline-none flex items-center text-sm"
                            title="Edit"
                          >
                            <FaPen className="h-3 w-3 mr-1" />
                            Edit
                          </button>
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
                          className={`h-[100%] rounded-md ${
                            isEditing
                              ? 'border-white'
                              : 'border-gray-300 bg-gray-100'
                          }`}
                          readOnly={!isEditing}
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-gray-50 mt-10 px-6 py-4 border-t border-gray-200">
                  <div className="flex justify-end gap-4">
                    <button
                      type="button"
                      className="inline-flex justify-center rounded-md border border-transparent bg-gray-500 px-4 py-2 text-sm font-medium text-white hover:bg-gray-700"
                      onClick={() => setStep(1)}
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
              </Dialog.Panel>
            </Transition.Child>
          </div>
        </div>
      </Dialog>
    </Transition>
  );
};

export default AnamnesisTab;
