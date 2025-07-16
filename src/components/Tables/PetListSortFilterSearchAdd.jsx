import { useState, useRef, useEffect } from 'react';
import calendarIcon from '../../images/icon/calendar_icon.svg';
import filterIcon from '../../images/icon/filter_icon.svg';
import searchIcon from '../../images/icon/search_icon.svg';
import plusIcon from '../../images/icon/plus_icon.svg';
import arrowDown from '../../images/icon/arrow_down.svg';
import { useNavigate } from 'react-router-dom';

const PetListSortFilterSearchAdd = ({
  onSearch,
  onFilter,
  onSort,
  onAdd,
  isSearchButtonDisable,
  petData = [], // Add petData prop to receive the full dataset
}) => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [dateRange, setDateRange] = useState({
    start: '2025-07-01',
    end: '2025-07-20',
    displayText: '1 July - 20 July 2025'
  });
  const [selectedTreatment, setSelectedTreatment] = useState('All Treatments');
  const [selectedStatus, setSelectedStatus] = useState('All Status');
  const [treatmentDropdownOpen, setTreatmentDropdownOpen] = useState(false);
  const [statusDropdownOpen, setStatusDropdownOpen] = useState(false);
  const [datePickerOpen, setDatePickerOpen] = useState(false);

  const treatmentRef = useRef(null);
  const statusRef = useRef(null);
  const datePickerRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        treatmentRef.current &&
        !treatmentRef.current.contains(event.target)
      ) {
        setTreatmentDropdownOpen(false);
      }
      if (
        statusRef.current &&
        !statusRef.current.contains(event.target)
      ) {
        setStatusDropdownOpen(false);
      }
      if (
        datePickerRef.current &&
        !datePickerRef.current.contains(event.target)
      ) {
        setDatePickerOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Apply filters whenever any filter changes
  useEffect(() => {
    applyFilters();
  }, [searchQuery, dateRange, selectedTreatment, selectedStatus, petData]);

  const treatmentOptions = ['All Treatments', 'Surgery', 'Therapy', 'Vaccination', 'Check-up'];
  const statusOptions = ['All Status', 'Active', 'New Patient', 'Inactive'];

  const applyFilters = () => {
    if (!petData || petData.length === 0) return;

    let filteredData = [...petData];

    // Apply search filter
    if (searchQuery.trim()) {
      filteredData = filteredData.filter(pet =>
        pet.petName?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        pet.ownerName?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        pet.species?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        pet.fitpezPetId?.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Apply treatment filter
    if (selectedTreatment !== 'All Treatments') {
      filteredData = filteredData.filter(pet =>
        pet.treatmentType?.toLowerCase() === selectedTreatment.toLowerCase()
      );
    }

    // Apply status filter
    if (selectedStatus !== 'All Status') {
      filteredData = filteredData.filter(pet =>
        pet.status?.toLowerCase() === selectedStatus.toLowerCase()
      );
    }

    // Apply date range filter
    if (dateRange.start && dateRange.end) {
      const startDate = new Date(dateRange.start);
      const endDate = new Date(dateRange.end);

      filteredData = filteredData.filter(pet => {
        if (!pet.createdDate && !pet.lastVisitDate) return true;

        const petDate = new Date(pet.createdDate || pet.lastVisitDate);
        return petDate >= startDate && petDate <= endDate;
      });
    }

    // Call the parent's onFilter callback with filtered data
    if (onFilter) {
      onFilter(filteredData);
    }
  };

  const handleDateRangeChange = (start, end) => {
    const startFormatted = formatDateForDisplay(start);
    const endFormatted = formatDateForDisplay(end);

    setDateRange({
      start,
      end,
      displayText: `${startFormatted} - ${endFormatted}`
    });
    setDatePickerOpen(false);
  };

  const formatDateForDisplay = (dateStr) => {
    const date = new Date(dateStr);
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
      'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    return `${date.getDate()} ${months[date.getMonth()]} ${date.getFullYear()}`;
  };

  const handleTreatmentChange = (treatment) => {
    setSelectedTreatment(treatment);
    setTreatmentDropdownOpen(false);
  };

  const handleStatusChange = (status) => {
    setSelectedStatus(status);
    setStatusDropdownOpen(false);
  };

  const handleSearchChange = (value) => {
    setSearchQuery(value);
    // Also call the parent's onSearch if provided
    if (onSearch) {
      onSearch(value);
    }
  };

  const clearAllFilters = () => {
    setSearchQuery('');
    setSelectedTreatment('All Treatments');
    setSelectedStatus('All Status');
    setDateRange({
      start: '2025-07-01',
      end: '2025-07-20',
      displayText: '1 July - 20 July 2025'
    });
  };

  // Get active filter count for display
  const getActiveFilterCount = () => {
    let count = 0;
    if (searchQuery.trim()) count++;
    if (selectedTreatment !== 'All Treatments') count++;
    if (selectedStatus !== 'All Status') count++;
    return count;
  };

  return (
    <div className="px-2 sm:px-0">
      <div className="flex flex-col lg:flex-row lg:justify-between gap-4 my-4">
        {/* Filters Section */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 rounded-2xl relative">
          {/* Date Range Picker */}
          <div className="relative w-full sm:w-auto" ref={datePickerRef}>
            <button
              onClick={() => setDatePickerOpen(!datePickerOpen)}
              className="flex gap-2 py-2 px-4 text-xs bg-white text-textsecondary rounded-xl border hover:bg-gray-50 transition-colors w-full sm:w-auto justify-center sm:justify-start"
            >
              <img src={calendarIcon} alt="calendarIcon" />
              <span className="truncate">{dateRange.displayText}</span>
            </button>

            {datePickerOpen && (
              <div className="absolute z-40 left-0 right-0 sm:left-0 sm:right-auto mt-2 p-4 bg-white border rounded-lg shadow-lg sm:min-w-[300px] max-w-[90vw] sm:max-w-none">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1">
                      Start Date
                    </label>
                    <input
                      type="date"
                      value={dateRange.start}
                      onChange={(e) => handleDateRangeChange(e.target.value, dateRange.end)}
                      className="w-full px-3 py-2 text-xs border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1">
                      End Date
                    </label>
                    <input
                      type="date"
                      value={dateRange.end}
                      onChange={(e) => handleDateRangeChange(dateRange.start, e.target.value)}
                      className="w-full px-3 py-2 text-xs border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>
                <div className="flex justify-end mt-3 gap-2">
                  <button
                    onClick={() => setDatePickerOpen(false)}
                    className="px-3 py-1 text-xs text-gray-600 hover:text-gray-800"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={() => setDatePickerOpen(false)}
                    className="px-3 py-1 text-xs bg-blue-500 text-white rounded hover:bg-blue-600"
                  >
                    Apply
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Treatment Filter */}
          <div className="relative w-full sm:w-auto" ref={treatmentRef}>
            <button
              onClick={() => setTreatmentDropdownOpen(!treatmentDropdownOpen)}
              className={`w-full sm:w-42 bg-white text-xs border flex gap-2 whitespace-nowrap rounded-lg px-3 py-2 text-left transition-colors justify-center sm:justify-start ${selectedTreatment !== 'All Treatments'
                  ? 'text-blue-600 border-blue-300 bg-blue-50'
                  : 'text-textsecondary hover:bg-gray-50'
                }`}
            >
              <img src={filterIcon} alt="filterIcon" className="w-3" />
              <span className="truncate">{selectedTreatment}</span>
              <img src={arrowDown} alt="arrowDown" />
            </button>
            {treatmentDropdownOpen && (
              <div className="absolute z-30 left-0 right-0 sm:left-0 sm:right-auto mt-2 w-full sm:w-42 bg-white border rounded-lg shadow-lg">
                <ul>
                  {treatmentOptions.map((treatment) => (
                    <li
                      key={treatment}
                      className={`px-3 py-2 text-xs hover:bg-gray-100 cursor-pointer ${selectedTreatment === treatment ? 'bg-blue-50 text-blue-600' : ''
                        }`}
                      onClick={() => handleTreatmentChange(treatment)}
                    >
                      {treatment}
                      {selectedTreatment === treatment && (
                        <span className="float-right text-blue-600">✓</span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Status Filter */}
          <div className="relative w-full sm:w-auto" ref={statusRef}>
            <button
              onClick={() => setStatusDropdownOpen(!statusDropdownOpen)}
              className={`w-full sm:w-36 bg-white text-xs border flex gap-2 whitespace-nowrap rounded-lg px-3 py-2 text-left transition-colors justify-center sm:justify-start ${selectedStatus !== 'All Status'
                  ? 'text-blue-600 border-blue-300 bg-blue-50'
                  : 'text-textsecondary hover:bg-gray-50'
                }`}
            >
              <img src={filterIcon} alt="filterIcon" className="w-3" />
              <span className="truncate">{selectedStatus}</span>
              <img src={arrowDown} alt="arrowDown" />
            </button>
            {statusDropdownOpen && (
              <div className="absolute z-30 left-0 right-0 sm:left-0 sm:right-auto mt-2 w-full sm:w-36 bg-white border rounded-lg shadow-lg">
                <ul>
                  {statusOptions.map((status) => (
                    <li
                      key={status}
                      className={`px-3 py-2 text-xs hover:bg-gray-100 cursor-pointer ${selectedStatus === status ? 'bg-blue-50 text-blue-600' : ''
                        }`}
                      onClick={() => handleStatusChange(status)}
                    >
                      {status}
                      {selectedStatus === status && (
                        <span className="float-right text-blue-600">✓</span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Clear Filters Button - only show if filters are active */}
          {getActiveFilterCount() > 0 && (
            <button
              onClick={clearAllFilters}
              className="text-xs text-red-600 hover:text-red-800 px-2 py-1 hover:bg-red-50 rounded transition-colors w-full sm:w-auto text-center sm:text-left"
            >
              Clear All ({getActiveFilterCount()})
            </button>
          )}
        </div>

        {/* Search and Add Section */}
        <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
          {/* Search Input */}
          <div className="relative w-full sm:w-auto">
            <span className="absolute left-3 top-2 text-gray-400">
              <img src={searchIcon} alt="searchIcon" className="w-4" />
            </span>
            <input
              type="text"
              placeholder="Search pets, owners, or ID"
              value={searchQuery}
              onChange={(e) => handleSearchChange(e.target.value)}
              className="pl-10 pr-4 w-full sm:w-55 py-2 rounded-lg focus:outline-none focus:ring-1 focus:ring-secondary2 text-xs border focus:border-secondary2"
            />
            {searchQuery && (
              <button
                onClick={() => handleSearchChange('')}
                className="absolute right-3 top-2 text-gray-400 hover:text-gray-600"
              >
                ×
              </button>
            )}
          </div>

          {/* Add Patient Button */}
          {/* {isSearchButtonDisable && ( */}
            <button
              className="bg-buttonPrimary hover:bg-buttonPrimary text-white flex items-center justify-center px-4 py-2 rounded-xl text-xs transition w-full sm:w-auto whitespace-nowrap"
              onClick={onAdd}
            >
              <img src={plusIcon} alt="plusIcon" className="mr-2 w-3" />
              <span>Add Patient</span>
            </button>
          {/* )} */}
        </div>
      </div>
    </div>
  );
};

export default PetListSortFilterSearchAdd;