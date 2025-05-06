import { useState } from 'react';
import { toast } from 'react-toastify';
import { apiPOST } from '../../../utils/apiHelper';

const DiagnosisFurtherExamination = ({
  open,
  onClose,
  setStep,
  appointmentId,
  checked,
  inputs,
  showAbnormalities,
  abnormalities,
}) => {
  const [selectedItems, setSelectedItems] = useState({
    'Imaging diagnostics': [],
    Laboratory: [],
    'Special examination': [],
  });

  const [tableData, setTableData] = useState([
    {
      time: '18:00 / 02.2025',
      medicine: '',
      temp: '',
      pulse: '',
      resp: '',
      feed: '',
      urine: '',
      faeces: '',
      doctor: '',
    },
    {
      time: '20:00 / 03.2025',
      medicine: '',
      temp: '',
      pulse: '',
      resp: '',
      feed: '',
      urine: '',
      faeces: '',
      doctor: '',
    },
  ]);

  const buttonGroups = {
    'Imaging diagnostics': [
      'X-Ray/Thorax',
      'X-Ray/other',
      'Endoscopia',
      'Cardial Sonography',
      'CT',
      'MRT',
      'Abdominal Sonography',
    ],
    Laboratory: ['Blood exam', 'Stool exam', 'Urin exam'],
    'Special examination': [
      'Neurology',
      'Ophtalmology',
      'Cardiology',
      'Dermatology',
      'Onkology',
      'Orthopedia',
      'Dental',
      'Stationary',
    ],
  };
  const [isLoading, setIsLoading] = useState(false);

  const handleButtonClick = (group, item) => {
    setSelectedItems((prev) => {
      const groupItems = prev[group];
      const isSelected = groupItems.includes(item);
      return {
        ...prev,
        [group]: isSelected
          ? groupItems.filter((i) => i !== item)
          : [...groupItems, item],
      };
    });
  };

  const generateDiagnosisTextString = () => {
    let text = '';

    Object.entries(selectedItems).forEach(([group, items]) => {
      if (items.length > 0) {
        text += `${group}: ${items.join(', ')}.\n`;
      }
    });

    tableData.forEach((row) => {
      text += `${row.time}, medicine: ${row.medicine}, temperature: ${row.temp}, pulse: ${row.pulse}, respiratory rate: ${row.resp}, feeding: ${row.feed}, urine: ${row.urine}, faeces: ${row.faeces}, doctor/nurse: ${row.doctor}.\n`;
    });

    return text.trim();
  };

  const handleSubmit = async () => {
    setIsLoading(true);
    const payload = {
      // appointmentId: appointmentId,
      diagnosisFurtherExamination: {
        imagingDiagnostics: selectedItems['Imaging diagnostics'] || [],
        laboratory: selectedItems['Laboratory'] || [],
        specialExamination: selectedItems['Special examination'] || [],
        diagnosisText: tableData.map((entry) => ({
          time: entry.time,
          details: {
            medicine: entry.medicine || '',
            temperature: entry.temp || '',
            pulse: entry.pulse || '',
            respiratoryRate: entry.resp || '',
            feeding: entry.feed || '',
            urine: entry.urine || '',
            faeces: entry.faeces || '',
            doctorNurse: entry.doctor || '',
          },
        })),
      },
    };

    try {
      const response = await apiPOST(
        // `/treatment/update-treatment/${appointmentId}`,
        '/treatment/update-treatment/6815c54757fe097f7bac25b1',
        payload,
      );
      if (response.status === 200) {
        toast.success('Treatment updated successfully');
        setStep('furtherExam');
      } else {
        toast.error('Failed to update treatment');
      }
    } catch (error) {
      console.error('Error:', error);
      toast.error('Error occurred while updating treatment');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black bg-opacity-40 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-7xl h-[90vh] flex flex-col p-4">
        <h2 className="text-center text-xl font-bold mb-4">
          Diagnosis Process (Further Examination)
        </h2>
        <div className="flex flex-1 gap-6 overflow-y-auto">
          {/* LEFT PANEL */}
          <div className="flex flex-col w-2/3 space-y-4">
            <h3 className="text-xl font-semibold">
              Diagnosis Further Examination
            </h3>

            {Object.entries(buttonGroups).map(([title, buttons]) => (
              <div key={title}>
                <h4 className="text-sm font-semibold mb-1">{title}</h4>
                <div className="grid grid-cols-5 gap-1">
                  {buttons.map((btn, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleButtonClick(title, btn)}
                      className={`border rounded-md h-12 text-xs px-1 ${
                        selectedItems[title]?.includes(btn)
                          ? 'bg-cyan-900 text-white'
                          : 'bg-gray-200'
                      }`}
                    >
                      {btn}
                    </button>
                  ))}
                </div>
              </div>
            ))}

            {/* TABLE */}
            <div className="overflow-x-auto">
              <table className="w-full text-xs border border-cyan-500 text-center">
                <thead>
                  <tr className="bg-white">
                    {[
                      'Time/date',
                      'Medicine',
                      'Temperature',
                      'Pulse',
                      'Respiratory rate',
                      'Feeding',
                      'Urin',
                      'Feaces',
                      'Doctor/nurse',
                      '',
                    ].map((head, i) => (
                      <th key={i} className="border border-cyan-500 px-2 py-1">
                        {head}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {[['14:00/12.02.2025'], ['10:00/13.02.2025']].map(
                    (row, idx) => (
                      <tr key={idx}>
                        <td className="border border-cyan-500">{row[0]}</td>
                        {[...Array(8)].map((_, i) => (
                          <td key={i} className="border border-cyan-500"></td>
                        ))}
                        <td className="border border-cyan-500">
                          <button className="text-cyan-700 font-semibold text-xs hover:underline">
                            confirm
                          </button>
                        </td>
                      </tr>
                    ),
                  )}
                </tbody>
              </table>
            </div>
            <div className="mb-3">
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
                  {tableData.map((row, rowIndex) => (
                    <tr key={rowIndex}>
                      <td className="border border-cyan-400 py-1">
                        {row.time}
                      </td>
                      {[
                        'medicine',
                        'temp',
                        'pulse',
                        'resp',
                        'feed',
                        'urine',
                        'faeces',
                        'doctor',
                      ].map((field, i) => (
                        <td key={i} className="border border-cyan-400 p-1">
                          <input
                            type="text"
                            value={row[field]}
                            onChange={(e) => {
                              const newData = [...tableData];
                              newData[rowIndex][field] = e.target.value;
                              setTableData(newData);
                            }}
                            className="w-full text-xs p-1 border border-gray-200 rounded focus:outline-none focus:ring-2 focus:ring-cyan-200"
                          />
                        </td>
                      ))}
                      <td className="border border-cyan-400">
                        <button
                          className="text-cyan-600 font-medium hover:underline"
                          onClick={() => console.log('Confirmed row', row)}
                        >
                          Confirm
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* RIGHT PANEL */}
          <div className="flex flex-col w-1/3 border rounded-xl border-gray-300 p-4 relative">
            <div className="absolute top-2 right-2 flex gap-2">
              <button className="text-xs bg-gray-200 px-2 py-1 rounded">
                edit
              </button>
            </div>
            <h3 className="text-xl font-semibold mb-2">Diagnosis Text</h3>
            <div className="text-sm space-y-2">
              {selectedItems['Imaging diagnostics'].length > 0 && (
                <p>
                  <span className="font-semibold">Imaging diagnostics:</span>{' '}
                  {selectedItems['Imaging diagnostics'].join(', ')}
                </p>
              )}
              {selectedItems['Laboratory'].length > 0 && (
                <p>
                  <span className="font-semibold">Laboratory:</span>{' '}
                  {selectedItems['Laboratory'].join(', ')}
                </p>
              )}
              {selectedItems['Special examination'].length > 0 && (
                <p>
                  <span className="font-semibold">Special examination:</span>{' '}
                  {selectedItems['Special examination'].join(', ')}
                </p>
              )}
            </div>
            <div className="mt-2 text-xs whitespace-pre-wrap">
              {tableData.map((row, i) => (
                <p key={i} className="mb-1">
                  {`${row.time}, medicine: ${row.medicine}, temperature: ${row.temp}, pulse: ${row.pulse}, respiratory rate: ${row.resp}, feeding: ${row.feed}, urine: ${row.urine}, faeces: ${row.faeces}, doctor/nurse: ${row.doctor}`}
                </p>
              ))}
            </div>
          </div>
        </div>

        {/* FOOTER BUTTONS */}
        <div className="flex justify-end gap-4 mt-6">
          <button
            className="inline-flex justify-center rounded-md border border-transparent bg-gray-500 px-6 py-2 text-sm font-medium text-white hover:bg-gray-700"
            onClick={() => setStep('generalExamination')}
          >
            Back
          </button>
          <button
            onClick={handleSubmit}
            className="inline-flex items-center justify-center rounded-md border border-transparent bg-secondary px-4 py-2 text-sm font-medium text-white hover:bg-secondary/80 transition-colors disabled:opacity-50"
          >
            {isLoading ? 'Saving...' : 'Save and Next'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default DiagnosisFurtherExamination;
