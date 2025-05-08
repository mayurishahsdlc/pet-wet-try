import React from 'react';

const dosageForms = [
  'pill',
  'g',
  'liter',
  'ml',
  'kg',
  'ampoule',
  'can',
  'bag',
  'bottle',
  'pack',
  'piece',
  'tubes',
  'Applicator',
];

const DosageFormDropdown = ({ value, onChange, disabled }) => {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="border w-full p-1 text-sm focus:ring-2 focus:ring-blue-200 focus:outline-none rounded"
      disabled={disabled}
    >
      <option value="">Select Form</option>
      {dosageForms.map((form, idx) => (
        <option key={idx} value={form}>
          {form}
        </option>
      ))}
    </select>
  );
};

export default DosageFormDropdown;
