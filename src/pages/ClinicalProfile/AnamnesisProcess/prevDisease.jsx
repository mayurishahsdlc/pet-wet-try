import React, { useState, Fragment } from 'react';
import { Dialog, Transition } from '@headlessui/react';
import { FaTimes, FaCopy } from 'react-icons/fa';

const PrevDisease = ({ open, onClose, setStep }) => {
  const bodyAreas = [
    {
      title: 'Gastro Intestinal Tract',
      diseases: [
        'Obesity',
        'Allergies',
        'Pancreatitis',
        'Gastric Torsion',
        'IBD',
        'Foreign Body',
      ],
    },
    {
      title: 'Oral Cavity',
      diseases: [
        'Dental Disease (FORL)',
        'Dental Calculus',
        'Dental Extractions',
      ],
    },
    {
      title: 'Respiratory System',
      diseases: [
        'Kernel Cough',
        'Asthma',
        'Pneumonia',
        'Tracheal Collapse',
        'Bronchial Cough',
      ],
    },
    {
      title: 'Cardiovascular System',
      diseases: [
        'Mitral Valve Insufficiency',
        'PDA',
        'Hypertensive',
        'DCM',
        'HCM',
      ],
    },
    { title: 'Eyes', diseases: ['Conjunctivitis', 'Corneal Ulcer'] },
    {
      title: 'Neurology',
      diseases: ['Epilepsy', 'Herniated Disc', 'Vestibular Syndrome'],
    },
    {
      title: 'Skeleton and Muscles',
      diseases: [
        'Arthritis',
        'Patella Luxation',
        'Cruciate Ligament Tear',
        'Bone Fracture',
      ],
    },
    { title: 'Skin', diseases: ['Alopecia', 'Ear Infection', 'Hot Spot'] },
    { title: 'Tumor', diseases: ['Tumor Type'] },
    {
      title: 'Urogenital Tract',
      diseases: ['Renal Insufficiency', 'Pyometra', 'Cystitis'],
    },
    {
      title: 'Endocrinology',
      diseases: ['Diabetes', 'Hypothyroidism', 'Hyperthyroidism'],
    },
    {
      title: 'Other Organ Systems',
      diseases: ['Parvovirus', 'Cushing', 'Addison', 'FIP', 'FIV', 'FELV'],
    },
  ];

  const [selectedDiseases, setSelectedDiseases] = useState({});
  const [anamnesisText, setAnamnesisText] = useState('');

  const toggleDiseaseSelection = (area, disease) => {
    setSelectedDiseases((prev) => {
      const areaDiseases = prev[area] || [];
      return {
        ...prev,
        [area]: areaDiseases.includes(disease)
          ? areaDiseases.filter((d) => d !== disease)
          : [...areaDiseases, disease],
      };
    });
  };

  const handleAnamnesisChange = (e) => {
    setAnamnesisText(e.target.value);
  };

  const generateAnamnesisText = () => {
    let text = '';
    Object.keys(selectedDiseases).forEach((area) => {
      const diseases = selectedDiseases[area];
      if (diseases.length > 0) {
        text += `${area}: \n`;
        diseases.forEach((disease) => {
          text += `- ${disease}\n`;
        });
      }
    });
    setAnamnesisText(text);
  };

  React.useEffect(() => {
    generateAnamnesisText();
  }, [selectedDiseases]);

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
              <div className="relative w-full max-w-6xl p-6 bg-white rounded-lg">
                <div className="absolute top-4 right-4">
                  <button
                    onClick={onClose}
                    className="text-gray-500 hover:text-gray-700 text-lg"
                  >
                    <FaTimes />
                  </button>
                </div>
                <div className="grid grid-cols-3 gap-6">
                  <div className="p-6 overflow-y-auto max-h-[70vh] col-span-2">
                    <h2 className="font-bold text-2xl mb-6">
                      Previous Disease
                    </h2>
                    <div className="grid grid-cols-4 gap-4">
                      {bodyAreas.map((area) => (
                        <div key={area.title} className="space-y-4">
                          <h3 className="font-semibold text-lg mb-2 text-center">
                            {area.title}
                          </h3>
                          <div className="grid grid-cols-1 gap-2">
                            {area.diseases.map((disease) => (
                              <button
                                key={disease}
                                className={`p-2 border rounded-md text-xs w-full text-left ${
                                  selectedDiseases[area.title]?.includes(
                                    disease,
                                  )
                                    ? 'bg-[#0BD7EC] text-white'
                                    : 'bg-white text-black border-[#0BD7EC]'
                                }`}
                                onClick={() =>
                                  toggleDiseaseSelection(area.title, disease)
                                }
                              >
                                {disease}
                              </button>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="p-6">
                    <h2 className="font-bold text-2xl mb-4">Anamnesis Text</h2>

                    <div className="relative">
                      <textarea
                        className="border p-4 rounded-md w-full h-[60vh] text-sm pr-10"
                        value={anamnesisText}
                        onChange={handleAnamnesisChange}
                        placeholder="Enter anamnesis details here..."
                      />

                      <button
                        onClick={() =>
                          navigator.clipboard.writeText(anamnesisText)
                        }
                        className="absolute top-3 right-3 text-gray-500 hover:text-blue-600"
                        title="Copy text"
                      >
                        <FaCopy />
                      </button>
                    </div>
                  </div>
                </div>

                <div className="flex justify-end mt-6">
                  <div className="flex space-x-4">
                    <button
                      onClick={() => setStep(4)}
                      className="inline-flex justify-center rounded-md border border-transparent bg-gray-500 px-4 py-2 text-sm font-medium text-white hover:bg-gray-700"
                    >
                      Back
                    </button>
                    <button
                      onClick={() => setStep(6)}
                      className="inline-flex justify-center rounded border border-transparent bg-secondary px-4 py-2 text-sm font-medium text-white hover:bg-secondary/80"
                    >
                      Save and Next
                    </button>
                  </div>
                </div>
              </div>
            </Transition.Child>
          </div>
        </div>
      </Dialog>
    </Transition>
  );
};

export default PrevDisease;
