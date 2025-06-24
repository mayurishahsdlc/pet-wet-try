// // components/MedicineDropdown.jsx
// import React from 'react';
// import { medicines } from '../../common/medicines';

// const MedicineDropdown = ({ value, onChange, disabled }) => {
//   return (
//     <div>

//       <input type="text" placeholder='search here' />
//       <select
//         value={value}
//         onChange={(e) => onChange(e.target.value)}
//         className="border w-full p-1 text-sm focus:ring-2 focus:ring-blue-200 focus:outline-none rounded"
//         disabled={disabled}
//       >
//         <option value="">Select Medicine</option>
//         {medicines.map((medicine, idx) => (
//           <option key={idx} value={medicine}>
//             {medicine}
//           </option>
//         ))}
//       </select>
//     </div>
//   );
// };

// export default MedicineDropdown;



// components/MedicineDropdown.jsx
import React from 'react';
import Select from 'react-select';
import { medicines } from '../../common/medicines';

const MedicineDropdown = ({ value, onChange, disabled }) => {
  // Convert medicine array to { value, label } objects
  const options = medicines.map((medicine) => ({
    value: medicine,
    label: medicine,
  }));

  // Find selected option
  const selectedOption = options.find(opt => opt.value === value) || null;

  return (
    <Select
      options={options}
      value={selectedOption}
      onChange={(selected) => onChange(selected?.value || '')}
      isDisabled={disabled}
      isClearable
      placeholder="Select or search medicine..."
      className="text-sm z-999"
    />
  );
};

export default MedicineDropdown;
