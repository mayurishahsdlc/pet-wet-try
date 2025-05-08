import React, { useEffect, useState } from 'react';
import { Dialog, Transition } from '@headlessui/react';
import { Fragment } from 'react';
import { XMarkIcon } from '@heroicons/react/24/outline';
import { apiGET } from '../../utils/apiHelper';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';

const TreatmentPop = ({
  open,
  onClose,
  appointmentId,
  petId,
  hospitalId,
  ownerId,
  vetId,
  setStep = { setStep },
}) => {
  const [treatmentData, setTreatmentData] = useState(null);
  const [note, setNote] = useState('');
  const [noteData, setNoteData] = useState('');
  const [showNoteSection, setShowNoteSection] = useState(false);
  useEffect(() => {
    const fetchTreatmentData = async () => {
      try {
        const response = await apiGET(
          '/treatment/get-treatment/6815c54757fe097f7bac25b1',
        );

        if (response.status) {
          setTreatmentData(response.data.data);
          console.log('treatemtn Data', treatmentData);
        }
      } catch (error) {
        console.error('Error fetching treatment data', error);
      }
    };

    fetchTreatmentData();
  }, []);

  const isStepCompleted = (step) => {
    if (!treatmentData) return false;

    switch (step) {
      case 'anamnesis':
        return treatmentData.otherPets !== undefined;
      case 'diagnosis':
        return treatmentData.generalExamination !== undefined;
      case 'treatment':
        return treatmentData.surgery !== undefined;
      default:
        return false;
    }
  };

  const getStepStyle = (step) => {
    return isStepCompleted(step)
      ? 'bg-secondary text-white [&>h2]:text-white [&_li]:text-white' // Completed step style
      : 'bg-white text-black';
  };

  const handleNoteClick = (type) => {
    // setShowNoteSection(true);
    if (type === 'Prophylaxis') {
      setNoteData(treatmentData?.Prophylaxis?.notes || 'No Summary found');
      console.log('note data', noteData);
    } else if (type === 'Feeding') {
      setNoteData(treatmentData?.Feeding?.[0]?.notes || 'No Summary found');
    } else if (type === 'Symptoms') {
      setNoteData(treatmentData?.Symptoms?.note || 'No Summary found');
    } else if (type === 'PreviousDisease') {
      setNoteData(treatmentData?.previousDisease?.note || 'No Summary found');
    } else if (type === 'OtherPets') {
      setNoteData(treatmentData?.otherPets?.note || 'No Summary found');
    } else if (type === 'GeneralExamination') {
      setNoteData(
        treatmentData?.generalExamination?.diagnosisText || 'No Summary found',
      );
    } else if (type === 'FurtherExamination') {
      setNoteData(
        treatmentData?.furtherExamination?.note || 'No Summary found',
      );
    } else if (type === 'Diagnosis') {
      setNoteData(treatmentData?.diagnosis?.notes || 'No Summary found');
    } else if (type === 'MedicationPlan') {
      setNoteData(treatmentData?.medicationPlan?.note || 'No Summary found');
    } else if (type === 'RegularAppointments') {
      setNoteData(
        treatmentData?.regularAppointments?.note || 'No Summary found',
      );
    } else if (type === 'Surgery') {
      setNoteData(treatmentData?.surgery?.note || 'No Summary found');
    }
    setShowNoteSection(true);
  };

  const handleCancel = () => {
    setShowNoteSection(false);
    setNote('');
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
              <Dialog.Panel className="w-full max-w-6xl transform overflow-hidden rounded-2xl bg-white p-6 text-left align-middle shadow-xl transition-all">
                <div className="flex justify-between items-center mb-4">
                  <Dialog.Title
                    as="h3"
                    className="text-xl font-semibold leading-6 text-gray-900"
                  >
                    Appointment Details
                  </Dialog.Title>
                  <button
                    type="button"
                    className="rounded-md bg-white text-gray-400 hover:text-gray-500 focus:outline-none"
                    onClick={onClose}
                  >
                    <XMarkIcon className="h-6 w-6" aria-hidden="true" />
                  </button>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <div className="bg-white rounded-lg shadow-lg p-6">
                    <h1 className="text-center text-black text-xl font-semibold mb-6">
                      Treatment
                    </h1>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <div
                          className={`mb-6 border-2 p-1 cursor-pointer rounded-md ${getStepStyle(
                            'anamnesis',
                          )}`}
                          onClick={() => setStep(2)}
                        >
                          <h2 className="text-lg font-medium mb-2">
                            Anamnesis Process
                          </h2>
                          <ul className="list-inside list-decimal space-y-1">
                            <li>Prophylaxis</li>
                            <li>Feeding</li>
                            <li>Symptoms</li>
                            <li>Previous Disease</li>
                            <li>Other Pets</li>
                          </ul>
                        </div>

                        <div
                          className={`mb-6 border-2 p-1 cursor-pointer rounded-md ${getStepStyle(
                            'diagnosis',
                          )}`}
                          onClick={() => setStep('generalExamination')}
                        >
                          <h2 className="text-black text-lg font-medium mb-2">
                            Diagnosis Process
                          </h2>
                          <ul className="list-inside h-40 list-decimal text-black space-y-1">
                            <li>General Examination</li>
                            <li>Further Examination</li>
                            <li>Diagnosis</li>
                          </ul>
                        </div>
                        <div className="mt-6">
                          <div
                            className={`mb-6 border-2 p-1 cursor-pointer rounded-md ${getStepStyle(
                              'treatment',
                            )}`}
                            onClick={() => setStep('medicationPlan')}
                          >
                            <h2 className="text-black text-lg font-medium mb-2">
                              Treatment Process
                            </h2>
                            <ul className="list-inside h-30 list-decimal text-black space-y-1">
                              <li>Medication Plan</li>
                              <li>Regular Appointments</li>
                              <li>Surgery</li>
                            </ul>
                          </div>
                        </div>
                      </div>

                      <div>
                        <div
                          className={
                            'mb-6 border-2 p-1 cursor-pointer rounded-md  border-secondary'
                          }
                        >
                          <h2 className="text-lg font-medium mb-2">
                            Anamnesis Text
                          </h2>
                          <ul className="list-inside space-y-1">
                            <li>
                              <button
                                className="w-full text-left  bg-white  rounded-md  hover:text-secondary"
                                onClick={() => handleNoteClick('Prophylaxis')}
                              >
                                Prophylaxis
                              </button>
                            </li>
                            <li>
                              <button
                                className="w-full text-left  bg-white  rounded-md  hover:text-secondary"
                                onClick={() => handleNoteClick('Feeding')}
                              >
                                Feeding
                              </button>
                            </li>
                            <li>
                              <button
                                className="w-full text-left  bg-white  rounded-md  hover:text-secondary"
                                onClick={() => handleNoteClick('Symptoms')}
                              >
                                Symptoms
                              </button>
                            </li>
                            <li>
                              <button
                                className="w-full text-left  bg-white  rounded-md  hover:text-secondary"
                                onClick={() =>
                                  handleNoteClick('PreviousDisease')
                                }
                              >
                                Previous Disease
                              </button>
                            </li>
                            <li>
                              <button
                                className="w-full text-left  bg-white  rounded-md  hover:text-secondary"
                                onClick={() => handleNoteClick('OtherPets')}
                              >
                                Other Pets
                              </button>
                            </li>
                          </ul>
                        </div>

                        <div
                          className={
                            'mb-6 border-2 p-1 cursor-pointer border-secondary rounded-md '
                          }
                        >
                          <h2 className="text-black text-lg font-medium mb-2">
                            Diagnosis Text
                          </h2>
                          <ul className="list-inside  h-40 text-black space-y-1">
                            <li>
                              <button
                                className="w-full text-left  bg-white  rounded-md  hover:text-secondary"
                                onClick={() =>
                                  handleNoteClick('GeneralExamination')
                                }
                              >
                                General Examination
                              </button>
                            </li>

                            <li>
                              <button
                                className="w-full text-left  bg-white  rounded-md  hover:text-secondary"
                                onClick={() =>
                                  handleNoteClick('FurtherExamination')
                                }
                              >
                                Further Examination
                              </button>
                            </li>
                            <li>
                              <button
                                className="w-full text-left  bg-white  rounded-md  hover:text-secondary"
                                onClick={() => handleNoteClick('Diagnosis')}
                              >
                                Diagnosis
                              </button>
                            </li>
                            {/* <li>
                              <button className="w-full text-left  bg-white  rounded-md  hover:text-secondary">
                                Free Text (vet notes)
                              </button>
                            </li> */}
                          </ul>
                        </div>
                        <div
                          className={
                            'mb-6 border-2 p-1 cursor-pointer rounded-md border-secondary'
                          }
                        >
                          <h2 className="text-black text-lg font-medium mb-2">
                            Treatment Text
                          </h2>
                          <ul className="list-inside h-30 text-black space-y-1">
                            <li>
                              {' '}
                              <button
                                className="w-full text-left  bg-white  rounded-md  hover:text-secondary"
                                onClick={() =>
                                  handleNoteClick('MedicationPlan')
                                }
                              >
                                Medication Plan
                              </button>
                            </li>
                            <li>
                              <button
                                className="w-full text-left  bg-white  rounded-md  hover:text-secondary"
                                onClick={() =>
                                  handleNoteClick('RegularAppointments')
                                }
                              >
                                Regular Appointments
                              </button>
                            </li>
                            <li>
                              <button
                                className="w-full text-left  bg-white  rounded-md  hover:text-secondary"
                                onClick={() => handleNoteClick('Surgery')}
                              >
                                Surgery
                              </button>
                            </li>
                            {/* <li>
                              <button className="w-full text-left  bg-white  rounded-md  hover:text-secondary">
                                Free Text (vet notes)
                              </button>
                            </li> */}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div>
                    {showNoteSection ? (
                      <div className="bg-white  rounded-lg shadow-lg p-6">
                        <h1 className="text-center text-black text-xl font-semibold mb-6">
                          Summary
                        </h1>
                        <ReactQuill
                          value={noteData}
                          onChange={(content) => setNoteData(content)}
                          readOnly={true}
                          toolbar={false}
                          style={{ height: 'auto', minHeight: '200px' }}
                        />
                        <div className="flex justify-center mt-4">
                          <button
                            className="bg-secondary text-white rounded-md py-2 px-4"
                            onClick={handleCancel}
                          >
                            Close
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="bg-white rounded-lg shadow-lg p-6">
                        <h1 className="text-center text-black text-xl font-semibold mb-6">
                          Base Info
                        </h1>

                        <div className="space-y-6">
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
                    )}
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

export default TreatmentPop;
