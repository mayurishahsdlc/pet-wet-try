import React, { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import { apiPOST } from '../../../utils/apiHelper';

const Surgery = ({ appointmentId, close, setStep }) => {
  const [sections, setSections] = useState({
    preConsultation: false,
    surgery: false,
    protocol: false,
  });

  const [editableTreatmentText, setEditableTreatmentText] = useState('');

  const [subOptions, setSubOptions] = useState({
    informedExams: false,
    informedRisks: false,
    informedPricing: false,
    informedSober: false,
    petAggressive: false,
    softTissue: false,
    orthopaedic: false,
    tumorSurgery: false,
    dentalSurgery: false,
    dentalXRay: false,
    missingTeeth: false,
    teethExtracted: false,
  });

  const [selectedTeeth, setSelectedTeeth] = useState({
    missingTeeth: [],
    teethExtracted: [],
  });

  const [protocolRows, setProtocolRows] = useState([
    {
      time: '',
      ecgPulse: '',
      respiratoryRate: '',
      oxygenSaturation: '',
      capnography: '',
      temperature: '',
      anaesthesia: '',
    },
  ]);

  const upperRightTeeth = [
    '110',
    '109',
    '108',
    '107',
    '106',
    '105',
    '104',
    '103',
    '102',
    '101',
  ];
  const upperLeftTeeth = [
    '201',
    '202',
    '203',
    '204',
    '205',
    '206',
    '207',
    '208',
    '209',
    '210',
  ];
  const lowerRightTeeth = [
    '410',
    '409',
    '408',
    '407',
    '406',
    '405',
    '404',
    '403',
    '402',
    '401',
  ];
  const lowerLeftTeeth = [
    '310',
    '309',
    '308',
    '307',
    '306',
    '305',
    '304',
    '303',
    '302',
    '301',
  ];
  useEffect(() => {
    setEditableTreatmentText(
      formatTreatmentForDisplay(generateTreatmentText()),
    );
  }, [sections, subOptions, selectedTeeth, protocolRows]);
  const handleSectionChange = (section) => {
    setSections((prev) => ({
      ...prev,
      [section]: !prev[section],
    }));
  };

  const handleSubOptionChange = (option) => {
    setSubOptions((prev) => ({
      ...prev,
      [option]: !prev[option],
    }));
  };

  const handleToothSelection = (tooth, type) => {
    const updatedTeeth = [...selectedTeeth[type]];
    if (updatedTeeth.includes(tooth)) {
      const index = updatedTeeth.indexOf(tooth);
      updatedTeeth.splice(index, 1);
    } else {
      updatedTeeth.push(tooth);
    }
    setSelectedTeeth((prev) => ({
      ...prev,
      [type]: updatedTeeth,
    }));
  };

  const handleProtocolRowChange = (index, field, value) => {
    const updatedRows = [...protocolRows];
    updatedRows[index][field] = value;
    setProtocolRows(updatedRows);
  };

  const handleAddRow = () => {
    setProtocolRows([
      ...protocolRows,
      {
        time: '',
        ecgPulse: '',
        respiratoryRate: '',
        oxygenSaturation: '',
        capnography: '',
        temperature: '',
        anaesthesia: '',
      },
    ]);
  };

  const renderToothSelection = (type, title) => {
    return (
      <div className="mt-4 bg-gray-50 p-4 rounded-lg">
        <h3 className="text-lg font-semibold mb-4 text-center">{title}</h3>
        <div className="mb-6">
          <h4 className="text-center font-medium mb-3">Upper Jaw</h4>
          <div className="flex justify-center">
            <div className="mr-4">
              <div className="grid grid-cols-5 gap-1 mb-2">
                {upperRightTeeth.map((tooth) => (
                  <button
                    key={`${type}-${tooth}`}
                    onClick={() => handleToothSelection(tooth, type)}
                    className={`border rounded-md p-1 text-xs flex items-center justify-center h-8 w-8 ${
                      selectedTeeth[type].includes(tooth)
                        ? 'bg-secondary text-white'
                        : 'bg-white hover:bg-gray-100'
                    }`}
                  >
                    {tooth}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="grid grid-cols-5 gap-1 mb-2">
                {upperLeftTeeth.map((tooth) => (
                  <button
                    key={`${type}-${tooth}`}
                    onClick={() => handleToothSelection(tooth, type)}
                    className={`border rounded-md p-1 text-xs flex items-center justify-center h-8 w-8 ${
                      selectedTeeth[type].includes(tooth)
                        ? 'bg-blue-500 text-white'
                        : 'bg-white hover:bg-gray-100'
                    }`}
                  >
                    {tooth}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6">
          <div className="flex justify-center">
            <div className="mr-4">
              <div className="grid grid-cols-5 gap-1 mb-2">
                {lowerRightTeeth.map((tooth) => (
                  <button
                    key={`${type}-${tooth}`}
                    onClick={() => handleToothSelection(tooth, type)}
                    className={`border rounded-md p-1 text-xs flex items-center justify-center h-8 w-8 ${
                      selectedTeeth[type].includes(tooth)
                        ? 'bg-blue-500 text-white'
                        : 'bg-white hover:bg-gray-100'
                    }`}
                  >
                    {tooth}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="grid grid-cols-5 gap-1 mb-2">
                {lowerLeftTeeth.map((tooth) => (
                  <button
                    key={`${type}-${tooth}`}
                    onClick={() => handleToothSelection(tooth, type)}
                    className={`border rounded-md p-1 text-xs flex items-center justify-center h-8 w-8 ${
                      selectedTeeth[type].includes(tooth)
                        ? 'bg-blue-500 text-white'
                        : 'bg-white hover:bg-gray-100'
                    }`}
                  >
                    {tooth}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="flex justify-center mt-2">
            <h4 className="font-medium">Lower Jaw</h4>
          </div>
        </div>
      </div>
    );
  };

  const dentalSurgeryTemplate = `
  • Dental Surgery/ Cleaning:
    Preoperative Preparation:
    • Clinical Examination: 
      - Stable general condition
      - Critical general condition 
      - No abnormalities
      - Difficult to breathe
    • Sedation:
      - Diazepam IV
      - Induction of anesthesia with propofol IV
      - Maintenance by inhalation anesthesia with isoflurane
    • Monitoring:
      - ECG
      - Pulse oximeter
      - Capnography
      - Body temperature recording
    • Personnel:
      - Surgeon/s: (...)
      - Assistants: (...)
      - Anesthesia protocol assistant: (...)
    Surgical Procedure:
    • Tooth restoration 
    • Tooth cleaning
    • Removal of (...) teeth
    • Comment on tooth (...)
    • Comment on gum (...)
    • Gums were sutured with (...)
    
    Postoperative Phase:
    • Monitoring until full awakening
    • Partly in the recovery box
    • Discharge in an ambulatory and stable condition
    
    Post-operative Care:
    • Offer soft food if possible for the first 3 days
    • Please do not remove collar for the next 3/5/7/10 days
    • Come to the practice for a check-up in 3/5/7/10 days
    • A check-up is not necessary
    
    Dental X-ray:
    • Dental X-ray is necessary and was proposed/done
  `;
  const generateTreatmentText = () => {
    const treatment = {};

    if (sections.preConsultation) {
      treatment['Surgery Pre-consultation'] = [];
      if (subOptions.informedExams)
        treatment['Surgery Pre-consultation'].push(
          '• Informed about further examinations',
        );
      if (subOptions.informedRisks)
        treatment['Surgery Pre-consultation'].push(
          '• Informed about risks during and after anaesthesia',
        );
      if (subOptions.informedPricing)
        treatment['Surgery Pre-consultation'].push(
          '• Informed about pricing :(Enter price)',
        );
      if (subOptions.informedSober)
        treatment['Surgery Pre-consultation'].push('• Informed to be sober');
      if (subOptions.petAggressive)
        treatment['Surgery Pre-consultation'].push('• Pet is aggressive');
    }

    if (sections.surgery) {
      treatment['Surgery'] = [];
      if (subOptions.softTissue)
        treatment['Surgery'].push('• Soft tissue surgery');
      if (subOptions.orthopaedic)
        treatment['Surgery'].push('• Orthopaedic surgery');
      if (subOptions.tumorSurgery) treatment['Surgery'].push('• Tumor surgery');
      if (subOptions.dentalSurgery)
        // treatment['Surgery'].push('• Dental surgery/cleaning');
        treatment['Dental Surgery Details'] = [dentalSurgeryTemplate];
      if (subOptions.dentalXRay)
        treatment['Surgery'].push('• Dental X-Ray necessary');
    }

    if (subOptions.missingTeeth && selectedTeeth.missingTeeth.length > 0) {
      treatment['Missing Teeth / Abnormalities'] = [
        `• Teeth: ${selectedTeeth.missingTeeth.join(', ')}`,
      ];
    }

    if (subOptions.teethExtracted && selectedTeeth.teethExtracted.length > 0) {
      treatment['Teeth Extracted Today'] = [
        `• Teeth: ${selectedTeeth.teethExtracted.join(', ')}`,
      ];
    }
    if (subOptions.dentalSurgery) {
      treatment['Dental Surgery Details'] = [dentalSurgeryTemplate];
    }

    if (sections.protocol) {
      treatment['Surgery Protocol'] = [];
      protocolRows.forEach((row) => {
        if (
          row.time ||
          row.ecgPulse ||
          row.respiratoryRate ||
          row.oxygenSaturation ||
          row.capnography ||
          row.temperature ||
          row.anaesthesia
        ) {
          treatment['Surgery Protocol'].push(
            `• Time: ${row.time || ''}\n` +
              `ECG/Pulse: ${row.ecgPulse || ''} bpm\n` +
              `Respiratory Rate: ${row.respiratoryRate || ''} rpm\n` +
              `Oxygen Saturation: ${row.oxygenSaturation || ''}%\n` +
              `Capnography: ${row.capnography || ''}%\n` +
              `Temperature: ${row.temperature || ''}°C\n` +
              `Anaesthesia level: ${row.anaesthesia || ''}%`,
          );
        }
      });
    }

    return treatment;
  };

  const handleSubmit = async () => {
    const treatmentData = generateTreatmentText();

    const payload = {
      surgery: {
        preConsultation: sections.preConsultation
          ? {
              informedExams: subOptions.informedExams,
              informedRisks: subOptions.informedRisks,
              informedPricing: subOptions.informedPricing,
              informedSober: subOptions.informedSober,
              petAggressive: subOptions.petAggressive,
            }
          : null,

        surgeryDetails: sections.surgery
          ? {
              softTissue: subOptions.softTissue,
              orthopaedic: subOptions.orthopaedic,
              tumorSurgery: subOptions.tumorSurgery,
              dentalSurgery: subOptions.dentalSurgery,
              dentalXRay: subOptions.dentalXRay,
              missingTeeth: subOptions.missingTeeth
                ? selectedTeeth.missingTeeth
                : [],
              teethExtracted: subOptions.teethExtracted
                ? selectedTeeth.teethExtracted
                : [],
            }
          : null,

        protocol: sections.protocol
          ? {
              records: protocolRows.filter(
                (row) =>
                  row.time ||
                  row.ecgPulse ||
                  row.respiratoryRate ||
                  row.oxygenSaturation ||
                  row.capnography ||
                  row.temperature ||
                  row.anaesthesia,
              ),
            }
          : null,
      },
    };

    try {
      const response = await apiPOST(
        '/treatment/update-treatment/6815c54757fe097f7bac25b1',
        payload,
      );

      if (response.status === 200) {
        toast.success('Surgery details saved successfully');
        setStep('treatmentPopup');
      } else {
        toast.error('Failed to save surgery details');
      }
    } catch (error) {
      console.error('Error:', error);
      toast.error('Failed to save surgery details');
    }
  };

  const formatTreatmentForDisplay = (treatment) => {
    return Object.entries(treatment)
      .map(([section, items]) => `${section}:\n${items.join('\n')}`)
      .join('\n\n');
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-30 z-50 flex justify-center items-center p-4">
      <div className="bg-white rounded-lg p-8 w-full max-w-5xl max-h-[90vh] overflow-y-auto">
        <header className="text-center mb-6">
          <h1 className="text-2xl font-semibold">
            Treatment Process (Surgery)
          </h1>
        </header>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div>
            <div className="space-y-4 mb-6">
              <label className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  checked={sections.preConsultation}
                  onChange={() => handleSectionChange('preConsultation')}
                  className="h-4 w-4 text-blue-600 rounded"
                />
                <span className="text-sm font-medium">
                  Surgery Pre-consultation
                </span>
              </label>

              <label className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  checked={sections.surgery}
                  onChange={() => handleSectionChange('surgery')}
                  className="h-4 w-4 text-blue-600 rounded"
                />
                <span className="text-sm font-medium">Surgery</span>
              </label>

              <label className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  checked={sections.protocol}
                  onChange={() => handleSectionChange('protocol')}
                  className="h-4 w-4 text-blue-600 rounded"
                />
                <span className="text-sm font-medium">Surgery Protocol</span>
              </label>
            </div>

            {sections.preConsultation && (
              <div className="mt-4 space-y-2 pl-6 mb-6">
                <h3 className="font-medium mb-2">Pre-consultation Options</h3>
                {[
                  {
                    id: 'informedExams',
                    label: 'Informed about further examinations',
                  },
                  {
                    id: 'informedRisks',
                    label: 'Informed about risks during and after anaesthesia',
                  },
                  {
                    id: 'informedPricing',
                    label: 'Informed about pricing ',
                  },
                  {
                    id: 'informedSober',
                    label: 'Informed to be sober',
                  },
                  {
                    id: 'petAggressive',
                    label: 'Pet is aggressive',
                  },
                ].map((option) => (
                  <label
                    key={option.id}
                    className="flex items-center space-x-2"
                  >
                    <input
                      type="checkbox"
                      checked={subOptions[option.id]}
                      onChange={() => handleSubOptionChange(option.id)}
                      className="h-4 w-4 text-blue-600 rounded"
                    />
                    <span className="text-sm">{option.label}</span>
                  </label>
                ))}
              </div>
            )}

            {sections.surgery && (
              <div className="mt-4 space-y-2 pl-6 mb-6">
                <h3 className="font-medium mb-2">Surgery Options</h3>
                {[
                  {
                    id: 'softTissue',
                    label: 'Soft tissue surgery',
                  },
                  {
                    id: 'orthopaedic',
                    label: 'Orthopaedic surgery',
                  },
                  {
                    id: 'tumorSurgery',
                    label: 'Tumor surgery',
                  },
                  {
                    id: 'dentalSurgery',
                    label: 'Dental surgery/cleaning',
                  },
                ].map((option) => (
                  <label
                    key={option.id}
                    className="flex items-center space-x-2"
                  >
                    <input
                      type="checkbox"
                      checked={subOptions[option.id]}
                      onChange={() => handleSubOptionChange(option.id)}
                      className="h-4 w-4 text-blue-600 rounded"
                    />
                    <span className="text-sm">{option.label}</span>
                  </label>
                ))}

                {subOptions.dentalSurgery && (
                  <div className="mt-3 space-y-2 pl-4">
                    <label className="flex items-center space-x-2">
                      <input
                        type="checkbox"
                        checked={subOptions.dentalXRay}
                        onChange={() => handleSubOptionChange('dentalXRay')}
                        className="h-4 w-4 text-blue-600 rounded"
                      />
                      <span className="text-sm">Dental X-Ray necessary</span>
                    </label>

                    <label className="flex items-center space-x-2">
                      <input
                        type="checkbox"
                        checked={subOptions.missingTeeth}
                        onChange={() => handleSubOptionChange('missingTeeth')}
                        className="h-4 w-4 text-blue-600 rounded"
                      />
                      <span className="text-sm">
                        Missing Teeth / Abnormalities
                      </span>
                    </label>

                    <label className="flex items-center space-x-2">
                      <input
                        type="checkbox"
                        checked={subOptions.teethExtracted}
                        onChange={() => handleSubOptionChange('teethExtracted')}
                        className="h-4 w-4 text-blue-600 rounded"
                      />
                      <span className="text-sm">Teeth Extracted Today</span>
                    </label>
                  </div>
                )}
              </div>
            )}

            {subOptions.missingTeeth &&
              renderToothSelection(
                'missingTeeth',
                'Missing Teeth / Abnormalities',
              )}
            {subOptions.teethExtracted &&
              renderToothSelection('teethExtracted', 'Teeth Extracted Today')}

            {sections.protocol && (
              <div className="mt-6">
                <h3 className="text-lg font-semibold mb-3">Surgery Protocol</h3>
                <div className="overflow-x-auto">
                  <table className="min-w-full border-collapse border border-gray-300">
                    <thead>
                      <tr className="bg-gray-100">
                        <th className="px-3 py-2 border border-gray-300 text-sm font-medium">
                          Time
                        </th>
                        <th className="px-3 py-2 border border-gray-300 text-sm font-medium">
                          ECG/Pulse (bpm)
                        </th>
                        <th className="px-3 py-2 border border-gray-300 text-sm font-medium">
                          Respiratory Rate (rpm)
                        </th>
                        <th className="px-3 py-2 border border-gray-300 text-sm font-medium">
                          Oxygen Saturation (%)
                        </th>
                        <th className="px-3 py-2 border border-gray-300 text-sm font-medium">
                          Capnography (%)
                        </th>
                        <th className="px-3 py-2 border border-gray-300 text-sm font-medium">
                          Temperature (°C)
                        </th>
                        <th className="px-3 py-2 border border-gray-300 text-sm font-medium">
                          Anaesthesia (level %)
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {protocolRows.map((row, index) => (
                        <tr key={index}>
                          {Object.keys(row).map((field) => (
                            <td
                              key={field}
                              className="p-1 border border-gray-300"
                            >
                              <input
                                type="text"
                                value={row[field]}
                                onChange={(e) =>
                                  handleProtocolRowChange(
                                    index,
                                    field,
                                    e.target.value,
                                  )
                                }
                                className="border w-full p-1 text-sm focus:ring-2 focus:ring-blue-200 focus:outline-none rounded"
                              />
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <button
                  onClick={handleAddRow}
                  className="mt-2 px-3 py-1 bg-blue-500 text-white text-sm rounded hover:bg-blue-600"
                >
                  Add Row
                </button>
              </div>
            )}
          </div>

          <div className="border-l pl-8">
            <h3 className="text-lg font-semibold text-gray-800">Summary</h3>
            <div className="bg-gray-50 p-4 rounded-lg">
              <textarea
                value={editableTreatmentText}
                onChange={(e) => setEditableTreatmentText(e.target.value)}
                className="w-full h-[70vh] p-3 text-sm border rounded bg-white font-mono"
              />
            </div>
            <div className="mt-4 flex justify-end space-x-3">
              <button
                onClick={() => setStep('regularAppointment')}
                className="inline-flex justify-center rounded-md border border-transparent bg-gray-500 px-4 py-2 text-sm font-medium text-white hover:bg-gray-700"
              >
                Back
              </button>
              <button
                onClick={handleSubmit}
                className="inline-flex justify-center rounded border border-transparent bg-secondary px-4 py-2 text-sm font-medium text-white hover:bg-secondary/80"
              >
                Save and Next
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Surgery;
