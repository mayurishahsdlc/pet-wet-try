import React, { useState } from 'react';
import { FaCopy } from 'react-icons/fa';

const GeneralExamination = ({ open, onClose, setStep }) => {
  // console.log('GeneralExamination component rendered');
  const [inputs, setInputs] = useState({
    prophylaxis: '',
    deworming: '',
    ektoparasites: '',
    nails: '',
    analGlands: '',
    vitalParameters: '',
    abnormalities: '',
    temperature: '',
    pulse: '',
    respiration: '',
    capillary: '',
  });

  const [anamnesisText, setAnamnesisText] = useState('');
  const [note, setNote] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setInputs({ ...inputs, [name]: value });

    const nonEmptyInputs = Object.entries(inputs)
      .filter(([key, val]) => val && name !== key)
      .concat([[name, value]])
      .filter(([_, val]) => val);

    const summary = nonEmptyInputs
      .map(([key, val]) => {
        const label = key
          .replace(/([A-Z])/g, ' $1')
          .replace(/^./, (str) => str.toUpperCase());
        return `${label}: ${val}`;
      })
      .join('\n');

    setAnamnesisText(summary);
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-[90%] max-w-4xl shadow-lg relative">
        <button
          className="absolute top-2 right-2 text-gray-500 hover:text-black"
          onClick={onClose}
        >
          ✕
        </button>
        <h2 className="text-xl font-bold text-center mb-4">
          Diagnosis General Examination
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
          <div className="space-y-3 md:col-span-2">
            {[
              { label: 'Prophylaxis Inputs', name: 'prophylaxis' },
              { label: 'Deworming (opt.)', name: 'deworming' },
              { label: 'Ektoparasites (opt.)', name: 'ektoparasites' },
              { label: 'Nails (opt.)', name: 'nails' },
              { label: 'Anal Glands (opt.)', name: 'analGlands' },
              { label: 'Vital Parameters', name: 'vitalParameters' },
              { label: 'Abnormalities', name: 'abnormalities' },
              { label: 'Body Temperature', name: 'temperature' },
              { label: 'Pulse', name: 'pulse' },
              { label: 'Respiratory Rate', name: 'respiration' },
              { label: 'Capillary Filling Time', name: 'capillary' },
            ].map((field) => (
              <div className="flex items-center space-x-2" key={field.name}>
                <label className="w-48">{field.label}</label>
                <input
                  name={field.name}
                  value={inputs[field.name]}
                  onChange={handleChange}
                  className="flex-1 border px-2 py-1 rounded"
                />
              </div>
            ))}
          </div>

          <div className="flex flex-col space-y-2 relative">
            <label className="font-medium">Anamnesis Text</label>
            <div className="relative">
              <textarea
                className="border rounded p-2 h-full min-h-[300px] w-full pr-10"
                value={anamnesisText}
                onChange={(e) => setAnamnesisText(e.target.value)}
                placeholder="Examination findings will appear here..."
              />
              <button
                className="absolute top-2 right-2 text-gray-500 hover:text-blue-600"
                onClick={() => navigator.clipboard.writeText(anamnesisText)}
                title="Copy to clipboard"
              >
                <FaCopy />
              </button>
            </div>
          </div>
        </div>
        <div className="flex justify-end mt-6 space-x-4">
          <button
            onClick={() => setStep('treatmentPopup')}
            className="inline-flex justify-center rounded-md border border-transparent bg-gray-500 px-4 py-2 text-sm font-medium text-white hover:bg-gray-700"
          >
            Back
          </button>
          <button
            onClick={() => setStep('diagnosisFurtherExamination')}
            className="inline-flex justify-center rounded border border-transparent bg-secondary px-4 py-2 text-sm font-medium text-white hover:bg-secondary/80"
          >
            Save and Next
          </button>
        </div>
      </div>
    </div>
  );
};

export default GeneralExamination;
