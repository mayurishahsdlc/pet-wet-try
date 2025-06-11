import { useState, Fragment } from 'react';
import { Dialog, Transition } from '@headlessui/react';
import { FaCopy, FaPen, FaTimes, FaUserAlt } from 'react-icons/fa';
import { toast } from 'react-toastify';
import { apiPOST } from '../../../utils/apiHelper';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';
import backArrow from "../../../images/icon/backarrow.svg"

const OtherPets = ({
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
   currentStep = 5,
  totalSteps = 5,
}) => {
  const [otherPetsEffected, setOtherPetsEffected] = useState(null);
  const [editorContent, setEditorContent] = useState(
    'Other pets who are living in the same household "are" / "are not" effected.',
  );
  const [note, setNote] = useState('');
  const [isEditing, setIsEditing] = useState(true);
  const [showPatientInfo, setShowPatientInfo] = useState(false);

  const handleRadioChange = (e) => {
    const value = e.target.value;
    setOtherPetsEffected(value);

    if (value === 'yes') {
      setEditorContent(
        'Other pets who are living in the same household "are" effected.',
      );
    } else if (value === 'no') {
      setEditorContent(
        'Other pets who are living in the same household "are not" effected.',
      );
    }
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

  const handleSubmit = async () => {
    const payload = {
      otherPets: {
        effected: otherPetsEffected === 'yes',
        note: editorContent,
      },
    };

    try {
      const response = await apiPOST(
        `/treatment/update-treatment/${appointmentId}`,
        payload,
      );

      if (response.status === 200) {
        toast.success('Other pets information saved successfully');
        setStep(7);
      } else {
        toast.error('Failed to save other pets information');
      }
    } catch (error) {
      console.error('Error:', error);
      toast.error('Failed to save other pets information');
    }
  };

  const handleSkip = () => { 
    setStep(7);
   }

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
                {/* Header with View Patient Info Button */}
                <div className="bg-gray-50 px-6 py-4 border-b border-gray-200 flex-shrink-0">
                  <div className="flex items-center justify-between">
                    {/* <div className="w-5"></div> */}
                    <span onClick={() => setStep("treatmentPopup")}>
                      <img src={backArrow} alt="backArrow" className='w-5 cursor-pointer' />
                    </span>
                    <button
                      onClick={togglePatientInfo}
                      className="inline-flex items-center px-3 py-1 bg-secondary2 text-white rounded  transition-colors"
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
                      Anamnesis Process (Other Pets)
                    </Dialog.Title>

                    {/* View Patient Info Button in the header */}

                    <button
                      onClick={onClose}
                      className="text-gray-500 hover:text-gray-700 focus:outline-none"
                    >
                      <FaTimes className="h-5 w-5" />
                    </button>
                  </div>
                </div>

                {/* Main Content */}
                <div className="overflow-y-auto flex-grow px-6 py-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 h-full">
                    <div className="p-4 rounded-lg flex flex-col">
                      <div className="space-y-4 flex-grow mr-8">
                        {/* Other Pets Section */}
                        <div className="space-y-2">
                          <p className="text-sm font-medium text-black">
                            Are other pets who are living in the same household
                            also effected?
                          </p>
                          <div className="flex items-center space-x-4 ml-1">
                            <label className="flex items-center space-x-1">
                              <input
                                type="radio"
                                name="otherPets"
                                value="yes"
                                checked={otherPetsEffected === 'yes'}
                                onChange={handleRadioChange}
                                className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                              />
                              <span className="text-sm">Yes</span>
                            </label>
                            <label className="flex items-center space-x-1">
                              <input
                                type="radio"
                                name="otherPets"
                                value="no"
                                checked={otherPetsEffected === 'no'}
                                onChange={handleRadioChange}
                                className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                              />
                              <span className="text-sm">No</span>
                            </label>
                          </div>
                        </div>

                        {/* Note Section */}
                        <div className="mt-4">
                          <h2 className="text-md text-start font-bold text-black mb-2">
                            Note
                          </h2>
                          <textarea
                            className="w-full h-32 p-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                            value={note}
                            onChange={(e) => setNote(e.target.value)}
                            placeholder="Enter note"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Right Column - Anamnesis Text */}
                    <div className="p-4 flex flex-col h-full">
                      {/* Display Patient Info if showPatientInfo is true */}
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
                                onChange={() => {}}
                                className="w-full h-40 p-2 text-sm border rounded focus:outline-none focus:ring-2 focus:ring-secondary"
                              />
                            </div>

                            <div>
                              <h2 className="text-black text-center text-lg font-medium mb-2">
                                Patient Info History
                              </h2>
                              <textarea
                                value={''}
                                onChange={() => {}}
                                className="w-full h-40 p-2 text-sm border rounded focus:outline-none focus:ring-2 focus:ring-secondary"
                              />
                            </div>
                          </div>
                        </div>
                      ) : (
                        <div className="h-[70%]">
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
                      )}
                    </div>
                  </div>
                </div>

                {/* Footer Section */}
                <div className="bg-gray-50 px-6 py-4 border-t border-gray-200 flex-shrink-0">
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
                      onClick={() => setStep(5)}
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

export default OtherPets;
