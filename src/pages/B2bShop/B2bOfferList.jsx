import React, { useEffect, useState } from 'react';
import { apiDELETE, apiGET } from '../../utils/apiHelper';
import {
    FaEye,
    FaTrash,
    FaEdit,
    FaChevronDown,
    FaSortAlphaDown,
    FaSortAlphaUp,
    FaSortNumericDown,
    FaSortNumericUp,
    FaFire,
    FaStar,
    FaClock
} from 'react-icons/fa';
import { MagnifyingGlassIcon } from '@heroicons/react/24/outline';
import { useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';
import { Switch } from '@mui/material';
import { useSelector } from 'react-redux';

const B2bOfferList = () => {
    const [offerList, setOfferList] = useState([]);
    const [filteredOfferList, setFilteredOfferList] = useState([]);
    const [searchName, setSearchName] = useState('');
    const [selectedFirstLevelFilter, setSelectedFirstLevelFilter] = useState('');
    const [selectedSecondLevelFilter, setSelectedSecondLevelFilter] = useState('');
    const [selectedCategories, setSelectedCategories] = useState([]);
    const [selectedQuickFilter, setSelectedQuickFilter] = useState('');
    // Removed viewMode state since we're using list view as default
    const [isFirstLevelDropdownOpen, setIsFirstLevelDropdownOpen] = useState(false);
    const [isSecondLevelDropdownOpen, setIsSecondLevelDropdownOpen] = useState(false);
    const [isCategoryDropdownOpen, setIsCategoryDropdownOpen] = useState(false);
    const [isSortDropdownOpen, setIsSortDropdownOpen] = useState(false);
    const [sortBy, setSortBy] = useState('');
    const [sortOrder, setSortOrder] = useState('asc');
    const [totalPage, setTotalPage] = useState(1);
    const [currentPage, setCurrentPage] = useState(1);
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();
    const { user } = useSelector((state) => state.auth);

    // Client's exact filter specifications
    const FIRST_LEVEL_FILTERS = [
        { id: 'clinic', label: 'Clinic' },
        { id: 'personal', label: 'Personal' }
    ];

    const SECOND_LEVEL_FILTERS = [
        { id: 'equipment', label: 'Equipment' },
        { id: 'product', label: 'Product' },
        { id: 'services', label: 'Services' }
    ];

    // Quick filter options
    const QUICK_FILTERS = [
        { id: 'trending', label: 'Trending', icon: <FaFire className="text-red-500" /> },
        { id: 'new', label: 'New Arrivals', icon: <FaStar className="text-yellow-500" /> },
        { id: 'best_deals', label: 'Best Deals', icon: '💰' },
        { id: 'ending_soon', label: 'Ending Soon', icon: <FaClock className="text-orange-500" /> }
    ];

    // Client's exact category specifications with valid combinations
    const CATEGORIES = {
        'insurances': {
            label: 'Insurances',
            validCombinations: [
                { first: 'personal', second: 'services' },
                { first: 'clinic', second: 'services' }
            ]
        },
        'medicines': {
            label: 'Medicines',
            validCombinations: [
                { first: 'clinic', second: 'product' }
            ]
        },
        'supplements': {
            label: 'Supplements',
            validCombinations: [
                { first: 'clinic', second: 'product' }
            ]
        },
        'consumables': {
            label: 'Consumables',
            validCombinations: [
                { first: 'clinic', second: 'product' },
                { first: 'personal', second: 'product' }
            ]
        },
        'labor_devices_equipments': {
            label: 'Labor Devices Equipments',
            validCombinations: [
                { first: 'clinic', second: 'equipment' }
            ]
        },
        'education': {
            label: 'Education',
            validCombinations: [
                { first: 'personal', second: 'services' },
                { first: 'personal', second: 'product' },
                { first: 'clinic', second: 'product' },
                { first: 'clinic', second: 'services' }
            ]
        },
        'imaging_diagnostics': {
            label: 'Imaging Diagnostics',
            validCombinations: [
                { first: 'clinic', second: 'equipment' }
            ]
        },
        'surgery': {
            label: 'Surgery',
            validCombinations: [
                { first: 'clinic', second: 'equipment' },
                { first: 'clinic', second: 'product' }
            ]
        },
        'clinic_clothing': {
            label: 'Clinic Clothing',
            validCombinations: [
                { first: 'personal', second: 'equipment' }
            ]
        }
    };

    // Client's exact sorting specifications: price </>, name A/Z
    const SORT_OPTIONS = [
        { id: 'price_asc', label: 'Price: Low to High', field: 'price', order: 'asc', icon: <FaSortNumericDown /> },
        { id: 'price_desc', label: 'Price: High to Low', field: 'price', order: 'desc', icon: <FaSortNumericUp /> },
        { id: 'name_asc', label: 'Name: A to Z', field: 'name', order: 'asc', icon: <FaSortAlphaDown /> },
        { id: 'name_desc', label: 'Name: Z to A', field: 'name', order: 'desc', icon: <FaSortAlphaUp /> }
    ];

    // Get available categories based on current filter selections
    const getAvailableCategories = () => {
        if (!selectedFirstLevelFilter && !selectedSecondLevelFilter) {
            return Object.keys(CATEGORIES);
        }
        return Object.keys(CATEGORIES).filter(categoryId => {
            const category = CATEGORIES[categoryId];
            return category.validCombinations.some(combo => {
                const firstLevelMatch = !selectedFirstLevelFilter || combo.first === selectedFirstLevelFilter;
                const secondLevelMatch = !selectedSecondLevelFilter || combo.second === selectedSecondLevelFilter;
                return firstLevelMatch && secondLevelMatch;
            });
        });
    };

    const handleClick = () => {
        navigate('/superadmin-add-b2b-offer');
    };

    const handleFirstLevelFilterChange = (filterId) => {
        setSelectedFirstLevelFilter(filterId);
        if (filterId !== selectedFirstLevelFilter) {
            setSelectedSecondLevelFilter('');
            const availableCategories = getAvailableCategories();
            setSelectedCategories(prev => prev.filter(cat => availableCategories.includes(cat)));
        }
        setCurrentPage(1);
    };

    const handleSecondLevelFilterChange = (filterId) => {
        setSelectedSecondLevelFilter(filterId);
        const availableCategories = getAvailableCategories();
        setSelectedCategories(prev => prev.filter(cat => availableCategories.includes(cat)));
        setCurrentPage(1);
    };

    const handleCategoryToggle = (categoryId) => {
        setSelectedCategories(prev =>
            prev.includes(categoryId)
                ? prev.filter(c => c !== categoryId)
                : [...prev, categoryId]
        );
        setCurrentPage(1);
    };

    const handleQuickFilterChange = (quickFilterId) => {
        setSelectedQuickFilter(selectedQuickFilter === quickFilterId ? '' : quickFilterId);
        setCurrentPage(1);
    };

    const handleSortChange = (sortOption) => {
        setSortBy(sortOption.field);
        setSortOrder(sortOption.order);
        setCurrentPage(1);
    };

    // Simplified sorting function based on client specs: price and name only
    const sortOffers = (offers, sortField, order) => {
        if (!sortField) return offers;

        return [...offers].sort((a, b) => {
            let valueA, valueB;

            if (sortField === 'price') {
                valueA = parseFloat(a.display_price?.replace(/[^0-9.-]+/g, "") || 0);
                valueB = parseFloat(b.display_price?.replace(/[^0-9.-]+/g, "") || 0);
            } else if (sortField === 'name') {
                valueA = (a.product_name || '').toLowerCase();
                valueB = (b.product_name || '').toLowerCase();
            }

            if (order === 'asc') {
                return valueA < valueB ? -1 : valueA > valueB ? 1 : 0;
            } else {
                return valueA > valueB ? -1 : valueA < valueB ? 1 : 0;
            }
        });
    };

    const clearAllFilters = () => {
        setSelectedFirstLevelFilter('');
        setSelectedSecondLevelFilter('');
        setSelectedCategories([]);
        setSelectedQuickFilter('');
        setSearchName('');
        setSortBy('');
        setSortOrder('asc');
        setCurrentPage(1);
    };

    const getFileDetails = async () => {
        setLoading(true);
        try {
            let filter = {};
            if (searchName) filter.search = searchName;
            if (selectedFirstLevelFilter) filter.firstLevel = selectedFirstLevelFilter;
            if (selectedSecondLevelFilter) filter.secondLevel = selectedSecondLevelFilter;
            if (selectedCategories.length > 0) filter.categories = selectedCategories;
            if (selectedQuickFilter) filter.quickFilter = selectedQuickFilter;

            const filterString = Object.keys(filter).length > 0 ? JSON.stringify(filter) : '{}';

            const response = await apiGET(`/shop/get-all-offers?page=${currentPage}&limit=10&filter=${filterString}`);
            console.log("Response:", response);
            if (response.status === 200) {
                const offers = response?.data?.data?.data || [];
                setOfferList(offers);
                setTotalPage(response?.data?.data?.totalPages || 1);
            }
        } catch (error) {
            console.error("Error fetching file details:", error.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        const sorted = sortOffers(offerList, sortBy, sortOrder);
        setFilteredOfferList(sorted);
    }, [offerList, sortBy, sortOrder]);

    const onHandleChangeStatus = async (id, status) => {
        try {
            const response = await apiGET(`/b2b-shop/aciveInactive-b2b?id=${id}&status=${status}`);
            if (response.status === 200) {
                getFileDetails();
                Swal.fire('Info!', 'The offer has been updated.', 'success');
            } else {
                Swal.fire('Error', 'Unexpected response from server.', 'error');
            }
        } catch (error) {
            console.error("Error updating offer:", error?.message || error);
            Swal.fire('Error', error?.message || 'Something went wrong', 'error');
        }
    };

    const onHandleDelete = async (offer) => {
        const confirmResult = await Swal.fire({
            title: 'Are you sure?',
            text: "This offer will be permanently deleted!",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#d33',
            cancelButtonColor: '#3085d6',
            confirmButtonText: 'Yes, delete it!',
            cancelButtonText: 'Cancel',
        });
        if (!confirmResult.isConfirmed) return;
        try {
            const response = await apiDELETE(`/b2b-shop/delete-product/${offer?._id}`);
            if (response.status === 200) {
                getFileDetails();
                Swal.fire('Deleted!', 'The offer has been deleted.', 'success');
            } else {
                Swal.fire('Error', 'Unexpected response from server.', 'error');
            }
        } catch (error) {
            console.error("Error deleting offer:", error?.message || error);
            Swal.fire('Error', error?.message || 'Something went wrong', 'error');
        }
    };

    useEffect(() => {
        getFileDetails();
    }, [searchName, selectedFirstLevelFilter, selectedSecondLevelFilter, selectedCategories, selectedQuickFilter, currentPage]);

    const renderPageNumbers = () => {
        const pages = [];
        const start = Math.max(currentPage - 2, 1);
        const end = Math.min(currentPage + 2, totalPage);
        for (let i = start; i <= end; i++) {
            pages.push(
                <button
                    key={i}
                    onClick={() => setCurrentPage(i)}
                    className={`px-3 py-1 rounded ${currentPage === i ? 'bg-secondary2 text-white' : 'bg-gray-100 hover:bg-gray-200'}`}
                >
                    {i}
                </button>
            );
        }
        return pages;
    };

    // List Card Component (only keeping this one since we removed grid view)
    const ListOfferCard = ({ offer }) => (
        <div className="flex flex-col sm:flex-row sm:items-center justify-between rounded-2xl shadow-md border bg-white p-4 hover:shadow-lg transition-all">
            <div className='flex flex-col sm:flex-row sm:space-x-4 space-y-4 sm:space-y-0'>
                <img
                    src={offer?.aw_image_url}
                    className="w-full sm:w-20 h-48 sm:h-20 object-cover rounded-md mx-auto sm:mx-0"
                    onError={(e) => {
                        e.target.src = 'https://via.placeholder.com/80x80?text=No+Image';
                    }}
                />
                <div className="flex flex-col w-full gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                        {user?.role === 'superadmin' &&
                            <span className={`text-xs font-semibold px-2 py-1 rounded-full ${offer?.isActive ? 'bg-green-100 text-green-600' : 'bg-gray-200 text-gray-600'}`}>
                                {offer?.isActive ? 'Active' : 'Inactive'}
                            </span>
                        }
                        {(user?.role === 'admin' || user?.role === 'vet') &&
                            <span className={`text-xs font-semibold px-2 py-1 rounded-full ${offer?.isActive ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-500'}`}>
                                {offer?.isActive ? 'Available' : 'Unavailable'}
                            </span>
                        }
                        <span className="text-sm font-medium text-gray-700">{offer?.brand_name}</span>
                        {offer?.['Offer Categories'] && (
                            <span className="text-xs font-semibold px-2 py-1 rounded-full bg-secondary2 text-white">
                                {offer['Offer Categories'].split(',')[0].trim()}
                            </span>
                        )}
                    </div>
                    <div>
                        <h3 className="font-semibold text-lg text-gray-800">
                            {offer?.product_name?.split('-')[0]?.trim()}
                            {offer?.product_name?.includes('-') && (
                                <span className="block text-sm font-normal text-gray-500 mt-1">
                                    {offer.product_name.split('-').slice(1).join('-').trim()}
                                </span>
                            )}
                        </h3>
                        <div className='my-4'>
                            Price :
                            <span className='text-xl sm:text-2xl px-2 sm:px-4 py-1 sm:py-2 rounded relative overflow-hidden'>
                                <span className='absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-green-300/80 via-green-200/50 to-green-100/0'></span>
                                <span className='relative z-10'>{offer?.display_price}</span>
                            </span>
                        </div>
                        <div className='text-sm font-bold'>{offer?.promotional_text}</div>
                    </div>
                    {offer?.['Offer Categories'] && (
                        <div className="flex flex-wrap gap-1 mt-1">
                            {offer['Offer Categories'].split(',').map((category, index) => (
                                <span key={index} className="text-xs px-2 py-1 bg-gray-100 rounded-full">
                                    {category.trim()}
                                </span>
                            ))}
                        </div>
                    )}
                </div>
            </div>
            <div className="flex flex-row sm:flex-col items-center sm:items-end justify-between sm:justify-between h-full mt-4 sm:mt-0 sm:ml-4 sm:min-w-[120px]">
                <div className="flex flex-row sm:flex-col gap-2">
                    {user?.role === 'superadmin' && (
                        <div className="flex items-center gap-2">
                            <Switch
                                checked={offer?.isActive}
                                onChange={(e) => { onHandleChangeStatus(offer?._id, e.target.checked) }}
                                inputProps={{ 'aria-label': 'controlled' }}
                            />
                            <button
                                className="p-2 rounded-full bg-gray-100 hover:bg-red-100 text-red-600"
                                onClick={() => onHandleDelete(offer)}
                            >
                                <FaTrash />
                            </button>
                        </div>
                    )}
                    {offer?.isActive &&
                        <button
                            onClick={() => window.open(offer?.merchant_deep_link)}
                            className="bg-secondary2 hover:bg-secondary2/90 text-white px-3 py-1 rounded text-sm transition-colors"
                        >
                            Get Offer
                        </button>
                    }
                </div>
            </div>
        </div>
    );

    const availableCategories = getAvailableCategories();

    return (
        <div className="p-3 sm:p-6 grid gap-4 sm:gap-6 bg-gray-50 min-h-screen">
            <div className="flex flex-col lg:flex-row justify-between items-start gap-4">
                {/* Removed the view mode toggle buttons section */}
                <div className="flex items-center gap-3">
                    {user?.role === 'superadmin' && (
                        <button
                            onClick={handleClick}
                            className='bg-secondary2 hover:bg-secondary2/90 transition-colors duration-300 py-2 px-6 rounded-full text-white text-sm flex items-center gap-2 shadow-md w-full sm:w-auto justify-center lg:flex-shrink-0'
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
                            </svg>
                            Add Vet Offer
                        </button>
                    )}
                </div>
            </div>

            {/* Filter Section */}
            <div className="bg-white rounded-2xl p-4 shadow-sm border">
                <div className="flex flex-col lg:flex-row gap-4 items-start">
                    <div className="flex flex-col sm:flex-row gap-3 w-full">
                        <div className="flex items-center w-full sm:max-w-md bg-gray-50 border border-gray-200 rounded-full px-4 py-2 
                                shadow-sm focus-within:border-teal-500 focus-within:ring-2 focus-within:ring-teal-500">
                            <MagnifyingGlassIcon className="h-5 w-5 text-gray-400" />
                            <input
                                type="text"
                                placeholder="Search vet offers"
                                className="ml-2 w-full outline-none text-sm placeholder-gray-400 bg-transparent"
                                value={searchName}
                                onChange={(e) => setSearchName(e.target.value)}
                            />
                        </div>


                        {/* First Level Filter */}
                        <div className="relative">
                            <button
                                onClick={() => setIsFirstLevelDropdownOpen(!isFirstLevelDropdownOpen)}
                                className="flex items-center justify-between w-full sm:w-32 bg-gray-50 border border-gray-200 rounded-full px-4 py-2 text-sm hover:bg-gray-100 transition-colors"
                            >
                                <span className={selectedFirstLevelFilter ? 'text-gray-900' : 'text-gray-500'}>
                                    {selectedFirstLevelFilter
                                        ? FIRST_LEVEL_FILTERS.find(f => f.id === selectedFirstLevelFilter)?.label
                                        : 'Type'
                                    }
                                </span>
                                <FaChevronDown className={`h-4 w-4 text-gray-400 transition-transform ${isFirstLevelDropdownOpen ? 'rotate-180' : ''}`} />
                            </button>
                            {isFirstLevelDropdownOpen && (
                                <div className="absolute z-50 w-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg">
                                    <button
                                        onClick={() => {
                                            handleFirstLevelFilterChange('');
                                            setIsFirstLevelDropdownOpen(false);
                                        }}
                                        className="w-full text-left px-4 py-2 text-sm hover:bg-gray-50 border-b border-gray-100"
                                    >
                                        All Types
                                    </button>
                                    {FIRST_LEVEL_FILTERS.map((filter) => (
                                        <button
                                            key={filter.id}
                                            onClick={() => {
                                                handleFirstLevelFilterChange(filter.id);
                                                setIsFirstLevelDropdownOpen(false);
                                            }}
                                            className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-50 ${selectedFirstLevelFilter === filter.id ? 'text-secondary2 font-medium bg-blue-50' : 'text-gray-700'
                                                }`}
                                        >
                                            {filter.label}
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* Second Level Filter */}
                        <div className="relative">
                            <button
                                onClick={() => setIsSecondLevelDropdownOpen(!isSecondLevelDropdownOpen)}
                                className="flex items-center justify-between w-full sm:w-36 bg-gray-50 border border-gray-200 rounded-full px-4 py-2 text-sm hover:bg-gray-100 transition-colors"
                            >
                                <span className={selectedSecondLevelFilter ? 'text-gray-900' : 'text-gray-500'}>
                                    {selectedSecondLevelFilter
                                        ? SECOND_LEVEL_FILTERS.find(f => f.id === selectedSecondLevelFilter)?.label
                                        : 'Section'
                                    }
                                </span>
                                <FaChevronDown className={`h-4 w-4 text-gray-400 transition-transform ${isSecondLevelDropdownOpen ? 'rotate-180' : ''}`} />
                            </button>
                            {isSecondLevelDropdownOpen && (
                                <div className="absolute z-50 w-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg">
                                    <button
                                        onClick={() => {
                                            handleSecondLevelFilterChange('');
                                            setIsSecondLevelDropdownOpen(false);
                                        }}
                                        className="w-full text-left px-4 py-2 text-sm hover:bg-gray-50 border-b border-gray-100"
                                    >
                                        All Section
                                    </button>
                                    {SECOND_LEVEL_FILTERS.map((filter) => (
                                        <button
                                            key={filter.id}
                                            onClick={() => {
                                                handleSecondLevelFilterChange(filter.id);
                                                setIsSecondLevelDropdownOpen(false);
                                            }}
                                            className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-50 ${selectedSecondLevelFilter === filter.id ? 'text-secondary2 font-medium bg-blue-50' : 'text-gray-700'
                                                }`}
                                        >
                                            {filter.label}
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* Categories Filter */}
                        <div className="relative">
                            <button
                                onClick={() => setIsCategoryDropdownOpen(!isCategoryDropdownOpen)}
                                className="flex items-center justify-between w-full sm:w-44 bg-gray-50 border border-gray-200 rounded-full px-4 py-2 text-sm hover:bg-gray-100 transition-colors"
                            >
                                <span className={selectedCategories.length > 0 ? 'text-gray-900' : 'text-gray-500'}>
                                    {selectedCategories.length > 0
                                        ? `Categories (${selectedCategories.length})`
                                        : 'Categories'
                                    }
                                </span>
                                <FaChevronDown className={`h-4 w-4 text-gray-400 transition-transform ${isCategoryDropdownOpen ? 'rotate-180' : ''}`} />
                            </button>
                            {isCategoryDropdownOpen && (
                                <div className="absolute z-50 w-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg max-h-60 overflow-y-auto">
                                    <button
                                        onClick={() => setSelectedCategories([])}
                                        className="w-full text-left px-4 py-2 text-sm hover:bg-gray-50 border-b border-gray-100 text-red-500 font-medium"
                                    >
                                        Clear All Categories
                                    </button>

                                    {availableCategories.map((categoryId) => (
                                        <label
                                            key={categoryId}
                                            className="flex items-center w-full px-4 py-2 text-sm hover:bg-gray-50 cursor-pointer"
                                        >
                                            <input
                                                type="checkbox"
                                                checked={selectedCategories.includes(categoryId)}
                                                onChange={() => handleCategoryToggle(categoryId)}
                                                className="mr-2 text-secondary2 focus:ring-secondary2"
                                            />
                                            <span className={selectedCategories.includes(categoryId) ? 'text-secondary2 font-medium' : 'text-gray-700'}>
                                                {CATEGORIES[categoryId].label}
                                            </span>
                                        </label>
                                    ))}

                                    {availableCategories.length === 0 && (
                                        <div className="px-4 py-2 text-sm text-gray-500 italic">
                                            No specialists available for current selection
                                        </div>
                                    )}
                                </div>
                            )}
                        </div>

                        {/* Sorting Dropdown */}
                        <div className="relative">
                            <button
                                onClick={() => setIsSortDropdownOpen(!isSortDropdownOpen)}
                                className="flex items-center justify-between w-full sm:w-48 bg-gray-50 border border-gray-200 rounded-full px-4 py-2 text-sm hover:bg-gray-100 transition-colors"
                            >
                                <span className={sortBy ? 'text-gray-900' : 'text-gray-500'}>
                                    {sortBy
                                        ? SORT_OPTIONS.find(opt => opt.field === sortBy && opt.order === sortOrder)?.label
                                        : 'Sort By'
                                    }
                                </span>
                                <FaChevronDown className={`h-4 w-4 text-gray-400 transition-transform ${isSortDropdownOpen ? 'rotate-180' : ''}`} />
                            </button>
                            {isSortDropdownOpen && (
                                <div className="absolute z-50 w-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg">
                                    <button
                                        onClick={() => {
                                            setSortBy('');
                                            setSortOrder('asc');
                                            setIsSortDropdownOpen(false);
                                        }}
                                        className="w-full text-left px-4 py-2 text-sm hover:bg-gray-50 border-b border-gray-100"
                                    >
                                        Default Order
                                    </button>
                                    {SORT_OPTIONS.map((option) => (
                                        <button
                                            key={option.id}
                                            onClick={() => {
                                                handleSortChange(option);
                                                setIsSortDropdownOpen(false);
                                            }}
                                            className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-50 flex items-center gap-2 ${sortBy === option.field && sortOrder === option.order ? 'text-secondary2 font-medium bg-blue-50' : 'text-gray-700'
                                                }`}
                                        >
                                            {option.icon}
                                            {option.label}
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* Clear All Filters Button */}
                        {(selectedFirstLevelFilter || selectedSecondLevelFilter || selectedCategories.length > 0 || selectedQuickFilter || searchName || sortBy) && (
                            <button
                                onClick={clearAllFilters}
                                className="px-4 py-2 text-sm text-gray-600 bg-gray-100 hover:bg-gray-200 rounded-full transition-colors whitespace-nowrap"
                            >
                                Clear All
                            </button>
                        )}
                    </div>
                </div>

                {/* Active Filters Display */}
                {(selectedFirstLevelFilter || selectedSecondLevelFilter || selectedCategories.length > 0 || selectedQuickFilter || searchName || sortBy) && (
                    <div className="flex flex-wrap gap-2 items-center mt-4 pt-4 border-t border-gray-100">
                        <span className="text-sm text-gray-600 font-medium">Active filters:</span>
                        {searchName && (
                            <span className="inline-flex items-center gap-1 px-3 py-1 bg-secondary2 text-white text-xs rounded-full">
                                Search: "{searchName.length > 15 ? searchName.substring(0, 15) + '...' : searchName}"
                                <button onClick={() => setSearchName('')} className="ml-1 hover:text-gray-200">×</button>
                            </span>
                        )}
                        {selectedQuickFilter && (
                            <span className="inline-flex items-center gap-1 px-3 py-1 bg-secondary2 text-white text-xs rounded-full">
                                {QUICK_FILTERS.find(f => f.id === selectedQuickFilter)?.label}
                                <button onClick={() => setSelectedQuickFilter('')} className="ml-1 hover:text-gray-200">×</button>
                            </span>
                        )}
                        {selectedFirstLevelFilter && (
                            <span className="inline-flex items-center gap-1 px-3 py-1 bg-secondary2 text-white text-xs rounded-full">
                                {FIRST_LEVEL_FILTERS.find(f => f.id === selectedFirstLevelFilter)?.label}
                                <button onClick={() => handleFirstLevelFilterChange('')} className="ml-1 hover:text-gray-200">×</button>
                            </span>
                        )}
                        {selectedSecondLevelFilter && (
                            <span className="inline-flex items-center gap-1 px-3 py-1 bg-secondary2 text-white text-xs rounded-full">
                                {SECOND_LEVEL_FILTERS.find(f => f.id === selectedSecondLevelFilter)?.label}
                                <button onClick={() => handleSecondLevelFilterChange('')} className="ml-1 hover:text-gray-200">×</button>
                            </span>
                        )}
                        {selectedCategories.map(category => (
                            <span key={category} className="inline-flex items-center gap-1 px-3 py-1 bg-secondary2 text-white text-xs rounded-full">
                                {CATEGORIES[category]?.label}
                                <button onClick={() => handleCategoryToggle(category)} className="ml-1 hover:text-gray-200">×</button>
                            </span>
                        ))}
                        {sortBy && (
                            <span className="inline-flex items-center gap-1 px-3 py-1 bg-secondary2 text-white text-xs rounded-full">
                                Sort: {SORT_OPTIONS.find(opt => opt.field === sortBy && opt.order === sortOrder)?.label}
                                <button onClick={() => { setSortBy(''); setSortOrder('asc'); }} className="ml-1 hover:text-gray-200">×</button>
                            </span>
                        )}
                    </div>
                )}
            </div>

            {/* Loader, No Offers, or Offer List */}
            {loading ? (
                <div className="flex justify-center items-center py-20">
                    <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-secondary2"></div>
                </div>
            ) : filteredOfferList.length === 0 ? (
                <div className="text-center py-20 bg-white rounded-2xl">
                    <div className="text-gray-400 mb-4">
                        <svg className="w-16 h-16 mx-auto mb-4" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M9 12a1 1 0 102 0V8a1 1 0 10-2 0v4zm1-7a1 1 0 100-2 1 1 0 000 2z" />
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM2 10a8 8 0 1116 0 8 8 0 01-16 0z" clipRule="evenodd" />
                        </svg>
                    </div>
                    <h3 className="text-lg font-medium text-gray-900 mb-2">No offers found</h3>
                    <p className="text-gray-500">
                        {selectedFirstLevelFilter || selectedSecondLevelFilter || selectedCategories.length > 0 || selectedQuickFilter || searchName
                            ? 'Try adjusting your filters or search terms.'
                            : 'No vet offers are currently available.'
                        }
                    </p>
                </div>
            ) : (
                <div className="space-y-4">
                    {filteredOfferList.map((offer) => (
                        <ListOfferCard key={offer?._id} offer={offer} />
                    ))}
                </div>
            )}

            {/* Results Count and Pagination - Moved to bottom */}
            {filteredOfferList?.length > 0 && (
                <div className="flex flex-col items-center gap-4">
                    {/* Results Count */}
                    <div className="text-sm text-gray-600">
                        Showing {Math.min(10, filteredOfferList.length)} of {totalPage * 10} offers
                    </div>

                    {/* Pagination */}
                    <div className="flex justify-center gap-2 flex-wrap">
                        <button
                            onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                            disabled={currentPage === 1}
                            className="px-4 py-2 rounded-lg bg-white border border-gray-200 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed text-sm font-medium"
                        >
                            Previous
                        </button>
                        {renderPageNumbers()}
                        <button
                            onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPage))}
                            disabled={currentPage === totalPage}
                            className="px-4 py-2 rounded-lg bg-white border border-gray-200 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed text-sm font-medium"
                        >
                            Next
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default B2bOfferList;
