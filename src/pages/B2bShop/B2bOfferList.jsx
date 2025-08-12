import React, { useEffect, useState } from 'react';
import { apiDELETE, apiGET } from '../../utils/apiHelper';
import {
    FaEye,
    FaTrash,
    FaEdit,
} from 'react-icons/fa';
import { MagnifyingGlassIcon } from '@heroicons/react/24/outline';
import { useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';
import { Switch } from '@mui/material';
import { useSelector } from 'react-redux';

const B2bOfferList = () => {
    const [offerList, setOfferList] = useState([]);
    const [searchName, setSearchName] = useState('');
    const [totalPage, setTotalPage] = useState(1);
    const [currentPage, setCurrentPage] = useState(1);
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();
    const { user } = useSelector((state) => state.auth);

    const handleClick = () => {
        navigate('/superadmin-add-b2b-offer');
    };

    const getFileDetails = async () => {
        setLoading(true);
        try {
            const response = await apiGET(`/b2b-shop/get-all-b2b-product?filter={search:${searchName}}&page=${currentPage}&limit=10`);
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
        <div className="p-3 sm:p-6 grid gap-4 sm:gap-6">
            {/* Search and Add Offer */}
            <div className='flex flex-col sm:flex-row justify-between items-center gap-4 sm:gap-0'>
                <div className="flex items-center w-full sm:max-w-md bg-white border border-gray-300 rounded-full px-4 py-2 shadow-sm">
                    <MagnifyingGlassIcon className="h-5 w-5 text-gray-500" />
                    <input
                        type="text"
                        placeholder="Search offers"
                        className="ml-2 w-full outline-none text-sm placeholder-gray-400"
                        onChange={(e) => setSearchName(e.target.value)}
                    />
                </div>
                {
                    user?.role === 'superadmin' && (
                        <button
                            onClick={handleClick}
                            className='bg-[#0BD7EC] hover:bg-[#0ac2d5] transition-colors duration-300 py-2 px-6 rounded-full text-white text-sm flex items-center gap-2 shadow-md w-full sm:w-auto justify-center'
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
                            </svg>
                            Add Offer
                        </button>
                    )
                }

            </div>

            {/* Loader, No Offers, or Offer List */}
            {loading ? (
                <div className="flex justify-center items-center py-10">
                    <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-teal-600"></div>
                </div>
            ) : offerList.length === 0 ? (
                <div className="text-center text-gray-500 py-10">No offers available.</div>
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
                                    {
                                        user?.role === 'superadmin' &&
                                        <span className={`text-xs font-semibold px-2 py-1 rounded-full ${offer?.isActive ? 'bg-green-100 text-green-600' : 'bg-gray-200 text-gray-600'}`}>
                                            {
                                                offer?.isActive ? 'Active' : 'Inactive'
                                            }
                                        </span>
                                    }
                                    {
                                        user?.role === 'admin' &&
                                        <span className={`text-xs font-semibold px-2 py-1 rounded-full ${offer?.isActive ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-500'}`}>

                                            {
                                                offer?.isActive ? 'In Stock' : 'Out of Stock'
                                            }
                                        </span>
                                    }
                                    {
                                        user?.role === 'vet' &&
                                        <span className={`text-xs font-semibold px-2 py-1 rounded-full ${offer?.isActive ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-500'}`}>
                                            {
                                                offer?.isActive ? 'In Stock' : 'Out of Stock'
                                            }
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
                                    {/* <div className="text-sm sm:text-base break-all sm:break-normal">{offer?._id}</div> */}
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
                                {/* <button
                                    className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-700"
                                    onClick={() => navigate(`/superadmin-offer-details/${offer?._id}`)}
                                >
                                    <FaEye />
                                </button>
                                <button
                                    className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 text-blue-600"
                                    onClick={() => navigate(`/superadmin-edit-offer/${offer?._id}`)}
                                >
                                    <FaEdit />
                                </button> */}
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
                                )
                                }
                                {
                                    offer?.isActive &&
                                    <button
                                        onClick={() => window.open(offer?.merchant_deep_link)}
                                        className="bg-secondary2  text-white px-3 py-1 rounded text-sm"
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