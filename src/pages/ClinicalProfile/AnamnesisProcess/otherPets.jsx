import { useState, Fragment } from 'react';
import { Dialog, Transition } from '@headlessui/react';
import { FaCopy, FaPen, FaTimes } from 'react-icons/fa';
import { toast } from 'react-toastify';
import { apiPOST } from '../../../utils/apiHelper';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';

const OtherPets = ({ open, onClose, setStep, appointmentId }) => {
  const [otherPetsEffected, setOtherPetsEffected] = useState(null);
  const [editorContent, setEditorContent] = useState(
    'Other pets who are living in the same household "are" / "are not" effected.',
  );
  const [note, setNote] = useState('');
  const [isEditing, setIsEditing] = useState(false);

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
        note: note,
      },
    };

    try {
      const response = await apiPOST(
        '/treatment/update-treatment/6815c54757fe097f7bac25b1',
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
              <Dialog.Panel
                className="w-full max-w-3xl transform bg-white shadow-xl transition-all flex flex-col"
                style={{ maxHeight: '90vh' }}
              >
                {/* Header */}
                <div className="bg-gray-50 px-6 py-4 border-b border-gray-200 flex-shrink-0">
                  <div className="flex items-center justify-between">
                    <div className="w-5"></div>
                    <Dialog.Title
                      as="h3"
                      className="text-xl font-bold leading-6 text-gray-900"
                    >
                      Anamnesis Process (Other Pets)
                    </Dialog.Title>
                    <button
                      onClick={onClose}
                      className="text-gray-500 hover:text-gray-700 focus:outline-none"
                    >
                      <FaTimes className="h-5 w-5" />
                    </button>
                  </div>
                </div>

                {/* Scrollable Content */}
                <div className="overflow-y-auto flex-grow px-6 py-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Left Column */}
                    <div className="p-4 rounded-lg">
                      <div className="space-y-4">
                        <div className="space-y-2">
                          <div className="flex items-center">
                            {/* <h3 className="text-md font-bold text-gray-700">
                              Anamnesis Other Pets
                            </h3> */}
                          </div>
                          <p className="text-sm font-medium text-balck">
                            Are other pets who are living in the same household
                            also effected?
                          </p>
                          <div className="flex items-center space-x-4 ml-6">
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
                      </div>
                    </div>

                    {/* Right Column */}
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
                      <div className="h-[150px]">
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
                          className={`h-full rounded-md ${
                            isEditing
                              ? 'border-white'
                              : 'border-gray-300 bg-gray-100'
                          }`}
                          readOnly={!isEditing}
                        />
                      </div>
                    </div>

                    {/* Note Section (Full width) */}
                    <div className="p-4 mt-10 md:col-span-2">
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

                {/* Footer */}
                <div className="bg-gray-50 px-6 py-4 border-t border-gray-200 flex-shrink-0">
                  <div className="flex justify-end gap-4">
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
              </Dialog.Panel>
            </Transition.Child>
          </div>
        </div>
      </Dialog>
    </Transition>
  );
};

export default OtherPets;
