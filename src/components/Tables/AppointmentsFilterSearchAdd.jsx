import React, { useEffect, useRef, useState } from "react";
import searchIcon from "../../images/icon/search_icon.svg"
import calendar_icon from "../../images/icon/calendar_icon.svg"
import arrowDown from "../../images/icon/arrow_down.svg"
import plusIcon from "../../images/icon/plus_icon.svg"
import { useNavigate } from "react-router-dom";

const FilterSearchBar = ({ onFilterChange, onSearch, onAdd }) => {
  const [activeFilter, setActiveFilter] = useState("All");
  const [searchValue, setSearchValue] = useState('');
  const navigate = useNavigate();

  const [selectedPeriod, setSelectedPeriod] = useState('All');
  const [filterDropdownOpen, setFilterDropdownOpen] = useState(false);
  const filterOptions = ['All', 'Today', 'This Week', 'This Month'];
  const filterRef = useRef(null);

  // const filters = [
  //     { label: "All", count: 128 },
  //     { label: "Confirmed", count: 18 },
  //     { label: "Pending", count: 28 },
  //     { label: "Cancelled", count: 28 },
  // ];

  const searchForAppointments = () => {
    onSearch(searchValue);
  };

  useEffect(() => {
    const delayDebounce = setTimeout(() => {
      if (searchValue.length >= 3 || searchValue.length === 0) {
        searchForAppointments();
      }
    }, 500);

    return () => clearTimeout(delayDebounce);
  }, [searchValue]);

  useEffect(() => {
    if (onFilterChange) {
      onFilterChange(selectedPeriod);
    }
  }, [selectedPeriod]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (filterRef.current && !filterRef.current.contains(event.target)) {
        setFilterDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);


  return (
    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 py-3 rounded-lg">
      <div className="flex flex-col sm:flex-row sm:items-center gap-3 w-full">
        {/* Search Input */}
        <div className="relative w-full sm:w-auto">
          <span className="absolute left-3 top-2 text-gray-400">
            <img src={searchIcon} alt="searchIcon" />
          </span>
          <input
            type="text"
            placeholder="Search by name"
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
            className="pl-10 pr-4 py-2 text-xs w-full sm:w-60 border rounded-xl 
             focus:outline-none focus:ring-1 focus:ring-secondary2 focus:border-secondary2"
          />

        </div>

        {/* Filter Dropdown */}
        <div className="relative w-full sm:w-36" ref={filterRef}>
          <div
            tabIndex={0}
            onClick={() => setFilterDropdownOpen(!filterDropdownOpen)}
            className="flex justify-between items-center gap-2 px-3 py-2 rounded-xl text-xs bg-white cursor-pointer border 
               focus:outline-none focus:ring-1 focus:ring-secondary2 focus:border-secondary2"
          >
            <div className="flex gap-2 items-center">
              <img src={calendar_icon} alt="calendar_icon" />
              <span>{selectedPeriod || 'All'}</span>
            </div>
            <img src={arrowDown} alt="arrowDown" />
          </div>

          {filterDropdownOpen && (
            <div className="absolute z-30 left-0 mt-2 w-full sm:w-42 bg-white border rounded-lg shadow-lg">
              <ul>
                {filterOptions.map((period) => (
                  <li
                    key={period}
                    className="px-3 py-2 text-xs hover:bg-gray-100 cursor-pointer"
                    onClick={() => {
                      setSelectedPeriod(period);
                      setFilterDropdownOpen(false);
                    }}
                  >
                    {period}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>


        {/* Add Button */}
        <button
          className="bg-buttonPrimary hover:bg-buttonPrimary text-white flex items-center justify-center px-4 py-2 rounded-xl text-xs w-full sm:w-auto"
          onClick={() => navigate("/appointments/add")}
        >
          <img src={plusIcon} alt="plusIcon" className="mr-2 w-3" />
          <span>Add Appointment</span>
        </button>
      </div>
    </div>
  );
};

export default FilterSearchBar;
