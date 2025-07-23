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
  petData = [], 
}) => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  
  // Default date range - will be cleared when "Clear All" is clicked
  const defaultDateRange = {
    start: '',
    end: '',
    displayText: 'Select Date Range'
  };
  
  const [dateRange, setDateRange] = useState(defaultDateRange);
  
  // Add temporary date range state for the picker
  const [tempDateRange, setTempDateRange] = useState({
    start: '',
    end: ''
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
        handleDatePickerCancel(); // Use cancel logic when clicking outside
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

    // Apply date range filter - only if both dates are set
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

  // Handle opening the date picker
  const handleDatePickerOpen = () => {
    // Initialize temp dates with current actual dates
    setTempDateRange({
      start: dateRange.start,
      end: dateRange.end
    });
    setDatePickerOpen(!datePickerOpen);
  };

  // Handle date changes in the picker (don't close picker)
  const handleTempDateChange = (field, value) => {
    setTempDateRange(prev => ({
      ...prev,
      [field]: value
    }));
  };

  // Handle Apply button - update actual dates and close picker
  const handleDatePickerApply = () => {
    if (tempDateRange.start && tempDateRange.end) {
      const startFormatted = formatDateForDisplay(tempDateRange.start);
      const endFormatted = formatDateForDisplay(tempDateRange.end);

      setDateRange({
        start: tempDateRange.start,
        end: tempDateRange.end,
        displayText: `${startFormatted} - ${endFormatted}`
      });
    }
    setDatePickerOpen(false);
  };

  // Handle Cancel button - reset temp dates and close picker
  const handleDatePickerCancel = () => {
    setTempDateRange({
      start: dateRange.start,
      end: dateRange.end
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
    // Clear date range as well
    setDateRange(defaultDateRange);
    setTempDateRange({
      start: '',
      end: ''
    });
  };

  // Get active filter count for display (including date range)
  const getActiveFilterCount = () => {
    let count = 0;
    if (searchQuery.trim()) count++;
    if (selectedTreatment !== 'All Treatments') count++;
    if (selectedStatus !== 'All Status') count++;
    if (dateRange.start && dateRange.end) count++; // Count date range as active filter
    return count;
  };

  return (
    <div className="px-2 sm:px-4 lg:px-0">
      <div className="flex flex-col gap-4 my-4">
        {/* Mobile: Stack everything vertically, Desktop: Two-column layout */}
        <div className="flex flex-col lg:flex-row lg:justify-between gap-4">
          
          {/* Filters Section */}
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:gap-4">
            
            {/* Mobile: Stack filters in rows of 2, Desktop: Single row */}
            <div className="grid grid-cols-1 xs:grid-cols-2 lg:flex gap-2 lg:gap-3">
              
              {/* Date Range Picker */}
              <div className="relative" ref={datePickerRef}>
                <button
                  onClick={handleDatePickerOpen}
                  className="flex items-center justify-center lg:justify-start gap-2 py-2.5 px-3 text-xs bg-white text-textsecondary rounded-xl border hover:bg-gray-50 transition-colors w-full min-h-[38px]"
                >
                  <img src={calendarIcon} alt="calendarIcon" className="flex-shrink-0 w-4 h-4" />
                  <span className="truncate text-center lg:text-left">{dateRange.displayText}</span>
                </button>

                {datePickerOpen && (
                  <div className="absolute z-40 left-0 right-0 lg:left-0 lg:right-auto mt-2 mx-2 lg:mx-0 p-4 bg-white border rounded-lg shadow-lg lg:min-w-[320px]">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-medium text-gray-700 mb-1">
                          Start Date
                        </label>
                        <input
                          type="date"
                          value={tempDateRange.start}
                          onChange={(e) => handleTempDateChange('start', e.target.value)}
                          className="w-full px-3 py-2 text-xs border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-gray-700 mb-1">
                          End Date
                        </label>
                        <input
                          type="date"
                          value={tempDateRange.end}
                          onChange={(e) => handleTempDateChange('end', e.target.value)}
                          min={tempDateRange.start}
                          className="w-full px-3 py-2 text-xs border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      </div>
                    </div>
                    <div className="flex justify-end mt-4 gap-2">
                      <button
                        onClick={handleDatePickerCancel}
                        className="px-4 py-2 text-xs text-gray-600 hover:text-gray-800 border rounded-lg hover:bg-gray-50"
                      >
                        Cancel
                      </button>
                      <button
                        onClick={handleDatePickerApply}
                        disabled={!tempDateRange.start || !tempDateRange.end}
                        className="px-4 py-2 text-xs bg-secondary text-white rounded-lg hover:bg-secondary disabled:bg-gray-300 disabled:cursor-not-allowed"
                      >
                        Apply
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* Treatment Filter */}
              <div className="relative" ref={treatmentRef}>
                <button
                  onClick={() => setTreatmentDropdownOpen(!treatmentDropdownOpen)}
                  className={`w-full bg-white text-xs border flex items-center justify-center lg:justify-start gap-2 rounded-xl px-3 py-2.5 transition-colors min-h-[38px] ${
                    selectedTreatment !== 'All Treatments'
                      ? 'text-secondary2 border-secondary2 bg-blue-50'
                      : 'text-textsecondary hover:bg-gray-50'
                  }`}
                >
                  <img src={filterIcon} alt="filterIcon" className="flex-shrink-0 w-3 h-3" />
                  <span className="truncate flex-1 text-center lg:text-left">{selectedTreatment}</span>
                  <img src={arrowDown} alt="arrowDown" className="flex-shrink-0 w-3 h-3" />
                </button>
                {treatmentDropdownOpen && (
                  <div className="absolute z-30 left-0 right-0 lg:left-0 lg:right-auto mt-1 bg-white border rounded-lg shadow-lg max-h-48 overflow-y-auto">
                    <ul>
                      {treatmentOptions.map((treatment) => (
                        <li
                          key={treatment}
                          className={`px-4 py-3 text-xs hover:bg-gray-100 cursor-pointer border-b border-gray-50 last:border-b-0 ${
                            selectedTreatment === treatment ? 'bg-blue-50 text-secondary2' : ''
                          }`}
                          onClick={() => handleTreatmentChange(treatment)}
                        >
                          <div className="flex items-center justify-between">
                            <span>{treatment}</span>
                            {selectedTreatment === treatment && (
                              <span className="text-secondary2 font-bold">✓</span>
                            )}
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>

            {/* Second row on mobile */}
            <div className="grid grid-cols-1 xs:grid-cols-2 lg:flex gap-2 lg:gap-3">
              
              {/* Status Filter */}
              <div className="relative" ref={statusRef}>
                <button
                  onClick={() => setStatusDropdownOpen(!statusDropdownOpen)}
                  className={`w-full bg-white text-xs border flex items-center justify-center lg:justify-start gap-2 rounded-xl px-3 py-2.5 transition-colors min-h-[38px] ${
                    selectedStatus !== 'All Status'
                      ? 'text-secondary2 border-secondary2 bg-blue-50'
                      : 'text-textsecondary hover:bg-gray-50'
                  }`}
                >
                  <img src={filterIcon} alt="filterIcon" className="flex-shrink-0 w-3 h-3" />
                  <span className="truncate flex-1 text-center lg:text-left">{selectedStatus}</span>
                  <img src={arrowDown} alt="arrowDown" className="flex-shrink-0 w-3 h-3" />
                </button>
                {statusDropdownOpen && (
                  <div className="absolute z-30 left-0 right-0 lg:left-0 lg:right-auto mt-1 bg-white border rounded-lg shadow-lg max-h-48 overflow-y-auto">
                    <ul>
                      {statusOptions.map((status) => (
                        <li
                          key={status}
                          className={`px-4 py-3 text-xs hover:bg-gray-100 cursor-pointer border-b border-gray-50 last:border-b-0 ${
                            selectedStatus === status ? 'bg-blue-50 text-secondary2' : ''
                          }`}
                          onClick={() => handleStatusChange(status)}
                        >
                          <div className="flex items-center justify-between">
                            <span>{status}</span>
                            {selectedStatus === status && (
                              <span className="text-secondary2 font-bold">✓</span>
                            )}
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              {/* Clear Filters Button */}
              {getActiveFilterCount() > 0 && (
                <div className="flex items-center justify-center xs:justify-start">
                  <button
                    onClick={clearAllFilters}
                    className="text-xs text-red-600 hover:text-red-800 px-3 py-2 hover:bg-red-50 rounded-xl transition-colors whitespace-nowrap border border-red-200 hover:border-red-300"
                  >
                    Clear All ({getActiveFilterCount()})
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Search and Add Section */}
          <div className="flex flex-col sm:flex-row gap-3 lg:min-w-0 lg:flex-shrink-0">
            
            {/* Search Input */}
            <div className="relative w-full sm:flex-1 lg:w-64">
              <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400">
                <img src={searchIcon} alt="searchIcon" className="w-4 h-4" />
              </span>
              <input
                type="text"
                placeholder="Search pets, owners, or ID"
                value={searchQuery}
                onChange={(e) => handleSearchChange(e.target.value)}
                className="pl-10 pr-10 w-full py-2.5 rounded-xl focus:outline-none focus:ring-1 focus:ring-secondary2 text-xs border focus:border-secondary2 min-h-[38px]"
              />
              {searchQuery && (
                <button
                  onClick={() => handleSearchChange('')}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 text-lg leading-none"
                >
                  ×
                </button>
              )}
            </div>

            {/* Add Patient Button */}
            <button
              className="bg-buttonPrimary hover:bg-buttonPrimary text-white flex items-center justify-center px-4 py-2.5 rounded-xl text-xs transition w-full sm:w-auto whitespace-nowrap min-h-[38px] font-medium"
              onClick={onAdd}
            >
              <img src={plusIcon} alt="plusIcon" className="mr-2 w-3 h-3 flex-shrink-0" />
              <span>Add Patient</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PetListSortFilterSearchAdd;