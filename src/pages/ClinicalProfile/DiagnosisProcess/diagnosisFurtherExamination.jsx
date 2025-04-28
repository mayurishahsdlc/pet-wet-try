import { useState } from 'react';

const DiagnosisFurtherExamination = ({ open, onClose, setStep }) => {
  const [anamnesisText, setAnamnesisText] = useState('');

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black bg-opacity-40 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-6xl w-full mx-auto p-6 flex flex-col h-[90vh]">
        <div className="flex flex-1 flex-col md:flex-row gap-6 overflow-y-auto">
          <div className="flex flex-col flex-1 min-w-[550px] max-w-[650px]">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-semibold">
                Diagnosis Further Examination
              </h2>
              <button
                onClick={onClose}
                className="text-gray-400 hover:text-gray-600 text-3xl font-bold"
              >
                &times;
              </button>
            </div>

            <div className="mb-3">
              <h3 className="font-semibold text-md mb-2">
                Imaging diagnostics
              </h3>
              <div className="grid grid-cols-5 gap-2">
                {Array(10)
                  .fill('')
                  .map((_, index) => (
                    <div
                      key={index}
                      className="border-2 border-gray-300 rounded-md h-12"
                    ></div>
                  ))}
              </div>
            </div>

            <div className="mb-3">
              <h3 className="font-semibold text-md mb-2">Laboratory</h3>
              <div className="grid grid-cols-5 gap-2">
                {Array(5)
                  .fill('')
                  .map((_, index) => (
                    <div
                      key={index}
                      className="border-2 border-gray-300 rounded-md h-12"
                    ></div>
                  ))}
              </div>
            </div>

            <div className="mb-3">
              <h3 className="font-semibold text-md mb-2">
                Special examination
              </h3>
              <div className="grid grid-cols-5 gap-2">
                {Array(5)
                  .fill('')
                  .map((_, index) => (
                    <div
                      key={index}
                      className="border-2 border-gray-300 rounded-md h-12"
                    ></div>
                  ))}
              </div>
            </div>

            <div className="overflow-x-auto mb-3">
              <table className="w-full border-collapse border border-cyan-400 text-center text-xs">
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
                      <th
                        key={index}
                        className="border border-cyan-400 px-2 py-1"
                      >
                        {head}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {[1, 2].map((row) => (
                    <tr key={row}>
                      <td className="border border-cyan-400 py-1">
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
          </div>

          <div className="flex flex-col w-full md:w-[280px]">
            <h2 className="text-xl font-semibold mb-4">Anamnesis Text</h2>
            <label className="text-xs font-medium mb-1">
              Text field symptoms
            </label>
            <textarea
              value={anamnesisText}
              onChange={(e) => setAnamnesisText(e.target.value)}
              placeholder="Enter symptoms..."
              className="border rounded-md px-3 py-2 mt-1 h-32 resize-none focus:outline-none focus:ring-2 focus:ring-cyan-200 text-sm"
            />
          </div>
        </div>

        <div className="flex justify-end gap-4 mt-6">
          <button
            className="inline-flex justify-center rounded-md border border-transparent bg-gray-500 px-6 py-2 text-sm font-medium text-white hover:bg-gray-700"
            onClick={() => setStep('generalExamination')}
          >
            Back
          </button>
          <button
            className="inline-flex justify-center rounded-md border border-transparent bg-secondary px-6 py-2 text-sm font-medium text-white hover:bg-secondary/80"
            onClick={() => setStep('furtherExam')}
          >
            Save and Next
          </button>
        </div>
      </div>
    </div>
  );
};

export default DiagnosisFurtherExamination;
