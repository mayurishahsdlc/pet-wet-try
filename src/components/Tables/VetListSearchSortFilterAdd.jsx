import { useEffect, useRef, useState } from 'react';
import filterIcon from '../../images/icon/filter_icon.svg';
import searchIcon from '../../images/icon/search_icon.svg';
import plusIcon from '../../images/icon/plus_icon.svg';
import arrowDown from '../../images/icon/arrow_down.svg';
import addNurseIcon from '../../images/icon/addNurseIcon.svg';
import addVetIcon from '../../images/icon/addVetIcon.svg';

const VetListSearchSortFilterAdd = ({
  onSearch,
  onFilterByRole,
  onAddVet,
  onAddNurse,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [role, setRole] = useState('All');

  const [showRoleDropdown, setShowRoleDropdown] = useState(false);
  const [showAddOptions, setShowAddOptions] = useState(false);

  const roles = ['All', 'Vet', 'Nurse'];

  const roleRef = useRef(null);
  const addOptionsRef = useRef(null);

  // Debounced Search
  useEffect(() => {
    const debounce = setTimeout(() => {
      if (searchQuery.length === 0 || searchQuery.length >= 3) {
        onSearch?.(searchQuery);
      }
    }, 500);
    return () => clearTimeout(debounce);
  }, [searchQuery]);

  // Role Filter Trigger
  useEffect(() => {
    onFilterByRole?.(role);
  }, [role]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (roleRef.current && !roleRef.current.contains(event.target)) {
        setShowRoleDropdown(false);
      }
      if (addOptionsRef.current && !addOptionsRef.current.contains(event.target)) {
        setShowAddOptions(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-3 my-4 w-full">
      <div className="flex gap-3 items-center w-full md:w-auto">
        {/* Role Filter */}
        <div className="relative" ref={roleRef}>
          <button
            onClick={() => setShowRoleDropdown(!showRoleDropdown)}
            className="flex items-center gap-2 text-xs px-4 py-2 border rounded-xl text-textsecondary bg-white 
                 focus:outline-none focus:ring-1 focus:ring-secondary2 focus:border-secondary2 min-h-[38px]"
          >
            <img src={filterIcon} alt="Filter Icon" className="w-3" />
            {role}
            <img src={arrowDown} alt="arrowDown" className="w-3" />
          </button>

          {showRoleDropdown && (
            <ul className="absolute mt-2 w-32 z-30 bg-white border rounded-lg shadow-md">
              {roles.map((r) => (
                <li
                  key={r}
                  className="px-4 py-2 text-xs hover:bg-gray-100 cursor-pointer"
                  onClick={() => {
                    setRole(r);
                    setShowRoleDropdown(false);
                  }}
                >
                  {r}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>


      <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center w-full md:w-auto" ref={addOptionsRef}>
        {/* Search Input */}
        <div
          className="relative flex items-center bg-white rounded-xl w-full border min-h-[38px] 
             focus-within:ring-1 focus-within:ring-secondary2 focus-within:border-secondary2"
        >
          <img src={searchIcon} alt="Search Icon" className="pl-3 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search by name"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-3 pr-3 py-2 w-full text-xs rounded-xl outline-none bg-transparent"
          />
        </div>


        {/* Add Employee */}
        <button
          className="flex items-center justify-center w-full gap-2 text-xs px-4 py-2 bg-buttonPrimary text-white rounded-xl"
          onClick={() => setShowAddOptions(!showAddOptions)}
        >
          <img src={plusIcon} alt="Plus Icon" className="w-3" />
          Add Employee
        </button>

        {showAddOptions && (
          <div className="absolute right-5 top-30 z-30 flex flex-col text-xs bg-white shadow-lg rounded-lg">
            <button className="px-5 py-2 flex gap-2 items-center" onClick={onAddVet}>
              <img src={addVetIcon} alt="Add Vet" className="w-3 h-3" />
              Add Vet
            </button>
            <hr />
            <button className="px-5 py-2 flex gap-2 items-center" onClick={onAddNurse}>
              <img src={addNurseIcon} alt="Add Nurse" className="w-3 h-3" />
              Add Nurse
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default VetListSearchSortFilterAdd;
