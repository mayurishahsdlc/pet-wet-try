// components/MedicineDropdown.jsx
import React from 'react';
import { medicines } from '../../common/medicines';

const MedicineDropdown = ({ value, onChange, disabled }) => {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="border w-full p-1 text-sm focus:ring-2 focus:ring-blue-200 focus:outline-none rounded"
      disabled={disabled}
    >
      <option value="">Select Medicine</option>
      {medicines.map((medicine, idx) => (
        <option key={idx} value={medicine}>
          {medicine}
        </option>
      ))}
    </select>
  );
};
  
export default MedicineDropdown;
