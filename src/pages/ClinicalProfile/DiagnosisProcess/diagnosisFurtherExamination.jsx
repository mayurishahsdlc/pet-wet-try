import { useState } from 'react';

const DiagnosisFurtherExamination = ({ open, onClose, setStep }) => {
  const [anamnesisText, setAnamnesisText] = useState('');

  if (!open) return null; // Don't render if not open

  return (
    <div className="flex p-8 gap-4 bg-gray-100 min-h-screen">
      {/* Left side */}
      <div className="flex-1 bg-white rounded-2xl shadow-md p-8 flex flex-col">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-2xl font-semibold text-center w-full">
            Diagnosis Further Examination
          </h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 text-2xl font-bold"
          >
            &times;
          </button>
        </div>

        {/* Imaging diagnostics */}
        <div className="mb-8">
          <h3 className="font-semibold text-lg mb-4">Imaging diagnostics</h3>
          <div className="grid grid-cols-5 gap-4">
            {Array(10)
              .fill('')
              .map((_, index) => (
                <div
                  key={index}
                  className="border-2 border-gray-300 rounded-lg h-20"
                ></div>
              ))}
          </div>
        </div>

        {/* Laboratory */}
        <div className="mb-8">
          <h3 className="font-semibold text-lg mb-4">Laboratory</h3>
          <div className="grid grid-cols-5 gap-4">
            {Array(5)
              .fill('')
              .map((_, index) => (
                <div
                  key={index}
                  className="border-2 border-gray-300 rounded-lg h-20"
                ></div>
              ))}
          </div>
        </div>

        {/* Special examination */}
        <div className="mb-8">
          <h3 className="font-semibold text-lg mb-4">Special examination</h3>
          <div className="grid grid-cols-5 gap-4">
            {Array(5)
              .fill('')
              .map((_, index) => (
                <div
                  key={index}
                  className="border-2 border-gray-300 rounded-lg h-20"
                ></div>
              ))}
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full border-collapse border border-cyan-400 text-center text-sm">
            <thead className="bg-white">
              <tr>
                {[
                  'Time / date',
                  'Medicine',
                  'Temperature',
                  'Pulse',
                  'Respiratory rate',
                  'Feeding',
                  'Urine',
                  'Faeces',
                  'Doctor/Nurse',
                ].map((head, index) => (
                  <th key={index} className="border border-cyan-400 px-2 py-2">
                    {head}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[1, 2].map((row) => (
                <tr key={row}>
                  <td className="border border-cyan-400 py-2">
                    18:00 / 02.2025
                  </td>
                  {[...Array(7)].map((_, i) => (
                    <td key={i} className="border border-cyan-400"></td>
                  ))}
                  <td className="border border-cyan-400">
                    <button className="text-cyan-600 font-medium hover:underline">
                      Confirm
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Buttons */}
        <div className="flex justify-center gap-6 mt-8">
          <button
            className="px-6 py-2 bg-white border border-gray-400 rounded-lg text-gray-700 font-medium hover:bg-gray-100"
            onClick={() => setStep('generalExamination')}
          >
            Back
          </button>
          <button
            className="px-6 py-2 bg-cyan-400 rounded-lg text-white font-semibold hover:bg-cyan-500"
            onClick={() => setStep('furtherExam')}
          >
            Save and Next
          </button>
        </div>
      </div>

      {/* Right side */}
      <div className="w-1/3 bg-white rounded-2xl shadow-md p-8 flex flex-col">
        <h2 className="text-2xl font-semibold mb-8">Anamnesis Text</h2>
        <label className="text-sm font-medium mb-2">Text field symptoms</label>
        <textarea
          value={anamnesisText}
          onChange={(e) => setAnamnesisText(e.target.value)}
          placeholder="Enter symptoms..."
          className="border rounded-md px-4 py-2 mt-2 h-40 resize-none focus:outline-none focus:ring-2 focus:ring-cyan-200"
        />
      </div>
    </div>
  );
};

export default DiagnosisFurtherExamination;
