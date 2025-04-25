import { useState } from 'react';

const OtherPets = ({ open, onClose }) => {
  const [otherPetsEffected, setOtherPetsEffected] = useState(null);
  const [anamnesisText, setAnamnesisText] = useState(
    'Other pets who are living in the same household "are" / "are not" effected.',
  );
  const [note, setNote] = useState('');

  if (!open) return null;

  const handleRadioChange = (e) => {
    const value = e.target.value;
    setOtherPetsEffected(value);

    // Update the anamnesis text based on selection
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

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-[90%] max-w-4xl shadow-lg relative">
        <button
          className="absolute top-2 right-2 text-gray-500 hover:text-black"
          onClick={onClose}
        >
          ✕
        </button>
        <h2 className="text-xl font-bold text-center mb-4">Treatment</h2>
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
          <div className="border rounded-lg p-4">
            <h3 className="font-semibold text-lg">Anamnesis Text</h3>
            <textarea
              className="w-full h-32 p-2 border rounded mt-2 text-sm"
              value={anamnesisText}
              onChange={(e) => setAnamnesisText(e.target.value)}
            />
          </div>
          <div className="border rounded-lg p-4 md:col-span-2">
            <h3 className="font-semibold text-lg">Note</h3>
            <textarea
              className="w-full h-32 p-2 border rounded mt-2 text-sm"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Enter your notes here..."
            />
          </div>
        </div>
        <div className="flex justify-end mt-6 space-x-4">
          <button
            onClick={onClose}
            className="px-6 py-2 bg-gray-400 text-white rounded-lg"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
};

export default OtherPets;
