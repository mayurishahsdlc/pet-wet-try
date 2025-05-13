import { useState } from 'react';
import { toast } from 'react-toastify';
import { apiPOST } from '../../../utils/apiHelper';
import { FaCopy } from 'react-icons/fa';
import { FaUserAlt, FaTimes } from 'react-icons/fa';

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

  const [showPatientInfo, setShowPatientInfo] = useState(false);
  const togglePatientInfo = () => setShowPatientInfo((prev) => !prev);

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

  const copyToClipboard = () => {
    const text = generateDiagnosisTextString();
    navigator.clipboard
      .writeText(text)
      .then(() => toast.success('Diagnosis text copied to clipboard!'))
      .catch(() => toast.error('Failed to copy text.'));
  };

  const handleSubmit = async () => {
    setIsLoading(true);
    const payload = {
      furtherExamination: {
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
        note: generateDiagnosisTextString(),
      },
    };

    try {
      const response = await apiPOST(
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

  const handleSkip = () => { 
    setStep('furtherExam');
   }

  return (
    <div className="fixed inset-0 z-50 bg-black bg-opacity-40 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-7xl h-[90vh] flex flex-col">
        <div className="flex items-center justify-between px-6 py-4 border-b bg-gray-100 rounded-t">
          {/* <button
            onClick={togglePatientInfo}
            className="inline-flex items-center px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors"
          >
            <FaUserAlt className="mr-2" />
            {showPatientInfo ? 'Hide Patient Info' : 'View Patient Info'}
          </button> */}
          <h3 className="text-xl font-bold leading-6 text-gray-900">
            Diagnosis Process (Further Examination)
          </h3>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 focus:outline-none"
          >
            <FaTimes className="h-5 w-5" />
          </button>
        </div>
        <div className="flex flex-1 gap-6 overflow-y-auto p-4">
          {/* LEFT PANEL */}
          <div className="flex flex-col w-2/3 space-y-4">
            {Object.entries(buttonGroups).map(([title, buttons]) => (
              <div key={title}>
                <h4 className="text-sm font-semibold mb-1">{title}</h4>
                <div className="grid grid-cols-5 gap-1">
                  {buttons.map((btn, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleButtonClick(title, btn)}
                      className={`border rounded-md h-12 text-xs px-1 ${selectedItems[title]?.includes(btn)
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
            <div className="mb-3 overflow-auto max-w-full">
              {selectedItems['Special examination'].includes('Stationary') && (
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
                          <input
                            type="datetime-local"
                            value={row.time}
                            onChange={(e) => {
                              const newData = [...tableData];
                              newData[rowIndex].time = e.target.value;
                              setTableData(newData);
                            }}
                            className="w-full text-xs p-1 border border-gray-200 rounded focus:outline-none focus:ring-2 focus:ring-cyan-200"
                          />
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
              )}
            </div>
          </div>

          {/* RIGHT PANEL */}
          <div className="flex flex-col w-1/3 border rounded-xl border-gray-300 p-4 relative">
            <div className="absolute top-2 right-2 flex gap-2">
              <button className="text-gray-500" onClick={copyToClipboard}>
                <FaCopy />
              </button>
            </div>
            <h3 className="text-lg font-semibold mb-2">Diagnosis Text</h3>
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
        <div className="flex justify-end gap-4 mt-6 p-4">
          <button
            type="button"
            className="inline-flex items-center justify-center rounded-md border border-gray-300 bg-transparent px-4 py-2 text-sm font-medium text-gray-600 hover:bg-gray-100 hover:text-gray-800 transition duration-150"
            onClick={handleSkip}
          >
            Skip
          </button>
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
