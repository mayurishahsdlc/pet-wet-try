import { useEffect, useRef, useState } from 'react';
import calendarIcon from '../../images/icon/calendar_icon.svg';
import filterIcon from '../../images/icon/filter_icon.svg';
import searchIcon from '../../images/icon/search_icon.svg';
import plusIcon from '../../images/icon/plus_icon.svg';
import arrowDown from '../../images/icon/arrow_down.svg';
import addNurseIcon from '../../images/icon/addNurseIcon.svg';
import addVetIcon from '../../images/icon/addVetIcon.svg';

const VetListSearchSortFilterAdd = ({
  onSearch,
  onFilter,
  onSort,
  onAddVet,
  onAddNurse,
}) => {
  const [birthday, setBirthday] = useState('');
  const [role, setRole] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [showRoleDropdown, setShowRoleDropdown] = useState(false);
  const [showCalendar, setShowCalendar] = useState(false);
  const [showAddOptions, setShowAddOptions] = useState(false);

  const roles = ['All', 'Vet', 'Nurse'];

  const handleSearch = (e) => {
    setSearchQuery(e.target.value);
    if (onSearch) {
      onSearch(e.target.value);
    }
  };

  const handleFilter = (selectedRole) => {
    setRole(selectedRole);
    setShowRoleDropdown(false);
    if (onFilter) {
      onFilter(selectedRole);
    }
  };

  const handleSort = () => {
    if (onSort) {
      onSort();
    }
  };

  const handleAddVet = () => {
    if (onAddVet) {
      onAddVet();
    }
  };
  const handleAddNurse = () => {
    if (onAddNurse) {
      onAddNurse();
    }
  };

  const calendarRef = useRef(null);
  const roleRef = useRef(null);
  const addOptionsRef = useRef(null);

  useEffect(() => {
  const handleClickOutside = (event) => {
    if (calendarRef.current && !calendarRef.current.contains(event.target)) {
      setShowCalendar(false);
    }
    if (roleRef.current && !roleRef.current.contains(event.target)) {
      setShowRoleDropdown(false);
    }
    if (addOptionsRef.current && !addOptionsRef.current.contains(event.target)) {
      setShowAddOptions(false);
    }
  };

  document.addEventListener('mousedown', handleClickOutside);
  return () => {
    document.removeEventListener('mousedown', handleClickOutside);
  };
}, []);



  return (
    <div className="flex justify-between items-center  gap-3 my-4">
      <div className="flex gap-3">
        {/* Birthday Search */}
        <div className="relative" ref={calendarRef}>
          <button
            className="flex items-center text-xs  gap-2 px-4 py-2 rounded-xl text-textsecondary bg-white "
            onClick={() => setShowCalendar(!showCalendar)}
          >
            <img src={calendarIcon} alt="Calendar Icon" />
            {birthday || 'Search Birthday'}
          </button>
          {showCalendar && (
            <input
              type="date"
              className="absolute z-30 mt-2 p-2 text-xs border rounded-md shadow bg-white"
              onChange={(e) => {
                setBirthday(e.target.value);
                setShowCalendar(false);
                handleFilter(e.target.value);
              }}
            />
          )}
        </div>

        {/* Role Filter */}
        <div className="relative" ref={roleRef}>
          <button
            className="flex items-center gap-2 text-xs  px-4 py-2 border rounded-xl text-textsecondary bg-white "
            onClick={() => setShowRoleDropdown(!showRoleDropdown)}
          >
            <img src={filterIcon} alt="Filter Icon" className="w-3" />
            {role || 'Role'}
            <img src={arrowDown} alt="arrowDown" className="w-3" />
          </button>
          {showRoleDropdown && (
            <ul className="absolute mt-2 w-32 z-30 bg-white border rounded-lg shadow-md">
              {roles.map((r) => (
                <li
                  key={r}
                  className="px-4 py-2 text-xs hover:bg-gray-100 cursor-pointer"
                  onClick={() => handleFilter(r)}
                >
                  {r}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <div className="flex gap-3" ref={addOptionsRef}>
        {/* Search Input */}
        <div className="relative flex items-center bg-white rounded-xl w-60">
          <img src={searchIcon} alt="Search Icon" className="pl-3 w-7" />
          <input
            type="text"
            placeholder="Search Anything"
            className="pl-3 pr-3 py-2 w-full text-xs rounded-xl outline-none"
            value={searchQuery}
            onChange={handleSearch}
          />
        </div>

        {/* Add Employee Button */}
        <button
          className="ml-auto flex items-center gap-2 text-xs px-4 py-2 bg-buttonPrimary  text-white rounded-xl"
          // onClick={handleAdd}
          onClick={() => setShowAddOptions(!showAddOptions)}
        >
          <img src={plusIcon} alt="Plus Icon" className="w-3" />
          Add Employee
        </button>
        {showAddOptions && (
          <div className="absolute right-5 top-30 z-30 flex flex-col text-xs items-left bg-white shadow-lg rounded-lg">
            <button
              className="flex items-center gap-2 px-5 py-2 text-left rounded-lg"
              onClick={handleAddVet}
            >
              <img src={addVetIcon} alt="Add Vet" className="w-3 h-3" />
              Add Vet
            </button>
            <hr />
            <button
              className="flex items-center gap-2 px-5 py-2 text-left rounded-lg"
              onClick={handleAddNurse}
            >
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
