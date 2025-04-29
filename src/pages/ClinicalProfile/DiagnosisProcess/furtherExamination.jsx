import React, { useState } from 'react';
import { FaCopy } from 'react-icons/fa';

const FurtherExamination = ({ open, onClose, setStep }) => {
  const [form, setForm] = useState({
    suspectedDiagnosis: '',
    differentialDiagnosis: '',
    finalDiagnosis: '',
  });
  const [editorText, setEditorText] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => {
      const newForm = { ...prev, [name]: value };
      updateEditorText(newForm);
      return newForm;
    });
  };

  const updateEditorText = (formData) => {
    const text = [
      formData.suspectedDiagnosis &&
        `Suspected Diagnosis: ${formData.suspectedDiagnosis}`,
      formData.differentialDiagnosis &&
        `Differential Diagnosis: ${formData.differentialDiagnosis}`,
      formData.finalDiagnosis && `Final Diagnosis: ${formData.finalDiagnosis}`,
    ]
      .filter(Boolean)
      .join('\n\n');
    setEditorText(text);
  };

  const handleEditorChange = (e) => {
    setEditorText(e.target.value);
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black bg-opacity-40 flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-4xl rounded-xl shadow-xl relative flex flex-col md:flex-row">
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-gray-500 hover:text-black text-xl font-bold"
        >
          &times;
        </button>

        {/* Left Side - Diagnosis Inputs */}
        <div className="p-4 md:w-1/2 border-r flex flex-col">
          <h2 className="text-lg font-semibold mb-4 text-center">
            Final/Suspected Diagnosis
          </h2>

          {[
            { label: 'Suspected Diagnosis', name: 'suspectedDiagnosis' },
            { label: 'Differential Diagnosis', name: 'differentialDiagnosis' },
            { label: 'Final Diagnosis', name: 'finalDiagnosis' },
          ].map((field) => (
            <div key={field.name} className="mb-4">
              <label className="block text-sm font-medium mb-1">
                {field.label}:
              </label>
              <input
                type="text"
                name={field.name}
                value={form[field.name]}
                onChange={handleChange}
                className="w-full border rounded px-3 py-2 text-sm"
                placeholder={`Enter ${field.label.toLowerCase()}`}
              />
            </div>
          ))}
        </div>

        {/* Right Side - Diagnosis Summary */}
        <div className="p-4 md:w-1/2 flex flex-col justify-between">
          <div>
            <h3 className="text-lg font-semibold mb-3">Diagnosis Summary</h3>

            <div className="relative">
              <textarea
                value={editorText}
                onChange={handleEditorChange}
                className="w-full h-64 border rounded p-3 pr-10 text-sm"
              />
              <button
                onClick={() => navigator.clipboard.writeText(editorText)}
                className="absolute top-3 right-3 text-gray-500 "
                title="Copy text"
              >
                <FaCopy />
              </button>
            </div>
          </div>

          {/* Buttons moved here */}
          <div className="flex justify-end gap-4 mt-6">
            <button
              className="inline-flex justify-center rounded-md border text-white border-gray-300 bg-gray-500 px-4 py-2 text-sm font-medium hover:bg-gray-700"
              onClick={() => setStep('diagnosisFurtherExamination')}
            >
              Back
            </button>
            <button
              className="inline-flex justify-center rounded-md border border-transparent bg-secondary px-4 py-2 text-sm font-medium text-white hover:bg-secondary/80"
              onClick={() => setStep('treatmentPopup')}
            >
              Save and Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FurtherExamination;
