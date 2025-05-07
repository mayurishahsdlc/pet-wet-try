import React from 'react';

const indications = [
  'deworming',
  'Ectoparasites',
  'heart issue…..',
  'other',
];

const IndicationForm = ({ value, onChange, disabled }) => {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="border w-full p-1 text-sm focus:ring-2 focus:ring-blue-200 focus:outline-none rounded"
      disabled={disabled}
    >
      <option value="">Select Indication</option>
      {indications.map((indication, idx) => (
        <option key={idx} value={indication}>
          {indication}
        </option>
      ))}
    </select>
  );
};

export default IndicationForm;
