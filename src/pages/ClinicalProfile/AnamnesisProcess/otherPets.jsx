import { useState } from 'react';
import { FaCopy } from 'react-icons/fa';
import { apiPOST } from '../../../utils/apiHelper';
import { toast } from 'react-toastify';

const OtherPets = ({ open, onClose, setStep, appointmentId }) => {
  const [otherPetsEffected, setOtherPetsEffected] = useState(null);
  const [anamnesisText, setAnamnesisText] = useState(
    'Other pets who are living in the same household "are" / "are not" effected.',
  );
  const [note, setNote] = useState('');

  if (!open) return null;

  const handleRadioChange = (e) => {
    const value = e.target.value;
    setOtherPetsEffected(value);

    if (value === 'yes') {
      setAnamnesisText(
        'Other pets who are living in the same household "are" effected.',
      );
    } else if (value === 'no') {
      setAnamnesisText(
        'Other pets who are living in the same household "are not" effected.',
      );
    }
  };

  const handleSubmit = async () => {
    const otherPetsData = {
      otherPetsEffected: otherPetsEffected,
      note: note,
    };

    const payload = {
      appointmentId,
      otherPets: otherPetsData,
    };

    try {
      const response = await apiPOST(
        `/treatment/update-treatment/${appointmentId}`,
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
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-[90%] max-w-4xl shadow-lg relative">
        <button
          className="absolute top-2 right-2 text-gray-500 hover:text-black"
          onClick={onClose}
        >
          ✕
        </button>
        <h2 className="text-xl font-bold text-center mb-4">
          Anamnesis Process (Other Pets)
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="border rounded-lg p-4">
            <h3 className="font-semibold text-lg">Anamnesis Other Pets</h3>
            <p className="text-sm mt-2">
              Are other pets who are living in the same household also effected?
            </p>
            <div className="flex gap-2 mt-2">
              <label className="inline-flex items-center">
                <input
                  type="radio"
                  name="otherPets"
                  value="yes"
                  checked={otherPetsEffected === 'yes'}
                  onChange={handleRadioChange}
                />
                <span className="ml-1">Yes</span>
              </label>
              <label className="inline-flex items-center">
                <input
                  type="radio"
                  name="otherPets"
                  value="no"
                  checked={otherPetsEffected === 'no'}
                  onChange={handleRadioChange}
                />
                <span className="ml-1">No</span>
              </label>
            </div>
          </div>
          <div className="border rounded-lg p-4 relative">
            <h3 className="font-semibold text-lg">Summary</h3>

            <div className="relative">
              <textarea
                className="w-full h-32 p-2 pr-10 border rounded mt-2 text-sm"
                value={anamnesisText}
                onChange={(e) => setAnamnesisText(e.target.value)}
              />

              <button
                onClick={() => navigator.clipboard.writeText(anamnesisText)}
                className="absolute top-3 right-3 text-gray-500 hover:text-blue-600"
                title="Copy text"
              >
                <FaCopy />
              </button>
            </div>
          </div>

          <div className="border rounded-lg p-4 md:col-span-2">
            <h3 className="font-semibold text-lg">Note</h3>
            <textarea
              className="w-full h-32 p-2 border rounded mt-2 text-sm"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Enter note"
            />
          </div>
        </div>
        <div className="flex justify-end mt-6 space-x-4">
          <button
            onClick={() => setStep(5)}
            className="px-6 py-2 bg-gray-400 text-white rounded-lg"
          >
            Back
          </button>
          <button
            onClick={handleSubmit}
            className="w-30 py-2 text-sm bg-secondary text-white rounded hover:bg-secondary/80"
          >
            Save and Next
          </button>
        </div>
      </div>
    </div>
  );
};

export default OtherPets;
