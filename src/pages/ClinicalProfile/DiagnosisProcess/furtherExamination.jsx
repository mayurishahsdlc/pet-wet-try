import React, { useState } from 'react';
import { FaCopy } from 'react-icons/fa';
import axios from 'axios';
import { toast } from 'react-toastify';
import { apiPOST } from '../../../utils/apiHelper';

const FurtherExamination = ({ open, onClose, setStep, appointmentId }) => {
  const [form, setForm] = useState({
    suspectedDiagnosis: '',
    differentialDiagnosis: '',
    finalDiagnosis: '',
  });
  const [editorText, setEditorText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [checked, setChecked] = useState({});
  const [inputs, setInputs] = useState({});
  const [abnormalities, setAbnormalities] = useState('');
  const [showAbnormalities, setShowAbnormalities] = useState(false);

  const generateDiagnosisTextString = () => {
    return `Diagnosis string generated based on your inputs`;
  };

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

  const handleSubmit = async () => {
    setIsLoading(true);

    const payload = {
      // appointmentId: appointmentId,
      generalExamination: {
        prophylaxisInputs: { ...checked },
        vitalParameters: { ...inputs },
        abnormalities: showAbnormalities ? abnormalities : '',
        diagnosisText: generateDiagnosisTextString(),
      },
      diagnosisData: {
        suspectedDiagnosis: form.suspectedDiagnosis,
        differentialDiagnosis: form.differentialDiagnosis,
        finalDiagnosis: form.finalDiagnosis,
        diagnosisText: {
          suspected: `The Suspected Diagnosis: ${form.suspectedDiagnosis}`,
          differential: `The Differential Diagnosis: ${form.differentialDiagnosis}`,
          final: `The Final Diagnosis is: ${form.finalDiagnosis}`,
        },
        freeText: '',
      },
    };

    try {
      const response = await apiPOST(
        '/treatment/update-treatment/6815c54757fe097f7bac25b1',
        payload,
      );
      if (response.status === 200) {
        toast.success('Treatment updated successfully');
        setStep('medicationPlan');
      } else {
        toast.error('Failed to update treatment');
      }
    } catch (error) {
      toast.error('Error occurred while updating treatment');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black bg-opacity-40 flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-4xl rounded-xl shadow-xl relative flex flex-col md:flex-row">
        <button
          onClick={onClose}
          className="absolute top-2 right-3 text-gray-500 hover:text-black text-xl font-bold"
        >
          &times;
        </button>

        {/* Left Side - Diagnosis Inputs */}
        <div className="p-4 md:w-full border-r flex flex-col">
          <h2 className="text-lg font-semibold mb-8 text-center">
            Final/Suspected Diagnosis
          </h2>

          {[
            { label: 'Suspected Diagnosis', name: 'suspectedDiagnosis' },
            { label: 'Differential Diagnosis', name: 'differentialDiagnosis' },
            { label: 'Final Diagnosis', name: 'finalDiagnosis' },
          ].map((field) => (
            <div key={field.name} className="mb-6 flex justify-center">
              <label className="block text-sm font-medium mr-2 w-40">
                {field.label}:
              </label>
              <input
                type="text"
                name={field.name}
                value={form[field.name]}
                onChange={handleChange}
                className="border rounded px-3 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-200"
                placeholder={`Enter ${field.label.toLowerCase()}`}
              />
            </div>
          ))}
        </div>

        {/* Right Side - Diagnosis Summary */}
        <div className="p-4 md:w-1/2 flex flex-col border-l border-gray-300 rounded-tr-xl rounded-br-xl">
          <h3 className="text-lg font-semibold text-center mb-4">
            Diagnosis Text
          </h3>

          <div className="bg-gray-100 rounded-lg p-4 relative shadow-sm mb-6 break-words">
            <div className="text-sm mb-2">
              <p>The Suspected Diagnosis:</p>
              <p className="break-words ml-2">
                {form.suspectedDiagnosis || '...'}
              </p>
            </div>
            <div className="text-sm mb-2">
              <p>The Differential Diagnosis:</p>
              <p className="break-words ml-2">
                {form.differentialDiagnosis || '...'}
              </p>
            </div>
            <div className="text-sm">
              <p>The Final Diagnosis is:</p>
              <p className="break-words ml-2">{form.finalDiagnosis || '...'}</p>
            </div>

            {/* Action Buttons */}
            <div className="absolute top-2 right-2 flex gap-2">
              <button
                onClick={() => navigator.clipboard.writeText(editorText)}
                title="Copy text"
                className="text-gray-500 hover:text-black"
              >
                <FaCopy />
              </button>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-2 text-center">
              Free Text Field
            </h4>
            <textarea
              placeholder="Additional vet notes or further diagnostic tests..."
              className="w-full h-32 border rounded-md p-3 text-sm resize-none break-words focus:outline-none focus:ring-2 focus:ring-cyan-200"
            />
          </div>

          {/* Buttons */}
          <div className="flex justify-end gap-4 mt-6">
            <button
              className="inline-flex justify-center rounded-md border text-white border-gray-300 bg-gray-500 px-4 py-2 text-sm font-medium hover:bg-gray-700"
              onClick={() => setStep('diagnosisFurtherExamination')}
            >
              Back
            </button>
            <button
              onClick={handleSubmit}
              disabled={isLoading}
              className="inline-flex items-center justify-center rounded-md border border-transparent bg-secondary px-4 py-2 text-sm font-medium text-white hover:bg-secondary/80 transition-colors disabled:opacity-50"
            >
              {isLoading ? 'Saving...' : 'Save and Next'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FurtherExamination;
