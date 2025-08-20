import React, { useEffect, useState } from 'react';
import { apiDELETE, apiGET } from '../../utils/apiHelper';
import {
    FaEye,
    FaTrash,
    FaEdit,
    FaChevronDown,
} from 'react-icons/fa';
import { MagnifyingGlassIcon } from '@heroicons/react/24/outline';
import { useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';
import { Switch } from '@mui/material';
import { useSelector } from 'react-redux';

const B2bOfferList = () => {
    const [offerList, setOfferList] = useState([]);
    const [searchName, setSearchName] = useState('');
    const [selectedCategories, setSelectedCategories] = useState([]); // Changed to array for multi-select
    const [selectedFilters, setSelectedFilters] = useState([]);
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const [isFilterDropdownOpen, setIsFilterDropdownOpen] = useState(false);
    const [totalPage, setTotalPage] = useState(1);
    const [currentPage, setCurrentPage] = useState(1);
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();
    const { user } = useSelector((state) => state.auth);

    // Categories with subcategories
    const CATEGORIES = [
        { id: 'Food', label: 'Food', subcategories: [
            'Wet Food', 'Dry Food', 'Barf', 'Treats/Snacks', 'Supplements'
        ]},
        { id: 'Protein', label: 'Protein', subcategories: [
            'Chicken', 'Turkey', 'Beef', 'Pork', 'Lamb', 'Duck', 'Game', 'Horse', 
            'Rabbit', 'Kangaroo', 'Water Buffalo/Buffalo', 'Ostrich', 'Fish', 'Insects', 'Other'
        ]},
        { id: 'Accessories', label: 'Accessories' },
        { id: 'Gadgets', label: 'Gadgets', subcategories: [
            'Pet Gadget', 'User Gadget'
        ]},
        { id: 'Diseases', label: 'Diseases', subcategories: [
            'Dental Disease', 'Ear Infection', 'Obesity', 'Allergies', 'Kidney Disease', 
            'Thyroid Disease', 'Diabetes Mellitus', 'Lower Urinary Tract Disease', 'Arthrosis'
        ]},
        { id: 'Symptoms', label: 'Symptoms', subcategories: [
            'Vomiting', 'Diarrhea', 'Loss of Appetite', 'Coughing', 'Itching', 'Hair Loss', 
            'Increased Thirst/Urination', 'Weight Loss', 'Limping', 'Bad Breath', 'Restlessness'
        ]},
        { id: 'Treatments', label: 'Treatments', subcategories: [
            'Deworming', 'Ectoparasite Treatment', 'Nail Clipping'
        ]},
        { id: 'Fitness Products', label: 'Fitness Products' },
        { id: 'Playing Products', label: 'Playing Products' },
        { id: 'Home & Living', label: 'Home & Living' },
        { id: 'Care Products', label: 'Care Products' },
        { id: 'Insurance', label: 'Insurance' },
        { id: 'Care Services', label: 'Care Services' },
        { id: 'Sitting Services', label: 'Sitting Services' },
    ];

    const FILTER_OPTIONS = [
        { id: 'new', label: 'New' },
        { id: 'sale', label: 'Sale' },
        { id: 'dog', label: 'Dog' },
        { id: 'cat', label: 'Cat' },
        { id: 'otherpets', label: 'Other Pets' },
    ];

    const handleClick = () => {
        navigate('/superadmin-add-b2b-offer');
    };

    // Flatten categories for dropdown
    const getAllCategories = () => {
        const flatCategories = [];
        CATEGORIES.forEach(cat => {
            flatCategories.push({ id: cat.id, label: cat.label, isMain: true });
            if (cat.subcategories) {
                cat.subcategories.forEach(subcat => {
                    flatCategories.push({ id: subcat, label: `  - ${subcat}`, isMain: false });
                });
            }
        });
        return flatCategories;
    };

    // Updated to handle multi-select categories
    const handleCategoryToggle = (categoryId) => {
        setSelectedCategories(prev => 
            prev.includes(categoryId) 
                ? prev.filter(c => c !== categoryId)
                : [...prev, categoryId]
        );
        setCurrentPage(1);
    };

    const handleFilterToggle = (filterId) => {
        setSelectedFilters(prev => 
            prev.includes(filterId) 
                ? prev.filter(f => f !== filterId)
                : [...prev, filterId]
        );
        setCurrentPage(1);
    };

    const clearAllFilters = () => {
        setSelectedCategories([]); // Changed to empty array
        setSelectedFilters([]);
        setSearchName('');
        setCurrentPage(1);
    };

    const getFileDetails = async () => {
        setLoading(true);
        try {
            // Build filter object
            let filter = {};
            if (searchName) filter.search = searchName;
            if (selectedCategories.length > 0) filter.category = selectedCategories; // Send array of selected categories
            if (selectedFilters.length > 0) filter.additionalFilters = selectedFilters;

            const filterString = Object.keys(filter).length > 0 ? JSON.stringify(filter) : '{}';
            
            const response = await apiGET(`/shop/get-all-offers?page=${currentPage}&limit=10&filter=${filterString}`);
            console.log("Response:", response);
            if (response.status === 200) {
                setOfferList(response?.data?.data?.data || []);
                setTotalPage(response?.data?.data?.totalPages || 1);
            }
        } catch (error) {
            console.error("Error fetching file details:", error.message);
        } finally {
            setLoading(false);
        }
    };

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
    }, [searchName, selectedCategories, selectedFilters, currentPage]);

    const renderPageNumbers = () => {
        const pages = [];
        const start = Math.max(currentPage - 2, 1);
        const end = Math.min(currentPage + 2, totalPage);

        for (let i = start; i <= end; i++) {
            pages.push(
                <button
                    key={i}
                    onClick={() => setCurrentPage(i)}
                    className={`px-3 py-1 rounded ${currentPage === i ? 'bg-teal-600 text-white' : 'bg-gray-100 hover:bg-gray-200'}`}
                >
                    {i}
                </button>
            );
        }
        return pages;
    };

    return (
        <div className="p-3 sm:p-6 grid gap-4 sm:gap-6">
            {/* Search, Filters and Add Offer */}
            <div className='flex flex-col lg:flex-row justify-between items-start gap-4'>
                {/* Search and Filter Section */}
                <div className="flex flex-col sm:flex-row gap-3 w-full lg:max-w-4xl">
                    {/* Search Bar */}
                    <div className="flex items-center w-full sm:max-w-md bg-white border border-gray-300 rounded-full px-4 py-2 shadow-sm">
                        <MagnifyingGlassIcon className="h-5 w-5 text-gray-500" />
                        <input
                            type="text"
                            placeholder="Search offers"
                            className="ml-2 w-full outline-none text-sm placeholder-gray-400"
                            value={searchName}
                            onChange={(e) => setSearchName(e.target.value)}
                        />
                    </div>

                    {/* Multi-Select Category Filter Dropdown */}
                    <div className="relative">
                        <button
                            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                            className="flex items-center justify-between w-full sm:w-52 bg-white border border-gray-300 rounded-full px-4 py-2 shadow-sm text-sm hover:bg-gray-50 transition-colors"
                        >
                            <span className={selectedCategories.length > 0 ? 'text-gray-900' : 'text-gray-400'}>
                                {selectedCategories.length > 0 
                                    ? `Categories (${selectedCategories.length})` 
                                    : 'All Categories'
                                }
                            </span>
                            <FaChevronDown className={`h-4 w-4 text-gray-400 transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`} />
                        </button>

                        {isDropdownOpen && (
                            <div className="absolute z-50 w-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg max-h-60 overflow-y-auto">
                                {/* Clear All Categories Button */}
                                <button
                                    onClick={() => setSelectedCategories([])}
                                    className="w-full text-left px-4 py-2 text-sm hover:bg-gray-50 border-b border-gray-100 text-red-500 font-medium"
                                >
                                    Clear All Categories
                                </button>
                                
                                {/* Multi-select Categories with Checkboxes */}
                                {getAllCategories().map((category, index) => (
                                    <label
                                        key={index}
                                        className="flex items-center w-full px-4 py-2 text-sm hover:bg-gray-50 cursor-pointer"
                                    >
                                        <input
                                            type="checkbox"
                                            checked={selectedCategories.includes(category.id)}
                                            onChange={() => handleCategoryToggle(category.id)}
                                            className="mr-2 text-secondary2 focus:ring-secondary2"
                                        />
                                        <span className={`${selectedCategories.includes(category.id) ? 'text-secondary2 font-medium' : 'text-gray-700'} ${category.isMain ? 'font-medium' : ''}`}>
                                            {category.label}
                                        </span>
                                    </label>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Additional Filters Dropdown */}
                    <div className="relative">
                        <button
                            onClick={() => setIsFilterDropdownOpen(!isFilterDropdownOpen)}
                            className="flex items-center justify-between w-full sm:w-40 bg-white border border-gray-300 rounded-full px-4 py-2 shadow-sm text-sm hover:bg-gray-50 transition-colors"
                        >
                            <span className={selectedFilters.length > 0 ? 'text-gray-900' : 'text-gray-400'}>
                                {selectedFilters.length > 0 ? `Filters (${selectedFilters.length})` : 'Filters'}
                            </span>
                            <FaChevronDown className={`h-4 w-4 text-gray-400 transition-transform ${isFilterDropdownOpen ? 'rotate-180' : ''}`} />
                        </button>

                        {isFilterDropdownOpen && (
                            <div className="absolute z-50 w-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg">
                                {FILTER_OPTIONS.map((filter, index) => (
                                    <label
                                        key={index}
                                        className="flex items-center w-full px-4 py-2 text-sm hover:bg-gray-50 cursor-pointer"
                                    >
                                        <input
                                            type="checkbox"
                                            checked={selectedFilters.includes(filter.id)}
                                            onChange={() => handleFilterToggle(filter.id)}
                                            className="mr-2 text-secondary2 focus:ring-secondary2"
                                        />
                                        <span className={selectedFilters.includes(filter.id) ? 'text-secondary2 font-medium' : 'text-gray-700'}>
                                            {filter.label}
                                        </span>
                                    </label>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Clear All Filters Button */}
                    {(selectedCategories.length > 0 || selectedFilters.length > 0 || searchName) && (
                        <button
                            onClick={clearAllFilters}
                            className="px-4 py-2 text-sm text-gray-600 bg-gray-100 hover:bg-gray-200 rounded-full transition-colors whitespace-nowrap"
                        >
                            Clear All
                        </button>
                    )}
                </div>

                {/* Add Offer Button */}
                {user?.role === 'superadmin' && (
                    <button
                        onClick={handleClick}
                        className='bg-[#0BD7EC] hover:bg-[#0ac2d5] transition-colors duration-300 py-2 px-6 rounded-full text-white text-sm flex items-center gap-2 shadow-md w-full sm:w-auto justify-center lg:flex-shrink-0'
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
                        </svg>
                        Add Offer
                    </button>
                )}
            </div>

            {/* Active Filters Display */}
            {(selectedCategories.length > 0 || selectedFilters.length > 0 || searchName) && (
                <div className="flex flex-wrap gap-2 items-center">
                    <span className="text-sm text-gray-600">Active filters:</span>
                    {searchName && (
                        <span className="inline-flex items-center gap-1 px-2 py-1 bg-secondary2 text-white text-xs rounded-full">
                            Search: "{searchName}"
                            <button onClick={() => setSearchName('')} className="ml-1 hover:text-blue-600">×</button>
                        </span>
                    )}
                    {selectedCategories.map(category => (
                        <span key={category} className="inline-flex items-center gap-1 px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full">
                            {category}
                            <button onClick={() => handleCategoryToggle(category)} className="ml-1 hover:text-green-600">×</button>
                        </span>
                    ))}
                    {selectedFilters.map(filter => (
                        <span key={filter} className="inline-flex items-center gap-1 px-2 py-1 bg-secondary2 text-white text-xs rounded-full">
                            {FILTER_OPTIONS.find(f => f.id === filter)?.label}
                            <button onClick={() => handleFilterToggle(filter)} className="ml-1">×</button>
                        </span>
                    ))}
                </div>
            )}

            {/* Loader, No Offers, or Offer List */}
            {loading ? (
                <div className="flex justify-center items-center py-10">
                    <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-teal-600"></div>
                </div>
            ) : offerList.length === 0 ? (
                <div className="text-center text-gray-500 py-10">
                    {selectedCategories.length > 0 || selectedFilters.length > 0 || searchName ? 'No offers found matching your filters.' : 'No offers available.'}
                </div>
            ) : (
                offerList.map((offer) => (
                    <div
                        key={offer?._id}
                        className="flex flex-col sm:flex-row sm:items-center justify-between rounded-2xl shadow-md border bg-white p-4 hover:shadow-lg transition-all"
                    >
                        <div className='flex flex-col sm:flex-row sm:space-x-4 space-y-4 sm:space-y-0'>
                            <img src={offer?.aw_image_url} className="w-full sm:w-20 h-48 sm:h-20 object-cover rounded-md mx-auto sm:mx-0" />
                            <div className="flex flex-col w-full gap-2">
                                <div className="flex flex-wrap items-center gap-2">
                                    {user?.role === 'superadmin' &&
                                        <span className={`text-xs font-semibold px-2 py-1 rounded-full ${offer?.isActive ? 'bg-green-100 text-green-600' : 'bg-gray-200 text-gray-600'}`}>
                                            {offer?.isActive ? 'Active' : 'Inactive'}
                                        </span>
                                    }
                                    {user?.role === 'admin' &&
                                        <span className={`text-xs font-semibold px-2 py-1 rounded-full ${offer?.isActive ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-500'}`}>
                                            {offer?.isActive ? 'In Stock' : 'Out of Stock'}
                                        </span>
                                    }
                                    {user?.role === 'vet' &&
                                        <span className={`text-xs font-semibold px-2 py-1 rounded-full ${offer?.isActive ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-500'}`}>
                                            {offer?.isActive ? 'In Stock' : 'Out of Stock'}
                                        </span>
                                    }
                                    <span className="text-sm font-medium text-gray-700">{offer?.brand_name}</span>
                                    {offer?.['Offer Categories'] && (
                                        <span className="text-xs font-semibold px-2 py-1 rounded-full bg-blue-100 text-blue-600">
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
                                        className="bg-secondary2 text-white px-3 py-1 rounded text-sm"
                                    >
                                        Shop Now
                                    </button>
                                }
                            </div>
                        </div>
                    </div>
                ))
            )}

            {/* Pagination */}
            {offerList?.length > 0 && <div className="py-4 flex justify-center gap-2 flex-wrap">
                <button
                    onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                    disabled={currentPage === 1}
                    className="px-3 py-1 rounded bg-gray-200 hover:bg-gray-300 disabled:opacity-50"
                >
                    Prev
                </button>
                {renderPageNumbers()}
                <button
                    onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPage))}
                    disabled={currentPage === totalPage}
                    className="px-3 py-1 rounded bg-gray-200 hover:bg-gray-300 disabled:opacity-50"
                >
                    Next
                </button>
            </div>}
        </div>
    );
};

export default B2bOfferList;
