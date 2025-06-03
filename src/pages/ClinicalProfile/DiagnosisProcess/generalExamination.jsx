import React, { useState } from 'react';
import { toast } from 'react-toastify';
import { apiPOST } from '../../../utils/apiHelper';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';
import { FaCopy } from 'react-icons/fa';
import { FaUserAlt, FaTimes } from 'react-icons/fa';

const GeneralExamination = ({ 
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
  vetId,
  hospitalId,
  currentStep = 1,
  totalSteps = 3,
}) => {
  const [inputs, setInputs] = useState({
    temperature: '',
    pulse: '',
    respiration: '',
    capillary: '',
  });

  const [abnormalities, setAbnormalities] = useState('');
  const [showAbnormalities, setShowAbnormalities] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [showPatientInfo, setShowPatientInfo] = useState(false);

  const togglePatientInfo = () => {
    setShowPatientInfo((prev) => !prev);
  };

  const [checked, setChecked] = useState({
    deworming: false,
    ektoparasites: false,
    nails: false,
    analGlands: false,
  });

  const handleCheck = (name) => {
    setChecked((prev) => ({ ...prev, [name]: !prev[name] }));
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setInputs((prev) => ({ ...prev, [name]: value }));
  };

  if (!open) return null;

  const generateDiagnosisText = () => (
    <div className="space-y-2 text-sm">
      <div>
        <p className="mb-2">Textfield Prophylaxis Inputs:</p>
        {checked.deworming && (
          <p className="mb-2">
            Deworming: therapeutic treatment necessary, because last treatment
            too long ago/ diarrhea /hiccups/ scratching/ worm eggs visible.
          </p>
        )}
        {checked.ektoparasites && (
          <p className="mb-2">
            Ektoparasites: therapeutic treatment necessary, because last
            treatment too long ago/ parasites visible/ scratching.
          </p>
        )}
        {checked.nails && (
          <p className="mb-2">
            Nail clipping: therapeutic treatment necessary, because last
            treatment too long ago/ damaged nails.
          </p>
        )}
        {checked.analGlands && (
          <p className="mb-2">
            Anal Glands: therapeutic treatment necessary, because last treatment
            too long ago/ inflammation/ scrubbing.
          </p>
        )}
      </div>

      <div>
        <p>Textfield Vital Parameters:</p>
        <p>
          {inputs.temperature &&
            `Body temperature is "${inputs.temperature}" °C. `}
          {inputs.pulse && `Pulse is "${inputs.pulse}" bpm. `}
          {inputs.respiration &&
            `Respiratory Rate is "${inputs.respiration}" bpm. `}
          {inputs.capillary &&
            `Capillary filling time is "${inputs.capillary}" sec. `}
          The mucous membranes are pink /pale /white /cyanotic /icteric. The
          lymph nodes are inconspicuous.
        </p>
      </div>

      {showAbnormalities && (
        <div className="mt-4">
          <p className="mb-2">Textfield Abnormalities:</p>
          <ReactQuill
            value={abnormalities}
            onChange={setAbnormalities}
            className="bg-white"
            theme="snow"
          />
        </div>
      )}
    </div>
  );

  const generateDiagnosisTextString = () => {
    let text = '';

    if (checked.deworming)
      text +=
        'Deworming: therapeutic treatment necessary, because last treatment too long ago/ diarrhea /hiccups/ scratching/ worm eggs visible.\n';
    if (checked.ektoparasites)
      text +=
        'Ektoparasites: therapeutic treatment necessary, because last treatment too long ago/ parasites visible/ scratching.\n';
    if (checked.nails)
      text +=
        'Nail clipping: therapeutic treatment necessary, because last treatment too long ago/ damaged nails.\n';
    if (checked.analGlands)
      text +=
        'Anal Glands: therapeutic treatment necessary, because last treatment too long ago/ inflammation/ scrubbing.\n';

    text += '\n';
    text += inputs.temperature
      ? `Body temperature is "${inputs.temperature}" °C. `
      : '';
    text += inputs.pulse ? `Pulse is "${inputs.pulse}" bpm. ` : '';
    text += inputs.respiration
      ? `Respiratory Rate is "${inputs.respiration}" bpm. `
      : '';
    text += inputs.capillary
      ? `Capillary filling time is "${inputs.capillary}" sec. `
      : '';

    if (showAbnormalities) {
      text += `\nAbnormalities: ${abnormalities || 'No abnormalities noted.'}`;
    }

    return text.trim();
  };

  console.log(appointmentId);

  const handleSubmit = async () => {
    const payload = {
      generalExamination: {
        prophylaxisInputs: { ...checked },
        vitalParameters: { ...inputs },
        abnormalities: showAbnormalities ? abnormalities : '',
        diagnosisText: generateDiagnosisTextString(),
      },
    };

    try {
      const response = await apiPOST(
        `/treatment/update-treatment/${appointmentId}`,
        payload
      );
      if (response.status === 200) {
        toast.success('Treatment updated successfully');
        setStep('diagnosisFurtherExamination');
      } else {
        toast.error('Failed to update treatment');
      }
    } catch (error) {
      console.error('Error:', error);
      toast.error('Error occurred while updating treatment');
    }
  };

  const handleSkip = () => {
    setStep('diagnosisFurtherExamination');
  };

  const copyToClipboard = () => {
    const diagnosisText = generateDiagnosisTextString();
    navigator.clipboard.writeText(diagnosisText).then(() => {
      toast.success('Copied to clipboard!');
    }).catch((err) => {
      toast.error('Failed to copy text');
      console.error(err);
    });
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg w-[90%] shadow-lg relative overflow-hidden h-[90vh] flex flex-col">
        {/* Header */}
        <div className="bg-gray-50 px-6 py-4 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <button
              onClick={togglePatientInfo}
              className="inline-flex items-center px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors"
            >
              <FaUserAlt className="mr-2" />
              {showPatientInfo ? 'Hide Patient Info' : 'View Patient Info'}
            </button>
            <h3 className="text-xl font-bold leading-6 text-gray-900">
              Diagnosis Process (General Examination)
            </h3>
            <button
              onClick={onClose}
              className="text-gray-500 hover:text-gray-700 focus:outline-none"
            >
              <FaTimes className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="px-6 py-4 overflow-y-auto flex-1">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Left Column */}
            <div className="flex flex-wrap justify-between gap-4">
              <div>
                <h3 className="font-medium mb-2">Prophylaxis Inputs</h3>
                <div className="flex flex-col space-y-4">
                  {[
                    { key: 'deworming', label: 'Deworming (opt.)' },
                    { key: 'ektoparasites', label: 'Ektoparasites (opt.)' },
                    { key: 'nails', label: 'Nails (opt.)' },
                    { key: 'analGlands', label: 'Anal Glands (opt.)' },
                  ].map((item) => (
                    <label
                      key={item.key}
                      className="flex items-center space-x-2 text-xs"
                    >
                      <input
                        type="checkbox"
                        checked={checked[item.key]}
                        onChange={() => handleCheck(item.key)}
                        className="w-4 h-4"
                      />
                      <span>{item.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Vital Parameters */}
              <div>
                <h3 className="font-medium mb-2">Vital Parameters</h3>
                {[
                  { key: 'temperature', label: 'Body Temperature', unit: '°C' },
                  { key: 'pulse', label: 'Pulse', unit: 'bpm' },
                  { key: 'respiration', label: 'Respiratory Rate', unit: 'bpm' },
                  {
                    key: 'capillary',
                    label: 'Capillary Filling Time',
                    unit: 'sec',
                  },
                ].map((item) => (
                  <div
                    key={item.key}
                    className="mb-1 flex items-center space-x-2"
                  >
                    <label className="block text-xs w-40">{item.label}</label>
                    <input
                      type="text"
                      name={item.key}
                      value={inputs[item.key]}
                      onChange={handleInputChange}
                      className="border rounded w-10 px-2 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-200"
                    />
                    <span className="text-xs">{item.unit}</span>
                  </div>
                ))}
              </div>

              {/* Abnormalities Checkbox */}
              <div>
                <label className="flex items-center space-x-2 mb-2">
                  <input
                    type="checkbox"
                    className="w-4 h-4"
                    checked={showAbnormalities}
                    onChange={(e) => setShowAbnormalities(e.target.checked)}
                  />
                  <h3 className="text-sm font-medium mb-0">Abnormalities</h3>
                </label>
              </div>
            </div>

            {/* Right Column: Patient Info or Diagnosis Text */}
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
              <div className="p-4">
                <div className="flex justify-between items-center mb-2">
                  <h2 className="text-md font-bold text-black">
                    Diagnosis Text
                  </h2>
                  <div className="flex space-x-2">
                    <button
                      onClick={copyToClipboard}
                      className="text-gray-500 hover:text-gray-700 focus:outline-none flex items-center text-sm"
                      title="Copy to clipboard"
                    >
                      <FaCopy className="h-3 w-3 mr-1" />
                      Copy
                    </button>
                  </div>
                </div>
                <div className="border p-4 rounded bg-gray-50 whitespace-pre-wrap text-sm overflow-y-auto h-[68vh]">
                  {generateDiagnosisText()}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="bg-gray-50 px-6 py-4 border-t border-gray-200">
          <div className="flex justify-between items-center">
            <div className="text-sm text-gray-600">
              Step {currentStep} of {totalSteps}
            </div>
            <div className="flex gap-4">
              <button
                type="button"
                className="inline-flex items-center justify-center rounded-md border border-gray-300 bg-transparent px-4 py-2 text-sm font-medium text-gray-600 hover:bg-gray-100 hover:text-gray-800 transition duration-150"
                onClick={handleSkip}
              >
                Skip
              </button>
              <button
                onClick={() => setStep('treatmentPopup')}
                className="inline-flex justify-center rounded-md border border-transparent bg-gray-500 px-4 py-2 text-sm font-medium text-white hover:bg-gray-700"
                disabled={isLoading}
              >
                Back
              </button>
              <button
                onClick={handleSubmit}
                className="inline-flex justify-center rounded border border-transparent bg-secondary px-4 py-2 text-sm font-medium text-white hover:bg-secondary/80"
                disabled={isLoading}
              >
                {isLoading ? 'Saving...' : 'Save and Next'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GeneralExamination;