import React, { useState } from 'react';
import { FaCopy } from 'react-icons/fa';
import { IoMdClose } from 'react-icons/io';
import { apiPOST } from '../../../utils/apiHelper';
import { toast } from 'react-toastify';

const MedicationPlan = ({ open, onClose, setStep, appointmentId }) => {
  const [medications, setMedications] = useState([
    {
      indication: '',
      name: '',
      dosage: '',
      form: '',
      times: '',
      frequency: '',
      start: '',
      end: '',
      beforeFeeding: '',
      afterFeeding: '',
      amount: '',
    },
  ]);
  const [isEditing, setIsEditing] = useState(true);

  if (!open) return null;

  const handleAddRow = () => {
    setMedications([
      ...medications,
      {
        indication: '',
        name: '',
        dosage: '',
        form: '',
        times: '',
        frequency: '',
        start: '',
        end: '',
        beforeFeeding: '',
        afterFeeding: '',
        amount: '',
      },
    ]);
  };

  const handleChange = (index, field, value) => {
    const updatedMeds = [...medications];
    updatedMeds[index][field] = value;
    setMedications(updatedMeds);
  };

  const generateText = () => {
    return medications
      .filter((med) => med.name)
      .map((med) => {
        let text = `Indication: ${med.indication || '...'}, ${med.name}`;

        if (med.dosage) text += `, ${med.dosage}`;
        if (med.form) text += ` ${med.form}`;

        if (med.times) text += `, ${med.times} time${med.times > 1 ? 's' : ''}`;
        if (med.frequency) text += `, ${med.frequency}`;

        if (med.start) text += `, starting from ${med.start}`;
        if (med.end) text += `, until ${med.end}`;
        else if (med.start) text += `, continuous`;

        if (med.beforeFeeding)
          text += `, always ${med.beforeFeeding} min before feeding`;
        if (med.afterFeeding)
          text += `, always ${med.afterFeeding} min after feeding`;

        if (med.amount) {
          text += `. ${med.amount} ${
            med.form || (med.dosage ? 'pills' : 'applicator')
          }`;
          text += med.amount > 1 ? 's' : '';
          text += ' given.';
        } else {
          text += '.';
        }

        return text;
      })
      .join('\n\n');
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(generateText());
  };

  const renderRow = (med, index) => (
    <tr key={index} className="border-b hover:bg-gray-50">
      {[
        'indication',
        'name',
        'dosage',
        'form',
        'times',
        'frequency',
        'start',
        'end',
        'beforeFeeding',
        'afterFeeding',
        'amount',
      ].map((field) => (
        <td key={field} className="p-1">
          <input
            value={med[field] || ''}
            onChange={(e) => handleChange(index, field, e.target.value)}
            className="border w-full p-1 text-sm focus:ring-2 focus:ring-blue-200 focus:outline-none rounded"
            placeholder={field.includes('date') ? 'YYYY-MM-DD' : ''}
            disabled={!isEditing}
          />
          {(field === 'beforeFeeding' || field === 'afterFeeding') &&
            med[field] && (
              <span className="text-xs text-gray-500 ml-1">min</span>
            )}
        </td>
      ))}
    </tr>
  );

  const handleSubmit = async () => {
    const generateMedicationData = () => {
      return medications
        .filter((med) => med.name)
        .map((med) => ({
          indication: med.indication || '',
          medicineName: med.name,
          dosage: med.dosage || '',
          form: med.form || '',
          timesPerDay: med.times || '',
          frequency: med.frequency || '',
          startDate: med.start || '',
          endDate: med.end || '',
          beforeFeeding: med.beforeFeeding || '',
          afterFeeding: med.afterFeeding || '',
          amount: med.amount || '',
        }));
    };
    const payload = {
      medicationPlan: generateMedicationData(),
    };

    try {
      // const response = await apiPOST(
      //   `/treatment/update-treatment/${appointmentId}`,
      //   payload,
      // );

      const response = await apiPOST(
        '/treatment/update-treatment/67ea7c332f8dcda6b419b0d0',
        payload,
      );

      if (response.status === 200) {
        toast.success('Medication Plan saved successfully');
        setStep('regularAppointment');
      } else {
        toast.error('Failed to save Medication Plan');
      }
    } catch (error) {
      console.error('Error:', error);
      toast.error('Failed to save Medication Plan');
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-30 z-50 flex justify-center items-center p-4">
      <div className="bg-white w-full max-w-7xl rounded-lg shadow-lg overflow-auto p-6 relative">
        <button
          className="absolute top-4 right-4 text-gray-500 hover:text-red-600 text-2xl"
          onClick={onClose}
        >
          <IoMdClose />
        </button>

        <h2 className="text-2xl mb-5 text-center font-bold text-gray-800">
          Treatment Process (Medication Plan)
        </h2>
        <div className="flex flex-col lg:flex-row gap-6 h-full">
          <div className="w-full lg:w-2/3">
            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="bg-gray-100">
                    {[
                      'Indication',
                      'Medicine Name',
                      'Dosage',
                      'Form',
                      'Times/Day',
                      'Frequency',
                      'Start Date',
                      'End Date',
                      'Before Feeding',
                      'After Feeding',
                      'Amount',
                    ].map((title, idx) => (
                      <th
                        key={idx}
                        className="border px-3 py-2 text-sm font-semibold text-gray-700"
                      >
                        {title}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>{medications.map(renderRow)}</tbody>
              </table>
            </div>

            <button
              onClick={handleAddRow}
              className="mt-4 bg-secondary p-2 rounded-md text-white text-md hover:bg-secondary/80"
            >
              + Add
            </button>
          </div>

          <div className="w-full lg:w-1/3  flex flex-col">
            <label className="font-medium mb-2">Summary</label>
            <div className="bg-white p-4 rounded border flex-1 relative">
              {/* <h4 className="font-medium mb-2">Medication Plan:</h4> */}

              <button
                onClick={handleCopy}
                className="absolute top-10 right-6 text-gray-500 hover:text-gray-700 flex items-center gap-1 text-sm"
              >
                <FaCopy />
              </button>
              <textarea
                value={`\n\n${generateText()}\n\n`}
                onChange={() => {}}
                className="w-full h-96 p-2 text-sm "
                readOnly={!isEditing}
              />
            </div>
          </div>
        </div>

        <div className="flex justify-end mt-6 space-x-4">
          <button
            onClick={() => setStep('treatmentPopup')}
            className="inline-flex justify-center rounded-md border border-transparent bg-gray-500 px-4 py-2 text-sm font-medium text-white hover:bg-gray-700"
          >
            Back
          </button>
          <button
            // onClick={() => setStep('regularAppointment')}
            onClick={handleSubmit}
            className="inline-flex justify-center rounded border border-transparent bg-secondary px-4 py-2 text-sm font-medium text-white hover:bg-secondary/80"
          >
            Save and Next
          </button>
        </div>
      </div>
    </div>
  );
};

export default MedicationPlan;
