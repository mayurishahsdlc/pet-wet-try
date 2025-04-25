import React, { useState, Fragment } from 'react';
import { Dialog, Transition } from '@headlessui/react';
import symptomsData from './symptoms.json';

const Symptoms = ({ open, onClose }) => {
  const bodyAreas = [...new Set(symptomsData.map((item) => item.body_area))]
    .filter((area) => area && area !== 'Reminder, any')
    .map((area, index) => ({
      id: index + 1,
      title: area,
      symptoms: [
        ...new Set(
          symptomsData
            .filter((item) => item.body_area === area)
            .map((item) => item.symptom)
            .filter((symptom) => symptom && symptom !== 'any'),
        ),
      ],
    }));

  const [selectedAreas, setSelectedAreas] = useState([]);
  const [selectedSymptoms, setSelectedSymptoms] = useState({});
  const [expandedArea, setExpandedArea] = useState(null);
  const [frequency, setFrequency] = useState({
    value: '',
    unit: 'day', // default to 'day'
  });
  const [firstNoticed, setFirstNoticed] = useState({
    years: '',
    months: '',
    days: '',
  });
  const [editableText, setEditableText] = useState('');

  const toggleAreaSelection = (area) => {
    setExpandedArea(expandedArea === area.id ? null : area.id);
    if (!selectedAreas.some((a) => a.id === area.id)) {
      setSelectedAreas((prev) => [...prev, area]);
    }
  };

  const toggleSymptomSelection = (areaTitle, symptom) => {
    setSelectedSymptoms((prev) => {
      const areaSymptoms = prev[areaTitle] || [];
      return {
        ...prev,
        [areaTitle]: areaSymptoms.includes(symptom)
          ? areaSymptoms.filter((s) => s !== symptom)
          : [...areaSymptoms, symptom],
      };
    });
  };

  const handleFrequencyChange = (e) => {
    setFrequency({
      ...frequency,
      value: e.target.value,
    });
  };

  const handleUnitChange = (unit) => {
    setFrequency({
      ...frequency,
      unit,
    });
  };

  const handleFirstNoticedChange = (e) => {
    const { name, value } = e.target;
    setFirstNoticed({
      ...firstNoticed,
      [name]: value,
    });
  };

  const handleSymptomChange = (areaTitle, symptomIndex, newValue) => {
    setSelectedSymptoms((prev) => {
      const updatedSymptoms = [...(prev[areaTitle] || [])];
      updatedSymptoms[symptomIndex] = newValue;
      return {
        ...prev,
        [areaTitle]: updatedSymptoms,
      };
    });
  };

  const updateEditableText = () => {
    let symptomsText = '';
    selectedAreas.forEach((area) => {
      if (selectedSymptoms[area.title]?.length > 0) {
        symptomsText += `${area.title}: \n`;
        selectedSymptoms[area.title].forEach((symptom) => {
          symptomsText += `- ${symptom}\n`;
        });
        symptomsText += '\n';
      }
    });

    if (frequency.value) {
      symptomsText += `Frequency: ${frequency.value} time${
        frequency.value !== '1' ? 's' : ''
      } per ${frequency.unit}\n`;
    }

    if (firstNoticed.years || firstNoticed.months || firstNoticed.days) {
      symptomsText += `First Noticed: `;
      if (firstNoticed.years)
        symptomsText += `${firstNoticed.years} year${
          firstNoticed.years !== '1' ? 's' : ''
        } `;
      if (firstNoticed.months)
        symptomsText += `${firstNoticed.months} month${
          firstNoticed.months !== '1' ? 's' : ''
        } `;
      if (firstNoticed.days)
        symptomsText += `${firstNoticed.days} day${
          firstNoticed.days !== '1' ? 's' : ''
        }`;
    }

    setEditableText(symptomsText);
  };

  React.useEffect(() => {
    updateEditableText();
  }, [selectedSymptoms, frequency, firstNoticed]);

  return (
    <Transition appear show={open} as={Fragment}>
      <Dialog as="div" className="relative z-50" onClose={onClose}>
        <Transition.Child
          as={Fragment}
          enter="ease-out duration-300"
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leave="ease-in duration-200"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <div className="fixed inset-0 bg-black bg-opacity-25" />
        </Transition.Child>

        <div className="fixed inset-0 overflow-y-auto">
          <div className="flex min-h-full items-center justify-center p-4 text-center">
            <Transition.Child
              as={Fragment}
              enter="ease-out duration-300"
              enterFrom="opacity-0 scale-95"
              enterTo="opacity-100 scale-100"
              leave="ease-in duration-200"
              leaveFrom="opacity-100 scale-100"
              leaveTo="opacity-0 scale-95"
            >
              <div className="relative w-full max-w-6xl p-6 bg-white rounded-lg">
                <div className="grid grid-cols-2 gap-8">
                  <div className="p-6">
                    <h2 className="font-bold text-2xl mb-4">
                      Anamnesis Symptoms
                    </h2>

                    <div className="mb-6">
                      <h3 className="font-semibold text-lg mb-2">Body Areas</h3>
                      <div className="grid grid-cols-3 gap-2">
                        {bodyAreas.map((area) => (
                          <div key={area.id} className="relative">
                            <button
                              className={`p-2 border rounded-md text-sm w-full ${
                                selectedSymptoms[area.title]?.length > 0
                                  ? 'bg-[#0BD7EC] text-white'
                                  : 'bg-white text-black border-[#0BD7EC]'
                              }`}
                              onClick={() => toggleAreaSelection(area)}
                            >
                              {area.title}
                              {selectedSymptoms[area.title]?.length > 0 && (
                                <span className="ml-1">
                                  ({selectedSymptoms[area.title].length})
                                </span>
                              )}
                            </button>

                            {expandedArea === area.id && (
                              <div className="absolute z-10 mt-1 w-full bg-white border border-gray-200 rounded-md shadow-lg">
                                <div className="p-2 max-h-60 overflow-auto">
                                  {area.symptoms.map((symptom) => (
                                    <div
                                      key={symptom}
                                      className={`flex items-center p-2 hover:bg-gray-100 cursor-pointer ${
                                        selectedSymptoms[area.title]?.includes(
                                          symptom,
                                        )
                                          ? 'bg-blue-50'
                                          : ''
                                      }`}
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        toggleSymptomSelection(
                                          area.title,
                                          symptom,
                                        );
                                      }}
                                    >
                                      <input
                                        type="checkbox"
                                        checked={
                                          selectedSymptoms[
                                            area.title
                                          ]?.includes(symptom) || false
                                        }
                                        readOnly
                                        className="mr-2"
                                      />
                                      <span>{symptom}</span>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Frequency and Additional Info */}
                    <div className="mt-6">
                      <h3 className="font-semibold text-lg mb-2">Frequency</h3>
                      <div className="flex items-center space-x-4">
                        <input
                          type="number"
                          min="0"
                          value={frequency.value}
                          onChange={handleFrequencyChange}
                          placeholder="Enter number"
                          className="p-2 border rounded-md w-20"
                        />
                        <div className="flex space-x-2">
                          <button
                            className={`p-2 border rounded-md ${
                              frequency.unit === 'day'
                                ? 'bg-[#0BD7EC] text-white'
                                : ''
                            }`}
                            onClick={() => handleUnitChange('day')}
                          >
                            Per day
                          </button>
                          <button
                            className={`p-2 border rounded-md ${
                              frequency.unit === 'week'
                                ? 'bg-[#0BD7EC] text-white'
                                : ''
                            }`}
                            onClick={() => handleUnitChange('week')}
                          >
                            Per week
                          </button>
                          <button
                            className={`p-2 border rounded-md ${
                              frequency.unit === 'month'
                                ? 'bg-[#0BD7EC] text-white'
                                : ''
                            }`}
                            onClick={() => handleUnitChange('month')}
                          >
                            Per month
                          </button>
                        </div>
                      </div>
                    </div>
                    <div className="mt-4">
                      <h3 className="font-semibold text-lg mb-2">
                        First Time Noticed
                      </h3>
                      <div className="flex space-x-2">
                        <input
                          type="number"
                          name="years"
                          min="0"
                          value={firstNoticed.years}
                          onChange={handleFirstNoticedChange}
                          placeholder="Years"
                          className="p-2 border rounded-md w-20"
                        />
                        <input
                          type="number"
                          name="months"
                          min="0"
                          max="11"
                          value={firstNoticed.months}
                          onChange={handleFirstNoticedChange}
                          placeholder="Months"
                          className="p-2 border rounded-md w-20"
                        />
                        <input
                          type="number"
                          name="days"
                          min="0"
                          max="30"
                          value={firstNoticed.days}
                          onChange={handleFirstNoticedChange}
                          placeholder="Days"
                          className="p-2 border rounded-md w-20"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="p-6">
                    <h2 className="font-bold text-2xl mb-4">
                      Editable Symptoms
                    </h2>

                    <textarea
                      className="border p-2 rounded-md w-full h-64"
                      value={editableText}
                      onChange={(e) => setEditableText(e.target.value)}
                      placeholder="Edit the symptoms and details here..."
                    />
                  </div>
                </div>

                <div className="flex justify-end mt-6 space-x-4">
                  <button
                    onClick={onClose}
                    className="px-6 py-2 bg-gray-400 text-white rounded-lg"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={() => {
                      console.log({
                        selectedSymptoms,
                        frequency,
                        firstNoticed,
                      });
                      onClose();
                    }}
                    className="px-6 py-2 bg-gray-500 text-white rounded-lg"
                  >
                    Next
                  </button>
                </div>
              </div>
            </Transition.Child>
          </div>
        </div>
      </Dialog>
    </Transition>
  );
};

export default Symptoms;
