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
        <div className="flex justify-between items-center py-3 rounded-lg">
            <div className="flex space-x-3 items-center">
                <div className="relative">
                    <span className="absolute left-3 top-2.5 text-gray-400">
                        <img src={searchIcon} alt="searchIcon" />
                    </span>
                    <input
                        type="text"
                        placeholder="Search by name"
                        value={searchValue}
                        onChange={(e) => setSearchValue(e.target.value)}
                        className="pl-10 pr-4 py-2 rounded-xl focus:outline-none text-xs"
                    />
                </div>
                <div className="relative w-36" ref={filterRef}>
                    <div
                        onClick={() => setFilterDropdownOpen(!filterDropdownOpen)}
                        className="flex justify-between items-center gap-2 px-3 py-2 rounded-xl text-xs bg-white cursor-pointer"
                    >
                        <div className="flex gap-2">
                            <img src={calendar_icon} alt="calendar_icon" />
                            {selectedPeriod || 'All'}
                        </div>
                        <div>
                            <img src={arrowDown} alt="arrowDown" />
                        </div>
                    </div>
                    {filterDropdownOpen && (
                        <div className="absolute z-30 left-0 mt-2 w-42 bg-white border rounded-lg shadow-lg">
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
                <button
                    className="bg-buttonPrimary hover:bg-buttonPrimary text-white flex items-center px-4 py-2 rounded-xl text-xs transition"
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
