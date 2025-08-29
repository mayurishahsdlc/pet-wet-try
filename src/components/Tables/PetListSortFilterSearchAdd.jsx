import { useState, useRef, useEffect } from 'react';
import calendarIcon from '../../images/icon/calendar_icon.svg';
import filterIcon from '../../images/icon/filter_icon.svg';
import searchIcon from '../../images/icon/search_icon.svg';
import plusIcon from '../../images/icon/plus_icon.svg';
import arrowDown from '../../images/icon/arrow_down.svg';
import { format } from 'date-fns';
import { useSelector } from 'react-redux';

const PetListSortFilterSearchAdd = ({
  onSearch,
  onFilterByDateRange,
  onFilterBySpecies,
  onAdd,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [dateRange, setDateRange] = useState({ start: '', end: '', displayText: 'Select Date Range' });
  const [tempDateRange, setTempDateRange] = useState({ start: '', end: '' });
  const [selectedSpecies, setSelectedSpecies] = useState('All Species');
  const user = useSelector((state) => state.auth?.user);

  const [datePickerOpen, setDatePickerOpen] = useState(false);
  const [speciesDropdownOpen, setSpeciesDropdownOpen] = useState(false);

  const speciesOptions = ['All Species', 'Dog', 'Cat'];
  const speciesRef = useRef(null);
  const datePickerRef = useRef(null);

  // Format display text
  const formatDateRangeDisplay = (start, end) => {
    try {
      const startFormatted = format(new Date(start), 'dd MMM yyyy');
      const endFormatted = format(new Date(end), 'dd MMM yyyy');
      return `${startFormatted} - ${endFormatted}`;
    } catch {
      return 'Select Date Range';
    }
  };

  // Search debounce
  useEffect(() => {
    const debounce = setTimeout(() => {
      if (searchQuery.length === 0 || searchQuery.length >= 3) {
        onSearch?.(searchQuery);
      }
    }, 500);
    return () => clearTimeout(debounce);
  }, [searchQuery]);

  // Date Range Filter
  useEffect(() => {
    onFilterByDateRange?.(dateRange);
  }, [dateRange]);

  // Species Filter
  useEffect(() => {
    onFilterBySpecies?.(selectedSpecies);
  }, [selectedSpecies]);

  // Click Outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (speciesRef.current && !speciesRef.current.contains(event.target)) {
        setSpeciesDropdownOpen(false);
      }
      if (datePickerRef.current && !datePickerRef.current.contains(event.target)) {
        setDatePickerOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleDatePickerOpen = () => {
    setTempDateRange({ start: dateRange.start, end: dateRange.end });
    setDatePickerOpen(!datePickerOpen);
  };

  const handleDateApply = () => {
    if (tempDateRange.start && tempDateRange.end) {
      const displayText = formatDateRangeDisplay(tempDateRange.start, tempDateRange.end);
      setDateRange({ ...tempDateRange, displayText });
    }
    setDatePickerOpen(false);
  };

  return (
    <div className="px-2 sm:px-4 lg:px-0">
      <div className="flex flex-col gap-4 my-4">
        <div className="flex flex-col lg:flex-row lg:justify-between gap-4">

          {/* Filters Section */}
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:gap-4">

            <div className="grid grid-cols-1 xs:grid-cols-2 lg:flex gap-2 lg:gap-3">

              {/* Date Picker */}
              <div className="relative" ref={datePickerRef}>
                <button
                  onClick={handleDatePickerOpen}
                  className="flex items-center gap-2 py-2.5 px-3 text-xs bg-white text-textsecondary rounded-xl border 
             hover:bg-gray-50 w-full min-h-[38px] 
             focus:outline-none focus:ring-1 focus:ring-secondary2 focus:border-secondary2"
                >
                  <img src={calendarIcon} alt="calendarIcon" className="w-4 h-4" />
                  <span className="truncate text-center lg:text-left">
                    {dateRange.displayText}
                  </span>
                </button>


                {datePickerOpen && (
                  <div className="absolute z-40 mt-2 p-4 bg-white border rounded-lg shadow-lg w-full lg:min-w-[320px]">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="text-xs font-medium text-gray-700 mb-1 block">Start Date</label>
                        <input
                          type="date"
                          value={tempDateRange.start}
                          onChange={(e) =>
                            setTempDateRange({ ...tempDateRange, start: e.target.value })
                          }
                          className="w-full px-3 py-2 text-xs border rounded-lg min-h-[38px]
                            focus:outline-none focus:ring-1 focus:ring-secondary2 focus:border-secondary2"
                        />
                      </div>
                      <div>
                        <label className="text-xs font-medium text-gray-700 mb-1 block">End Date</label>
                        <input
                          type="date"
                          value={tempDateRange.end}
                          min={tempDateRange.start}
                          onChange={(e) =>
                            setTempDateRange({ ...tempDateRange, end: e.target.value })
                          }
                          className="w-full px-3 py-2 text-xs border rounded-lg min-h-[38px]
                               focus:outline-none focus:ring-1 focus:ring-secondary2 focus:border-secondary2"
                        />
                      </div>
                    </div>
                    <div className="flex justify-end mt-4 gap-2">
                      <button
                        onClick={() => setDatePickerOpen(false)}
                        className="px-4 py-2 text-xs text-gray-600 hover:text-gray-800 border rounded-lg hover:bg-gray-50"
                      >
                        Cancel
                      </button>
                      <button
                        onClick={handleDateApply}
                        disabled={!tempDateRange.start || !tempDateRange.end}
                        className="px-4 py-2 text-xs bg-secondary text-white rounded-lg hover:bg-secondary disabled:bg-gray-300"
                      >
                        Apply
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* Species Dropdown */}
              {/* <div className="relative" ref={speciesRef}>
                <button
                  onClick={() => setSpeciesDropdownOpen(!speciesDropdownOpen)}
                  className="w-34 bg-white text-xs border flex items-center gap-2 rounded-xl px-3 py-2.5 min-h-[38px]"
                >
                  <img src={filterIcon} alt="filterIcon" className="w-3 h-3" />
                  <span className="truncate flex-1 text-center lg:text-left">{selectedSpecies}</span>
                  <img src={arrowDown} alt="arrowDown" className="w-3 h-3" />
                </button>
                {speciesDropdownOpen && (
                  <ul className="absolute z-30 mt-1 bg-white border rounded-lg shadow-lg max-h-48 overflow-y-auto">
                    {speciesOptions.map((option) => (
                      <li
                        key={option}
                        className="px-4 py-3 w-32 text-xs hover:bg-gray-100 cursor-pointer border-b last:border-0"
                        onClick={() => {
                          setSelectedSpecies(option);
                          setSpeciesDropdownOpen(false);
                        }}
                      >
                        <div className="flex justify-between">
                          <span>{option}</span>
                          {selectedSpecies === option && <span className="font-bold">✓</span>}
                        </div>
                      </li>
                    ))}
                  </ul>
                )}
              </div> */}
            </div>
          </div>

          {/* Search & Add Button */}
          <div className="flex flex-col sm:flex-row gap-3 lg:flex-shrink-0">

            {/* Search Input */}
            <div className="relative w-full sm:flex-1">
              <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400">
                <img src={searchIcon} alt="searchIcon" className="w-4 h-4" />
              </span>
              <input
                type="text"
                placeholder="Search by pet or owner name"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 pr-10 w-65  py-2.5 rounded-xl focus:outline-none focus:ring-1 focus:ring-secondary2 text-xs border focus:border-secondary2 min-h-[38px]"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  ×
                </button>
              )}
            </div>

            {/* Add Patient Button */}
            {user?.role === 'admin' && (
              <button
                className="bg-buttonPrimary hover:bg-buttonPrimary text-white flex items-center justify-center px-4 py-2.5 rounded-xl text-xs w-full sm:w-auto whitespace-nowrap font-medium min-h-[38px]"
                onClick={onAdd}
              >
                <img src={plusIcon} alt="plusIcon" className="mr-2 w-3 h-3" />
                Add Patient
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PetListSortFilterSearchAdd;
