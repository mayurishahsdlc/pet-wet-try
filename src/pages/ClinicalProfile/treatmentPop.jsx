import React, { useEffect, useState } from 'react';
import { Dialog, Transition } from '@headlessui/react';
import { Fragment } from 'react';
import { XMarkIcon } from '@heroicons/react/24/outline';
import { apiGET } from '../../utils/apiHelper';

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

  useEffect(() => {
    const fetchTreatmentData = async () => {
      try {
        const response = await apiGET(
          '/treatment/get-treatment/6815c54757fe097f7bac25b1',
        );

        if (response.status) {
          setTreatmentData(response.data.data);
        }
      } catch (error) {
        console.error('Error fetching treatment data', error);
      }
    };

    fetchTreatmentData();
  }, [appointmentId]);

  const isStepCompleted = (step) => {
    if (!treatmentData) return false;

    switch (step) {
      case 'anamnesis':
        // Check if otherPets exists in response
        return treatmentData.otherPets !== undefined;
      case 'diagnosis':
        // Check if generalExamination exists in response
        return treatmentData.generalExamination !== undefined;
      case 'treatment':
        // Check if surgery exists in response
        return treatmentData.surgery !== undefined;
      default:
        return false;
    }
  };

  // Dynamic styles based on step completion
  const getStepStyle = (step) => {
    return isStepCompleted(step)
      ? 'bg-secondary text-white [&>h2]:text-white [&_li]:text-white' // Completed step style
      : 'bg-white text-black'; // Incomplete step style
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
                          <h2 className="text-lg font-medium mb-2 ">
                            Anamnesis Text
                          </h2>
                          <ul className="list-inside list-decimal h-34 text-black space-y-1">
                            <li>Prophylaxis</li>
                            <li>Feeding</li>
                            <li>Symptoms</li>
                            <li>Previous Disease</li>
                            <li>Other Pets</li>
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
                          <ul className="list-inside list-decimal h-40 text-black space-y-1">
                            <li>General Examination</li>
                            <li>Further Examination</li>
                            <li>Diagnosis</li>
                            <li>Free Text (vet notes)</li>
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
                          <ul className="list-inside list-decimal h-30 text-black space-y-1">
                            <li>Medication Plan</li>
                            <li>Regular Appointments</li>
                            <li>Surgery</li>
                            <li>Free Text (vet notes)</li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>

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
