import React from 'react';

const units = ['day', 'week', 'month', 'year'];

const FrequencyDropdown = ({ value, onChange, disabled }) => {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="border w-full p-1 text-sm focus:ring-2 focus:ring-blue-200 focus:outline-none rounded"
      disabled={disabled}
    >
      <option value="">Select Frequency</option>
      {units.map((unit, idx) => (
        <option key={idx} value={unit}>
          {unit}
        </option>
      ))}
    </select>
  );
};

export default FrequencyDropdown;
