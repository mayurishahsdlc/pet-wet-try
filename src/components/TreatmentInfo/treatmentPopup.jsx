import React, { useState, useEffect, useCallback, useRef } from 'react';
import { toast } from 'react-toastify';
// import {
//   XIcon,
//   ChevronDownIcon,
//   CheckIcon,
//   PlusIcon,
// } from '@heroicons/react/solid';

const TreatmentPopup = ({
  data,
  onClose,
  onSelect,
  value,
  placeholder = 'Select Medicine',
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [displayData, setDisplayData] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [selected, setSelected] = useState(value || []);
  const [newMedicine, setNewMedicine] = useState({
    name: '',
    type: '',
    customType: '',
    quantity: '',
    customField: '',
    customValue: '',
    customMedicineName: '',
  });
  // const [showCustomField, setShowCustomField] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [showCustomMedicineInput, setShowCustomMedicineInput] = useState(false);
  const [showCustomTypeInput, setShowCustomTypeInput] = useState(false);
  const dropdownRef = useRef(null);
  const inputRef = useRef(null);
  const pageSize = 20;

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target) &&
        inputRef.current &&
        !inputRef.current.contains(event.target)
      ) {
        setIsDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const filterData = useCallback(
    (query) => {
      return data.filter((item) => {
        const itemValue = typeof item === 'string' ? item : item.label;
        return itemValue.toLowerCase().includes(query.toLowerCase());
      });
    },
    [data],
  );

  // const handleSearch = (e) => {
  //   setSearchQuery(e.target.value);
  //   setCurrentPage(1);
  // };

  useEffect(() => {
    const filtered = filterData(searchQuery);
    setHasMore(filtered.length > currentPage * pageSize);
    setDisplayData(filtered.slice(0, currentPage * pageSize));
  }, [searchQuery, currentPage, filterData]);

  const handleEndReached = () => {
    if (!isLoading && hasMore) {
      setIsLoading(true);
      setCurrentPage((prevPage) => prevPage + 1);
    }
  };

  const handleSelect = (item) => {
    if (item === 'other') {
      setShowCustomMedicineInput(true);
      setNewMedicine((prev) => ({
        ...prev,
        name: 'Other',
      }));
    } else {
      setShowCustomMedicineInput(false);
      setNewMedicine((prev) => ({
        ...prev,
        name: typeof item === 'string' ? item : item.label,
        customMedicineName: '',
      }));
    }
    setIsDropdownOpen(false);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewMedicine((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleTypeChange = (e) => {
    const { value } = e.target;
    setNewMedicine((prev) => ({
      ...prev,
      type: value,
      customType: value === 'Other' ? '' : prev.customType, // Reset customType if not "Other"
    }));
    setShowCustomTypeInput(value === 'Other');
  };

  const handleAddMedicine = () => {
    if (newMedicine.name && newMedicine.type && newMedicine.quantity) {
      if (newMedicine.type === 'Other' && !newMedicine.customType) {
        toast.warn('Please specify the custom type');
        return;
      }

      if (newMedicine.name === 'Other' && !newMedicine.customMedicineName) {
        toast.warn('Please specify the custom medicine name');
        return;
      }

      const medicineToAdd = {
        name:
          newMedicine.name === 'Other'
            ? newMedicine.customMedicineName
            : newMedicine.name,
        type:
          newMedicine.type === 'Other'
            ? newMedicine.customType
            : newMedicine.type,
        quantity: newMedicine.quantity,
        ...(newMedicine.customField && {
          [newMedicine.customField]: newMedicine.customValue,
        }),
        ...(newMedicine.name === 'Other' && { isCustom: true }),
        ...(newMedicine.type === 'Other' && { isCustomType: true }),
      };

      const updatedMedicines = [...selected, medicineToAdd];
      setSelected(updatedMedicines);
      onSelect(updatedMedicines);

      setNewMedicine({
        name: '',
        type: '',
        customType: '',
        quantity: '',
        customField: '',
        customValue: '',
        customMedicineName: '',
      });
      setShowCustomMedicineInput(false);
      setShowCustomTypeInput(false);
    } else {
      toast.warn('Please fill in all required fields!');
    }
  };

  const renderItem = (item) => {
    const itemValue = typeof item === 'string' ? item : item.label;
    const isSelected = newMedicine.name === itemValue;

    return (
      <div
        key={itemValue}
        className={`p-3 cursor-pointer hover:bg-blue-50 transition-colors ${
          isSelected ? 'bg-blue-100' : 'bg-white'
        }`}
        onClick={() => handleSelect(item)}
      >
        <div className="flex justify-between items-center">
          <span className="text-gray-800">{itemValue}</span>
        </div>
      </div>
    );
  };

  const noMatches = searchQuery && filterData(searchQuery).length === 0;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50 backdrop-blur-sm">
      <div className="w-full max-w-md bg-white rounded-xl shadow-xl overflow-hidden">
        <div className="relative p-6">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              viewBox="0 0 20 20"
              fill="currentColor"
            >
              <path
                fillRule="evenodd"
                d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                clipRule="evenodd"
              />
            </svg>
          </button>

          <h2 className="text-xl font-semibold text-gray-800 mb-6">
            Add New Medicine
          </h2>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Medicine Name
              </label>
              <div className="relative">
                <input
                  ref={inputRef}
                  type="text"
                  placeholder={placeholder}
                  value={newMedicine.name}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setNewMedicine((prev) => ({
                      ...prev,
                      name: e.target.value,
                    }));
                    setIsDropdownOpen(true);
                  }}
                  onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className={`absolute right-3 top-3.5 h-5 w-5 text-gray-400 transition-transform ${
                    isDropdownOpen ? 'transform rotate-180' : ''
                  }`}
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fillRule="evenodd"
                    d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
              {isDropdownOpen && (
                <div
                  ref={dropdownRef}
                  className="absolute z-10 w-full mt-1 max-h-60 overflow-y-auto border border-gray-200 rounded-lg bg-white shadow-lg"
                >
                  {displayData.map((item) => renderItem(item))}
                  {noMatches && (
                    <div
                      className="p-3 cursor-pointer hover:bg-blue-50 transition-colors bg-white"
                      onClick={() => handleSelect('other')}
                    >
                      <div className="flex justify-between items-center">
                        <span className="text-gray-800">Other</span>
                      </div>
                    </div>
                  )}
                  {isLoading && (
                    <div className="p-3 text-center text-gray-500">
                      Loading...
                    </div>
                  )}
                  {hasMore && !isLoading && !noMatches && (
                    <button
                      onClick={handleEndReached}
                      className="w-full p-3 text-center text-blue-600 hover:bg-blue-50 transition-colors"
                    >
                      Load More
                    </button>
                  )}
                </div>
              )}
              {showCustomMedicineInput && (
                <div className="mt-2">
                  <input
                    type="text"
                    name="customMedicineName"
                    value={newMedicine.customMedicineName}
                    onChange={handleInputChange}
                    placeholder="Enter Medicine Name"
                    className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Type
              </label>
              <select
                name="type"
                value={newMedicine.type}
                onChange={handleTypeChange}
                className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 appearance-none"
              >
                <option value="">Select Type</option>
                <option value="Syrup">Syrup</option>
                <option value="Pills">Pills</option>
                <option value="Other">Other</option>
              </select>
              {showCustomTypeInput && (
                <div className="mt-2">
                  <input
                    type="text"
                    name="customType"
                    value={newMedicine.customType}
                    onChange={handleInputChange}
                    placeholder="Enter Custom Type"
                    className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Quantity
              </label>
              <input
                type="text"
                name="quantity"
                value={newMedicine.quantity}
                onChange={handleInputChange}
                placeholder="Enter Quantity"
                className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
          </div>

          <div className="mt-6 flex justify-end space-x-3">
            <button
              onClick={onClose}
              className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleAddMedicine}
              className="px-4 py-2 bg-buttonPrimary text-white rounded-lg hover:bg-blue-700 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
            >
              Add Medicine
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TreatmentPopup;
