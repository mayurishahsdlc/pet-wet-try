import React, { useState, Fragment } from 'react';
import { Dialog, Transition } from '@headlessui/react';
import { FaTimes, FaCopy } from 'react-icons/fa';
import symptomsData from './symptoms.json';
import { apiPOST } from '../../../utils/apiHelper';
import { toast } from 'react-toastify';

const Symptoms = ({ open, onClose, setStep, appointmentId }) => {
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
        } ago`;
      if (firstNoticed.months)
        symptomsText += `${firstNoticed.months} month${
          firstNoticed.months !== '1' ? 's' : ''
        } ago`;
      if (firstNoticed.days)
        symptomsText += `${firstNoticed.days} day${
          firstNoticed.days !== '1' ? 's' : ''
        } ago`;
    }

    setEditableText(symptomsText);
  };

  const handleCopyText = () => {
    navigator.clipboard.writeText(editableText);
    // alert('Copied to clipboard!');
  };

  const handleSubmit = async () => {
    const payload = {
      Symptoms: {
        areas: Object.keys(selectedSymptoms).map((area) => ({
          areaName: area,
          symptoms: selectedSymptoms[area],
        })),
        frequency: {
          value: frequency.value,
          unit: frequency.unit,
        },
        firstNoticed: {
          years: firstNoticed.years,
          months: firstNoticed.months,
          days: firstNoticed.days,
        },
        // summary: editableText,
      },
    };

    try {
      const response = await apiPOST(
        '/treatment/update-treatment/67ea7c332f8dcda6b419b0d0',
        payload,
      );

      if (response.status === 200) {
        toast.success('Symptoms information saved successfully');
        setStep(5);
      } else {
        toast.error('Failed to save symptoms information');
      }
    } catch (error) {
      console.error('Error:', error);
      toast.error('Failed to save symptoms information');
    }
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
                <button
                  onClick={onClose}
                  className="absolute right-4 top-4 text-gray-500 hover:text-gray-700 focus:outline-none"
                >
                  <FaTimes className="h-5 w-5" />
                </button>

                <div className="grid grid-cols-3 gap-2">
                  <div className="col-span-2 p-6">
                    <h2 className="font-bold text-2xl mb-10 ml-50 text-center">
                      Anamnesis Process (Symptoms)
                    </h2>

                    <div className="mb-6">
                      <h3 className="font-semibold text-lg mb-2 text-left">
                        Body Areas
                      </h3>
                      <div className="grid grid-cols-4 gap-4">
                        {bodyAreas.map((area) => (
                          <div key={area.id} className="relative">
                            <button
                              className={`p-2 border-2 rounded-md text-sm w-40 h-20 ${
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
                              <div className="absolute z-10 mt-1 w-40 bg-white border border-gray-200 rounded-md shadow-lg left-0">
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
                                      <span className="text-sm text-start ">
                                        {symptom}
                                      </span>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="mt-6">
                      <h3 className="font-semibold text-lg mb-2 text-left">
                        Frequency
                      </h3>
                      <div className="flex items-center space-x-4">
                        <input
                          type="number"
                          min="0"
                          value={frequency.value}
                          onChange={handleFrequencyChange}
                          placeholder=""
                          className="p-3 border-2 border-secondary rounded-md w-20"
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
                            Times per day
                          </button>
                          <button
                            className={`p-2 border rounded-md ${
                              frequency.unit === 'week'
                                ? 'bg-[#0BD7EC] text-white'
                                : ''
                            }`}
                            onClick={() => handleUnitChange('week')}
                          >
                            Times per week
                          </button>
                          <button
                            className={`p-2 border rounded-md ${
                              frequency.unit === 'month'
                                ? 'bg-[#0BD7EC] text-white'
                                : ''
                            }`}
                            onClick={() => handleUnitChange('month')}
                          >
                            Time per month
                          </button>
                        </div>
                      </div>
                    </div>

                    <div className="mt-4">
                      <h3 className="font-semibold text-lg mb-2 text-left">
                        First Time Noticed
                      </h3>
                      <div className="flex space-x-2">
                        <input
                          type="number"
                          name="years"
                          min="0"
                          value={firstNoticed.years}
                          onChange={handleFirstNoticedChange}
                          placeholder=""
                          className="p-2 border-2 border-secondary rounded-md w-20"
                        />
                        <label className="text-lg mt-1">Year</label>
                        <input
                          type="number"
                          name="months"
                          min="0"
                          max="11"
                          value={firstNoticed.months}
                          onChange={handleFirstNoticedChange}
                          placeholder=""
                          className="p-2 border-2 border-secondary rounded-md w-20"
                        />
                        <label className="text-lg mt-1">Month</label>
                        <input
                          type="number"
                          name="days"
                          min="0"
                          max="30"
                          value={firstNoticed.days}
                          onChange={handleFirstNoticedChange}
                          placeholder=""
                          className="p-2 border-2 border-secondary rounded-md w-20"
                        />
                        <label className="text-lg mt-1">Day(s) ago</label>
                      </div>
                    </div>
                  </div>

                  <div className="p-6 flex flex-col h-120 mt-15">
                    <div className="relative flex-grow">
                      <label className="font-semibold text-lg mb-2 mr-44">
                        Summary
                      </label>
                      <textarea
                        className="border p-2 rounded-md w-[90%] h-full pr-10" // Reduced height
                        value={editableText}
                        onChange={(e) => setEditableText(e.target.value)}
                        placeholder="Summary.."
                      />
                      <button
                        onClick={handleCopyText}
                        className="absolute right-2 top-2 text-gray-500 hover:text-gray-700 focus:outline-none"
                        title="Copy to clipboard"
                      >
                        <FaCopy className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>

                <div className="flex justify-end mt-6 space-x-4">
                  <button
                    onClick={() => {
                      setStep(3);
                    }}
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
            </Transition.Child>
          </div>
        </div>
      </Dialog>
    </Transition>
  );
};

export default Symptoms;
