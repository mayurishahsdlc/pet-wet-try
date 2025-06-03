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
  petId,
  ownerId,
  age,
  breed,
  sex,
  weight,
  vetId,
  hospitalId,
  currentStep = 2,
  totalSteps = 3,
}) => {
  const [selectedItems, setSelectedItems] = useState({
    'Imaging diagnostics': [],
    Laboratory: [],
    'Special examination': [],
  });

  const [showPatientInfo, setShowPatientInfo] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const togglePatientInfo = () => {
    setShowPatientInfo((prev) => !prev);
  };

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

  if (!open) return null;

  const generateDiagnosisText = () => (
    <div className="space-y-2 text-sm">
      {selectedItems['Imaging diagnostics'].length > 0 && (
        <div>
          <p className="mb-2">
            <span className="font-medium">Imaging diagnostics:</span>{' '}
            {selectedItems['Imaging diagnostics'].join(', ')}
          </p>
        </div>
      )}
      {selectedItems['Laboratory'].length > 0 && (
        <div>
          <p className="mb-2">
            <span className="font-medium">Laboratory:</span>{' '}
            {selectedItems['Laboratory'].join(', ')}
          </p>
        </div>
      )}
      {selectedItems['Special examination'].length > 0 && (
        <div>
          <p className="mb-2">
            <span className="font-medium">Special examination:</span>{' '}
            {selectedItems['Special examination'].join(', ')}
          </p>
        </div>
      )}
      
      {selectedItems['Special examination'].includes('Stationary') && (
        <div className="mt-4">
          <p className="font-medium mb-2">Stationary Records:</p>
          <div className="text-xs space-y-1">
            {tableData.map((row, i) => (
              <p key={i} className="mb-1">
                {`${row.time}, medicine: ${row.medicine}, temperature: ${row.temp}, pulse: ${row.pulse}, respiratory rate: ${row.resp}, feeding: ${row.feed}, urine: ${row.urine}, faeces: ${row.faeces}, doctor/nurse: ${row.doctor}`}
              </p>
            ))}
          </div>
        </div>
      )}
    </div>
  );

  const generateDiagnosisTextString = () => {
    let text = '';

    Object.entries(selectedItems).forEach(([group, items]) => {
      if (items.length > 0) {
        text += `${group}: ${items.join(', ')}.\n`;
      }
    });

    if (selectedItems['Special examination'].includes('Stationary')) {
      text += '\nStationary Records:\n';
      tableData.forEach((row) => {
        text += `${row.time}, medicine: ${row.medicine}, temperature: ${row.temp}, pulse: ${row.pulse}, respiratory rate: ${row.resp}, feeding: ${row.feed}, urine: ${row.urine}, faeces: ${row.faeces}, doctor/nurse: ${row.doctor}.\n`;
      });
    }

    return text.trim();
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
        `/treatment/update-treatment/${appointmentId}`,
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
              Diagnosis Process (Further Examination)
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
            <div className="space-y-6">
              {/* Button Groups */}
              {Object.entries(buttonGroups).map(([title, buttons]) => (
                <div key={title}>
                  <h3 className="font-medium mb-2">{title}</h3>
                  <div className="grid grid-cols-2 gap-2">
                    {buttons.map((btn, idx) => (
                      <button
                        key={idx}
                        onClick={() => handleButtonClick(title, btn)}
                        className={`border rounded-md py-2 px-3 text-xs transition-colors ${
                          selectedItems[title]?.includes(btn)
                            ? 'bg-cyan-500 text-white border-cyan-500'
                            : 'bg-white border-gray-300 hover:bg-gray-50'
                        }`}
                      >
                        {btn}
                      </button>
                    ))}
                  </div>
                </div>
              ))}

              {/* Stationary Table */}
              {selectedItems['Special examination'].includes('Stationary') && (
                <div className="mt-6">
                  <h3 className="font-medium mb-2">Stationary Records</h3>
                  <div className="overflow-x-auto">
                    <table className="w-full border-collapse border border-gray-300 text-center text-xs">
                      <thead className="bg-gray-100">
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
                              className="border border-gray-300 px-2 py-1 font-medium"
                            >
                              {head}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {tableData.map((row, rowIndex) => (
                          <tr key={rowIndex} className="bg-white">
                            <td className="border border-gray-300 py-1 px-2">
                              <input
                                type="text"
                                value={row.time}
                                onChange={(e) => {
                                  const newData = [...tableData];
                                  newData[rowIndex].time = e.target.value;
                                  setTableData(newData);
                                }}
                                className="w-full text-xs p-1 border rounded focus:outline-none focus:ring-2 focus:ring-cyan-200"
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
                              <td key={i} className="border border-gray-300 p-1">
                                <input
                                  type="text"
                                  value={row[field]}
                                  onChange={(e) => {
                                    const newData = [...tableData];
                                    newData[rowIndex][field] = e.target.value;
                                    setTableData(newData);
                                  }}
                                  className="w-full text-xs p-1 border rounded focus:outline-none focus:ring-2 focus:ring-cyan-200"
                                />
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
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
                onClick={() => setStep('generalExamination')}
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

export default DiagnosisFurtherExamination;