import React, { useEffect, useState } from 'react';
import { apiDELETE, apiGET } from '../../utils/apiHelper';
import {
    FaEye,
    FaEyeSlash,
    FaTrash,
    FaEdit,
    FaCalendarAlt,
    FaDog,
    FaCat,
    FaCheckCircle,
    FaTimesCircle,
} from 'react-icons/fa';
import { MagnifyingGlassIcon } from '@heroicons/react/24/outline';
import { useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';
import { Switch } from '@mui/material';



const ListOffer = () => {
    const [offerList, setOfferList] = useState([]);
    const [searchName, setSearchName] = useState('');
    const [totalPage, setTotalPage] = useState(1);
    const [currentPage, setCurrentPage] = useState(1);
    const navigate = useNavigate();

    const handleClick = () => {
        navigate('/superadmin-add-offer');
    };


    const getFileDetails = async () => {
        try {
            const response = await apiGET(`/shop/get-all-offers?filter={search:${searchName}}&page=${currentPage}&limit=10`);
            console.log("Search Name:", searchName);
            console.log("Response from API:", response);
            if (response.status === 200) {
                setOfferList(response?.data?.data?.data);
                setTotalPage(response?.data?.data?.totalPages || 1);
            }
        } catch (error) {
            console.error("Error fetching file details:", error.message);
        }
    };

    console.log(offerList)
    const onHandleDelete = async (offer) => {
        console.log("Offer to delete:", offer);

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

        try {
            const response = await apiDELETE(`/shop/delete-product/${offer?._id}`);

            if (response.status === 200) {
                getFileDetails()
                Swal.fire('Deleted!', 'The offer has been deleted.', 'success');
            } else {
                Swal.fire('Error', 'Unexpected response from server.', 'error');
            }
        } catch (error) {
            console.error("Error deleting offer:", error?.message || error);
            Swal.fire('Error', error?.message || 'Something went wrong', 'error');
        }
    };

    const onHandleToggle = async (id,status) => {
        try {
            const response = await apiGET(`/shop/aciveInactive-product?id=${id}&status=${status}`);

            if (response.status === 200) {
                getFileDetails()
                Swal.fire('Info', 'The offer state has been changed.', 'success');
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
    }, [searchName, currentPage]);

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
        <div className="p-6 grid gap-6">
            {/* Search and Add Button (unchanged) */}
            <div className='flex justify-between items-center'>
                <div className="flex items-center max-w-md w-full bg-white border border-gray-300 rounded-full px-4 py-2 shadow-sm focus-within:ring-2 focus-within:ring-teal-500">
                    <MagnifyingGlassIcon className="h-5 w-5 text-gray-500" />
                    <input
                        type="text"
                        placeholder="Search offers"
                        className="ml-2 w-full outline-none text-sm placeholder-gray-400"
                        onChange={(e) => { setSearchName(e.target.value); }}
                    />
                </div>
                <div>
                    <button
                        onClick={handleClick}
                        className='bg-[#0BD7EC] hover:bg-[#0ac2d5] transition-colors duration-300 py-2 px-6 rounded-full text-white text-sm flex items-center gap-2 shadow-md'
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
                        </svg>
                        Add Offer
                    </button>
                </div>
            </div>

            {/* Offer List - Adapted for your data structure */}
            {offerList?.map((offer) => (
                <div
                    key={offer?._id}
                    className="flex items-center justify-between rounded-2xl shadow-md border bg-white p-4 hover:shadow-lg transition-all"
                >
                    {/* Left: Info Section */}
                    <div 
                        className='flex space-x-4'
                        onClick={() => {window.open(offer?.aw_deep_link, '_blank')}}
                        role="link"
                        tabIndex={0}
                        onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                                window.open(offer?.aw_deep_link, '_blank');
                            }
                        }}
                    >
                        <img src={offer?.aw_image_url} />
                        <div className="flex flex-col w-full gap-2">

                            {/* Status and Categories */}
                            <div className="flex items-center gap-2">
                                <span className={`text-xs font-semibold px-2 py-1 rounded-full ${offer?.isActive ? 'bg-green-100 text-green-600' : 'bg-gray-200 text-gray-600'}`}>
                                    {offer?.isActive ? 'Active' : 'Inactive'}
                                </span>
                                <span className="text-sm font-medium text-gray-700">
                                    {offer?.brand_name}
                                </span>
                                {offer?.['Offer Categories'] && (
                                    <span className="text-xs font-semibold px-2 py-1 rounded-full bg-blue-100 text-blue-600">
                                        {offer['Offer Categories'].split(',')[0].trim()}
                                    </span>
                                )}
                            </div>

                            {/* Main Offer Info */}
                            <div>
                                <h3 className="font-semibold text-lg text-gray-800">
                                    {offer?.product_name?.split('-')[0]?.trim()}
                                    {offer?.product_name?.includes('-') && (
                                        <span className="block text-sm font-normal text-gray-500 mt-1">
                                            {offer.product_name.split('-').slice(1).join('-').trim()}
                                        </span>
                                    )}
                                </h3>
                                <div>
                                    <div className='my-4'>
                                        Price :
                                        <span className='text-4xl px-4 py-2 rounded relative overflow-hidden'>
                                            {/* Gradient overlay */}
                                            <span className='absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-green-300/80 via-green-200/50 to-green-100/0'></span>
                                            {/* Text content */}
                                            <span className='relative z-10'>{offer?.display_price}</span>
                                        </span>
                                    </div>
                                </div>
                                <div className='text-sm text-bold'>{offer?.promotional_text}</div>
                            </div>

                            {/* Categories List */}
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
                    {/* Right: Actions */}
                    <div className="flex flex-col items-end justify-between h-full ml-4 min-w-[120px]">
                        <div className="flex gap-2">
                            {/* <button
                                className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-700"
                                onClick={() => navigate(`/superadmin-offer-details/${offer?._id}`)}
                            >
                                <FaEye />
                            </button> */}
                            {/* <button
                                className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 text-blue-600"
                                onClick={() => navigate(`/superadmin-edit-offer/${offer?._id}`)}
                            >
                                <FaEdit />
                            </button> */}
                            <Switch
                                className='toggale-btn'
                                checked={offer.isActive}
                                onChange={(e)=>{onHandleToggle(offer._id,e.target.checked)}}
                                inputProps={{ 'aria-label': 'controlled' }}
                            />
                            <button
                                className="p-2 rounded-full bg-gray-100 hover:bg-red-100 text-red-600"
                                onClick={() => onHandleDelete(offer)}
                            >
                                <FaTrash />
                            </button>
                        </div>
                    </div>
                </div>
            ))}

            {/* Pagination (unchanged) */}
            <div className="py-4 flex justify-center gap-2 flex-wrap">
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
            </div>
        </div>
    );
};

export default ListOffer;
