import React, { useEffect, useState } from 'react';
import { FaTimes, FaCopy } from 'react-icons/fa';
import { toast } from 'react-toastify';
import { apiPOST } from '../../../utils/apiHelper';

const treatmentOptions = ['vaccination', 'nail clipping'];
const subtypeOptions = ['RCP', 'Subtype A', 'Subtype B'];
const frequencyUnits = ['day', 'week', 'month', 'year'];
const frequencyNumbers = [1, 2, 3, 4, 5, 6, 7, 8, 9];

const RegularAppointments = ({ open, onClose, setStep, appointmentId }) => {
  const [appointments, setAppointments] = useState([
    {
      treatment: '',
      subtype: '',
      frequencyNum: 1,
      frequencyUnit: 'month',
      startDate: '',
      endDate: '',
    },
  ]);
  const [editableTreatmentText, setEditableTreatmentText] = useState('');

  if (!open) return null;

  // useEffect(() => {
  //   setEditableText(generateDisplayText());
  // }, [appointments]);

  const handleChange = (index, field, value) => {
    const updated = [...appointments];
    updated[index][field] = value;
    setAppointments(updated);
  };

  const addAppointment = () => {
    setAppointments([
      ...appointments,
      {
        treatment: '',
        subtype: '',
        frequencyNum: 1,
        frequencyUnit: 'month',
        startDate: '',
        endDate: '',
      },
    ]);
  };

  const generateAppointmentData = () => {
    return appointments.map((appt) => ({
      treatment: appt.treatment,
      subtype: appt.subtype || '',
      frequency: {
        number: parseInt(appt.frequencyNum) || 1,
        unit: appt.frequencyUnit,
      },
      startDate: appt.startDate || '',
      endDate: appt.endDate || '',
      isContinuous: !appt.endDate,
    }));
  };

  const generateDisplayText = () => {
    return generateAppointmentData()
      .map((appt) => {
        let text = `Indication: ${appt.treatment}`;
        if (appt.subtype) text += ` (${appt.subtype})`;
        text += `, every ${appt.frequency.number} ${appt.frequency.unit}`;
        if (appt.startDate)
          text += `, starting from ${formatDate(appt.startDate)}`;
        if (appt.endDate) text += `, until ${formatDate(appt.endDate)}`;
        else text += `, continuous.`;
        return text;
      })
      .join('\n\n');
  };

  const formatDate = (date) => {
    return date.split('-').reverse().join('.');
  };

  const handleCopyText = () => {
    navigator.clipboard.writeText(generateDisplayText());
    // toast.info('Copied to clipboard!');
  };

  const handleSubmit = async () => {
    const payload = {
      regularAppointments: {
        appointments: appointments.map((appt) => ({
          treatmentType: appt.treatment,
          subtype: appt.subtype || null,
          frequency: {
            value: parseInt(appt.frequencyNum) || 1,
            unit: appt.frequencyUnit,
          },
          startDate: appt.startDate || null,
          endDate: appt.endDate || null,
          isContinuous: !appt.endDate,
        })),
      },
    };

    try {
      const response = await apiPOST(
        '/treatment/update-treatment/6815c54757fe097f7bac25b1',
        payload,
      );

      if (response.status === 200) {
        toast.success('Regular appointments saved successfully');
        setStep('surgery');
      } else {
        toast.error('Failed to save regular appointments');
      }
    } catch (error) {
      console.error('Error:', error);
      toast.error('Failed to save regular appointments');
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-30 z-50 flex justify-center items-center p-4">
      <div className="bg-white rounded-xl shadow-xl w-full max-w-5xl p-6 relative flex flex-col h-[90vh]">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-500 hover:text-gray-700"
        >
          <FaTimes className="h-6 w-6" />
        </button>

        <div className="text-center mb-6">
          <h2 className="text-2xl font-bold text-gray-800">
            Treatment Process (Regular Appointments)
          </h2>
        </div>

        <div className="flex flex-1 gap-6 overflow-hidden">
          <div className="w-1/2 flex flex-col border-r pr-6 overflow-y-auto">
            <div className="space-y-4 flex-1 overflow-y-auto pr-2">
              {appointments.map((appt, index) => (
                <div
                  key={index}
                  className="bg-gray-50 p-4 rounded-lg border border-gray-200"
                >
                  <div className="grid grid-cols-2 gap-3 mb-3">
                    <div>
                      <label className="block text-xs font-medium text-gray-500 mb-1">
                        Treatment
                      </label>
                      <select
                        value={appt.treatment}
                        onChange={(e) =>
                          handleChange(index, 'treatment', e.target.value)
                        }
                        className="w-full p-2 text-sm border rounded focus:ring-2 focus:ring-blue-200 focus:outline-none"
                      >
                        <option value="">Select Treatment</option>
                        {treatmentOptions.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-gray-500 mb-1">
                        Subtype
                      </label>
                      <select
                        value={appt.subtype}
                        onChange={(e) =>
                          handleChange(index, 'subtype', e.target.value)
                        }
                        className="w-full p-2 text-sm border rounded focus:ring-2 focus:ring-blue-200 focus:outline-none"
                      >
                        <option value="">Select Subtype</option>
                        {subtypeOptions.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3 mb-3">
                    <div>
                      <label className="block text-xs font-medium text-gray-500 mb-1">
                        Frequency
                      </label>
                      <div className="flex gap-2">
                        <select
                          value={appt.frequencyNum}
                          onChange={(e) =>
                            handleChange(index, 'frequencyNum', e.target.value)
                          }
                          className="w-1/2 p-2 text-sm border rounded focus:ring-2 focus:ring-blue-200 focus:outline-none"
                        >
                          {frequencyNumbers.map((n) => (
                            <option key={n} value={n}>
                              {n}
                            </option>
                          ))}
                        </select>
                        <select
                          value={appt.frequencyUnit}
                          onChange={(e) =>
                            handleChange(index, 'frequencyUnit', e.target.value)
                          }
                          className="w-1/2 p-2 text-sm border rounded focus:ring-2 focus:ring-blue-200 focus:outline-none"
                        >
                          {frequencyUnits.map((unit) => (
                            <option key={unit} value={unit}>
                              {unit}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-gray-500 mb-1">
                        Start Date
                      </label>
                      <input
                        type="date"
                        value={appt.startDate}
                        onChange={(e) =>
                          handleChange(index, 'startDate', e.target.value)
                        }
                        className="w-full p-2 text-sm border rounded focus:ring-2 focus:ring-blue-200 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-gray-500 mb-1">
                      End Date (optional)
                    </label>
                    <input
                      type="date"
                      value={appt.endDate}
                      onChange={(e) =>
                        handleChange(index, 'endDate', e.target.value)
                      }
                      className="w-full p-2 text-sm border rounded focus:ring-2 focus:ring-blue-200 focus:outline-none"
                    />
                  </div>
                </div>
              ))}
            </div>

            <button
              onClick={addAppointment}
              className="mt-14 w-full py-2 bg-secondary text-white rounded-lg hover:bg-secondary/80 transition-colors flex items-center justify-center gap-2"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path
                  fillRule="evenodd"
                  d="M10 5a1 1 0 011 1v3h3a1 1 0 110 2h-3v3a1 1 0 11-2 0v-3H6a1 1 0 110-2h3V6a1 1 0 011-1z"
                  clipRule="evenodd"
                />
              </svg>
              Add Appointment
            </button>
          </div>

          <div className="w-1/2 flex flex-col">
            <div className="flex justify-between items-center mb-3">
              <h3 className="text-lg font-semibold text-gray-800">Summary</h3>
              <button
                onClick={handleCopyText}
                className="flex items-center gap-1 text-sm text-gray-500 "
              >
                <FaCopy className="h-4 w-4" />
              </button>
            </div>
            <textarea
              value={generateDisplayText()}
              readOnly
              className="flex-1 w-full p-4 text-sm border rounded-lg focus:ring-2 focus:ring-blue-200 focus:outline-none resize-none"
              placeholder=""
            />
          </div>
        </div>

        <div className="mt-6 flex justify-end">
          <div className="flex gap-4">
            <button
              onClick={() => setStep('medicationPlan')}
              className="px-4 py-2 text-sm font-medium text-white bg-gray-500 rounded-md hover:bg-gray-600"
            >
              Back
            </button>

            <button
              onClick={handleSubmit}
              className="px-4 py-2 text-sm font-medium text-white bg-secondary rounded-md hover:bg-secondary/80"
            >
              Save and Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RegularAppointments;
