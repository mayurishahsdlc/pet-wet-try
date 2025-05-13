import React, { useState } from 'react';
import { FaCopy } from 'react-icons/fa';
import axios from 'axios';
import { toast } from 'react-toastify';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';
import { apiPOST } from '../../../utils/apiHelper';
import { FaUserAlt, FaTimes } from 'react-icons/fa';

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
  const [isEditing, setIsEditing] = useState(false); // New state for edit mode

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

  const [showPatientInfo, setShowPatientInfo] = useState(false);
  const togglePatientInfo = () => setShowPatientInfo((prev) => !prev);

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

  const handleEditorChange = (value) => {
    setEditorText(value);
  };

  if (!open) return null;

  const handleSubmit = async () => {
    setIsLoading(true);

    const payload = {
      // appointmentId: appointmentId,
      // generalExamination: {
      //   prophylaxisInputs: { ...checked },
      //   vitalParameters: { ...inputs },
      //   abnormalities: showAbnormalities ? abnormalities : '',
      //   diagnosisText: generateDiagnosisTextString(),
      // },
      diagnosis: {
        suspectedDiagnosis: form.suspectedDiagnosis,
        differentialDiagnosis: form.differentialDiagnosis,
        finalDiagnosis: form.finalDiagnosis,
        diagnosisText: {
          suspected: `The Suspected Diagnosis: ${form.suspectedDiagnosis}`,
          differential: `The Differential Diagnosis: ${form.differentialDiagnosis}`,
          final: `The Final Diagnosis is: ${form.finalDiagnosis}`,
        },
        notes: editorText,
      },
    };

    try {
      const response = await apiPOST(
        '/treatment/update-treatment/6815c54757fe097f7bac25b1',
        payload,
      );
      if (response.status === 200) {
        toast.success('Treatment updated successfully');
        setStep('treatmentPopup');
      } else {
        toast.error('Failed to update treatment');
      }
    } catch (error) {
      toast.error('Error occurred while updating treatment');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSkip = () => { 
    setStep('treatmentPopup');
   }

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
        <div className="p-4 w-full flex flex-col border-l border-gray-300 rounded-tr-xl rounded-br-xl">
          <h3 className="text-lg font-semibold text-center mb-4">
            Diagnosis Text
          </h3>

          <div className="bg-gray-100 rounded-lg p-4 relative shadow-sm mb-6 break-words">
            <div className="text-sm mb-2">
              <p>The Suspected Diagnosis:</p>
              {isEditing ? (
                <input
                  type="text"
                  name="suspectedDiagnosis"
                  value={form.suspectedDiagnosis}
                  onChange={handleChange}
                  className="border rounded px-3 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-200"
                />
              ) : (
                <p className="break-words ml-2">
                  {form.suspectedDiagnosis || '...'}
                </p>
              )}
            </div>
            <div className="text-sm mb-2">
              <p>The Differential Diagnosis:</p>
              {isEditing ? (
                <input
                  type="text"
                  name="differentialDiagnosis"
                  value={form.differentialDiagnosis}
                  onChange={handleChange}
                  className="border rounded px-3 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-200"
                />
              ) : (
                <p className="break-words ml-2">
                  {form.differentialDiagnosis || '...'}
                </p>
              )}
            </div>
            <div className="text-sm">
              <p>The Final Diagnosis is:</p>
              {isEditing ? (
                <input
                  type="text"
                  name="finalDiagnosis"
                  value={form.finalDiagnosis}
                  onChange={handleChange}
                  className="border rounded px-3 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-200"
                />
              ) : (
                <p className="break-words ml-2">
                  {form.finalDiagnosis || '...'}
                </p>
              )}
            </div>

            {/* Action Buttons */}
            <div className="absolute top-2 right-2 flex gap-2">
              <button
                onClick={() => {
                  const fullText = `
                      Suspected Diagnosis: ${form.suspectedDiagnosis || '...'}
                      Differential Diagnosis: ${form.differentialDiagnosis || '...'
                    }
                      Final Diagnosis: ${form.finalDiagnosis || '...'}
                      Additional Notes: ${editorText || ''}
                      `;
                  navigator.clipboard.writeText(fullText);
                  toast.success('Diagnosis text copied to clipboard!');
                }}
                title="Copy text"
                className="text-gray-500 hover:text-black"
              >
                <FaCopy />
              </button>
              <button
                onClick={() => setIsEditing(!isEditing)}
                title={isEditing ? 'Save' : 'Edit'}
                className="text-gray-500 hover:text-black"
              >
                {isEditing ? 'Save' : 'Edit'}
              </button>
            </div>
          </div>

          {/* Free Text Field - React Quill Editor */}
          <h4 className="text-lg font-semibold mb-2 text-center">
            Free Text Field
          </h4>
          <ReactQuill
            value={editorText}
            onChange={handleEditorChange}
            className="border rounded-md p-3 text-sm"
            placeholder="Additional vet notes or further diagnostic tests..."
            style={{
              minHeight: '150px',
              maxHeight: '200px',
              overflowY: 'auto',
            }} // Adjust height and make scrollable
          />

          {/* Buttons */}
          <div className="flex justify-end gap-4 mt-6">
            <button
              type="button"
              className="inline-flex items-center justify-center rounded-md border border-gray-300 bg-transparent px-4 py-2 text-sm font-medium text-gray-600 hover:bg-gray-100 hover:text-gray-800 transition duration-150"
              onClick={handleSkip}
            >
              Skip
            </button>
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
