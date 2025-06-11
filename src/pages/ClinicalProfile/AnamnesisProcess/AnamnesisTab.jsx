import React, { useState, Fragment, useEffect } from 'react';
import { Dialog, Transition } from '@headlessui/react';
import DatePicker from 'react-datepicker';
import {
  FaCalendarAlt,
  FaTimes,
  FaCopy,
  FaPen,
  FaUserAlt,
} from 'react-icons/fa';
import 'react-datepicker/dist/react-datepicker.css';
import { toast } from 'react-toastify';
import { apiGET, apiPOST } from '../../../utils/apiHelper';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';
import { addYears } from 'date-fns';
import backArrow from "../../../images/icon/backarrow.svg"

const AnamnesisTab = ({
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
  vetId,
  hospitalId,
  currentStep = 1,
  totalSteps = 5,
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
  const [isEditing, setIsEditing] = useState(true);
  const [showPatientInfo, setShowPatientInfo] = useState(false);
  const [treatmentData, setTreatmentData] = useState(null);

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
      subText: 'Outdoor patient?',
      check: true,
      date: false,
      type: false,
    },
  ];

  useEffect(() => {
    const bulletPoints = [];

    if (formData.Vaccination.check) {
      let point = `Vaccination (with ${formData.Vaccination.product || 'buddy'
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
      `Nail clipping ${formData['Nail Clipping'].check ? '"necessary"' : '"not necessary"'
      } today.`,
    );

    bulletPoints.push(
      `Anal glands treatment ${formData['Anal Glands'].check ? '"necessary"' : '"not necessary"'
      } today.`,
    );

    bulletPoints.push(
      `Patient is ${formData['Outdoor Cat'].check ? 'an outdoor ' : 'not an outdoor'
      }`,
    );

    const generatedText = bulletPoints.join(".<br/><br/>")
    setEditorContent(generatedText)
  }, [formData])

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

  const togglePatientInfo = () => {
    setShowPatientInfo((prev) => !prev);
  };

  const treatmentExists = treatmentData?._id;

  const handleSubmit = async () => {
    const payload = {
      appointmentId,
      petId,
      ownerId,
      vetId,
      prophylaxis: {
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
      prophylaxis: {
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
      if (treatmentExists) {
        response = await apiPOST(
          `/treatment/update-treatment/${appointmentId}`,
          updatepayload,
        );
        if (response.status === 200) {
          toast.success('Treatment updated successfully');
          setStep(3);
        }
      } else {
        response = await apiPOST('/treatment/create-treatment', payload);
        if (response.status === 201) {
          toast.success('Treatment saved successfully');
          setStep(3);
        }
      }
    } catch (error) {
      console.error('Error:', error);
      toast.error('Failed to save treatment');
    }
  };

  const handleSkip = () => {
    setStep(3);
  }
  const getPetAge = (dob) => {
    if (!dob) return "-";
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

  useEffect(() => {
    const fetchTreatmentData = async () => {
      try {
        const response = await apiGET(
          `/treatment/get-treatment/${appointmentId}`,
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
              <Dialog.Panel className="w-full md:max-w-6xl  transform bg-white shadow-xl transition-all max-h-[98vh] flex flex-col">
                <div className="bg-gray-50 px-6 py-4 border-b border-gray-200">
                  <div className="flex items-center justify-between">
                    <span onClick={() => setStep("treatmentPopup")}>
                      <img src={backArrow} alt="backArrow" className='w-5 cursor-pointer' />
                    </span>

                    <Dialog.Title
                      as="h3"
                      className="text-xl font-bold leading-6 text-gray-900"
                    >
                      Anamnesis Process <br /> (Prophylaxis)
                    </Dialog.Title>
                    <div className="flex justify-between px-2 bg-gray-50 rounded-t-xl gap-2">
                      {/* Owner Info */}
                      <div className=" bg-white rounded-lg shadow-sm p-4 pt-1">
                        <h3 className=" font-bold  border-b mb-2">Pet Owner Info</h3>
                        <div className="space-y-1 text-sm text-left text-gray-800">
                          <div><span className='font-semibold'>First Name:</span> {treatmentData?.petOwnerDetails?.firstName}</div>
                          <div><span className='font-semibold'>Last Name:</span> {treatmentData?.petOwnerDetails?.surName}</div>
                          <div><span className='font-semibold'>Email:</span> {treatmentData?.petOwnerDetails?.email}</div>
                          <div><span className='font-semibold'>Phone:</span> {treatmentData?.petOwnerDetails?.contactNumber}</div>
                        </div>
                      </div>

                      {/* Pet Info */}
                      <div className=" bg-white rounded-lg shadow-sm p-4 pt-1">
                        <h3 className=" font-bold border-b mb-2">Pet Info</h3>
                        <div className='flex gap-2'>
                          <div className="space-y-1 text-sm text-gray-800 text-left">
                            <div><span className='font-semibold'>Pet ID:</span> {treatmentData?.petDetails?._id}</div>
                            <div><span className='font-semibold'>Name:</span> {treatmentData?.petDetails?.petName}</div>
                            <div><span className='font-semibold'>Breed:</span> {treatmentData?.petDetails?.petBreed}</div>
                            <div>
                              <span className='font-semibold'>Age:</span> {getPetAge(treatmentData?.petDetails?.dateOfBirth)}
                            </div>
                          </div>
                          <div className="space-y-1 text-sm text-gray-800 text-left">
                            <div><span className='font-semibold'>Gender:</span> {treatmentData?.petDetails?.gender}</div>
                            <div><span className='font-semibold'>Weight:</span> {treatmentData?.petDetails?.weight} kg</div>
                            <div><span className='font-semibold'>Height:</span> {treatmentData?.petDetails?.height} cm</div>
                          </div>
                        </div>
                      </div>
                    </div>


                    <button
                      onClick={onClose}
                      className="text-gray-500 hover:text-gray-700 focus:outline-none"
                    >
                      <FaTimes className="h-5 w-5" />
                    </button>
                  </div>
                </div>

                <div className="px-6 py-4 overflow-y-auto flex-1">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="p-4 rounded-lg">
                      <div className="space-y-4">
                        {list.map((item) => (
                          <div key={item.id} className="space-y-2">
                            <div className="flex mr-10">
                              <div className="bg-[#0BD7EC] text-white text-xs py-1 rounded w-28 text-center">
                                {item.title}
                              </div>
                              <div className="text-xs ml-4 font-medium text-start flex-1">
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
                              <div className="flex items-center mt-2">
                                <div className="w-full">
                                  <span className="text-sm mr-15 font-medium">
                                    Next Vaccination date
                                  </span>

                                  <div className="relative w-full mt-1">
                                    <div className="absolute inset-y-0 left-25 flex items-center pl-3 pointer-events-none z-10">
                                      <FaCalendarAlt className="text-gray-400" />
                                    </div>

                                    <DatePicker
                                      selected={formData[item.title]?.date}
                                      onChange={(date) => handleChange(item.title, "date", date)}
                                      className="block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-2 pl-10 border"
                                      dateFormat="yyyy-MM-dd"
                                      placeholderText="Select date"

                                      customInputRef="manual"
                                      isClearable
                                      todayButton="Today"
                                      showPopperArrow={false}
                                      popperPlacement="bottom-start"

                                      calendarContainer={({ children }) => (
                                        <div className="bg-white border border-gray-200 rounded p-2">
                                          <div
                                            onClick={() =>
                                              handleChange(item.title, "date", addYears(new Date(), 1))
                                            }
                                            className="text-sm text-secondary2 hover:underline cursor-pointer mb-2"
                                          >
                                            Select the same day next year
                                          </div>
                                          {children}
                                        </div>
                                      )}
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
                              Clinic Pet ID: {treatmentData?.petId}
                            </h2>
                          </div>

                          <div>
                            <h2 className="text-black font-medium mb-2">
                              FitPez Pet ID: {treatmentData?.petId}
                            </h2>
                          </div>

                          <div>
                            <h2 className="text-black font-medium mb-2">
                              FitPez User ID: {treatmentData?.ownerId}
                            </h2>
                          </div>
                          <div>
                            <h2 className="text-black font-medium mb-2">
                              Age: {getPetAge(treatmentData?.petDetails?.dateOfBirth)}
                            </h2>
                          </div>
                          <div>
                            <h2 className="text-black font-medium mb-2">
                              Breed: {treatmentData?.petDetails?.petBreed}
                            </h2>
                          </div>
                          <div>
                            <h2 className="text-black font-medium mb-2">
                              Sex: {treatmentData?.petDetails?.gender}
                            </h2>
                          </div>
                          <div>
                            <h2 className="text-black font-medium mb-2">
                              Weight: {treatmentData?.petDetails?.weight} kg
                            </h2>
                          </div>
                          <div>
                            <h2 className="text-black font-medium mb-2">
                              Height: {treatmentData?.petDetails?.height} cm
                            </h2>
                          </div>

                          <div>
                            <h2 className="text-black text-center  font-medium mb-2">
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
                        <div className="flex-grow">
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
                            className={`h-[300px] rounded-md ${isEditing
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

                <div className="bg-gray-50 px-6 py-4 border-t border-gray-200">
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
