import React, { useState, Fragment } from 'react';
import { Dialog, Transition } from '@headlessui/react';
import { FaTimes, FaCopy } from 'react-icons/fa';
import { apiPOST } from '../../../utils/apiHelper';
import { toast } from 'react-toastify';

const PrevDisease = ({ open, onClose, setStep, appointmentId }) => {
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

  const handleSubmit = async () => {
    const payload = {
      // appointmentId,
      previousDisease: {
        areas: Object.keys(selectedDiseases).map((area) => ({
          areaName: area,
          diseases: selectedDiseases[area],
        })),
        // summary: anamnesisText,
      },
    };

    try {
      const response = await apiPOST(
        '/treatment/update-treatment/67ea7c332f8dcda6b419b0d0',
        payload,
      );

      if (response.status === 200) {
        toast.success('Previous diseases information saved successfully');
        setStep(6);
      } else {
        toast.error('Failed to save previous diseases information');
      }
    } catch (error) {
      console.error('Error:', error);
      toast.error('Failed to save previous diseases information');
    }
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
                <h2 className="font-bold text-2xl mb-6">
                  Anamnesis Process (Previous Diseases)
                </h2>
                <div className="grid grid-cols-3 gap-6">
                  <div className="p-6 overflow-y-auto max-h-[70vh] col-span-2">
                    <div className="flex flex-wrap gap-2">
                      {bodyAreas.map((area) => (
                        <div key={area.title} className="w-[150px]">
                          <h3 className="font-semibold text-[12px] text-center mb-2 bg-gray-200 p-1 rounded">
                            {area.title}
                          </h3>
                          <div className="flex flex-col gap-1">
                            {area.diseases.map((disease) => (
                              <button
                                key={disease}
                                className={`p-1 text-[10px] border rounded text-left ${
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

                  <div className="p-4 ">
                    {/* <h2 className="font-bold text-2xl mb-4">Anamnesis Text</h2> */}

                    <div className="relative ">
                      <div className="text-sm font-bold  p-2 mr-60">
                        Summary
                      </div>
                      <textarea
                        className="border p-4 rounded-md w-full h-[70vh] text-sm pr-10"
                        value={anamnesisText}
                        onChange={handleAnamnesisChange}
                        placeholder="Summary..."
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
                      onClick={handleSubmit}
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
