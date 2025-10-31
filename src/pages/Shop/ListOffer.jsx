import React, { useEffect, useState } from 'react';
import { apiDELETE, apiGET, apiPATCH, apiPUT } from '../../utils/apiHelper'; // Add apiPUT import
import {
    FaEye,
    FaTrash,
    FaEdit,
} from 'react-icons/fa';
import { MagnifyingGlassIcon } from '@heroicons/react/24/outline';
import { useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';
import { 
    Switch, 
    Dialog, 
    DialogTitle, 
    DialogContent, 
    DialogActions, 
    Button, 
    TextField, 
    FormControl, 
    InputLabel, 
    Select, 
    MenuItem,
    Box,
    CircularProgress
} from '@mui/material';

const ListOffer = () => {
    const [offerList, setOfferList] = useState([]);
    const [searchName, setSearchName] = useState('');
    const [totalPage, setTotalPage] = useState(1);
    const [currentPage, setCurrentPage] = useState(1);
    const [loading, setLoading] = useState(false);
    const [editModalOpen, setEditModalOpen] = useState(false);
    const [editingOffer, setEditingOffer] = useState(null);
    const [editFormData, setEditFormData] = useState({
        product_name: '',
        brand_name: '',
        display_price: '',
        promotional_text: '',
        isActive: false,
    });
    const [editSubmitting, setEditSubmitting] = useState(false);
    const navigate = useNavigate();

    const handleClick = () => {
        navigate('/superadmin-add-offer');
    };

    const getFileDetails = async () => {
        setLoading(true);
        try {
            const response = await apiGET(`/shop/get-all-offers?filter={search:${searchName}}&page=${currentPage}&limit=10`);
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
            const response = await apiDELETE(`/shop/delete-product/${offer?._id}`);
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

    const onHandleChangeStatus = async (id, status) => {
        try {
            const response = await apiGET(`/shop/aciveInactive-product?id=${id}&status=${status}`);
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

    const handleEditClick = (offer) => {
        setEditingOffer(offer);
        setEditFormData({
            product_name: offer?.product_name || '',
            brand_name: offer?.brand_name || '',
            display_price: offer?.display_price || '',
            promotional_text: offer?.promotional_text || '',
            isActive: offer?.isActive || false,
        });
        setEditModalOpen(true);
    };

    const handleEditFormChange = (field, value) => {
        setEditFormData(prev => ({
            ...prev,
            [field]: value
        }));
    };

    const handleEditSubmit = async () => {
        if (!editingOffer?._id) return;

        setEditSubmitting(true);
        try {
            const response = await apiPATCH(`/shop/update-product/${editingOffer._id}`, editFormData);
            
            if (response.status === 200) {
                await getFileDetails(); 
                setEditModalOpen(false);
                setEditingOffer(null);
                Swal.fire('Success!', 'The offer has been updated successfully.', 'success');
            } else {
                Swal.fire('Error', 'Failed to update the offer.', 'error');
            }
        } catch (error) {
            console.error("Error updating offer:", error?.message || error);
            Swal.fire('Error', error?.message || 'Something went wrong while updating.', 'error');
        } finally {
            setEditSubmitting(false);
        }
    };

    const handleEditModalClose = () => {
        if (!editSubmitting) {
            setEditModalOpen(false);
            setEditingOffer(null);
            setEditFormData({
                product_name: '',
                brand_name: '',
                display_price: '',
                promotional_text: '',
                isActive: false,
            });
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
        <div className="p-3 md:p-6 grid gap-4 md:gap-6">
            {/* Search and Add Offer */}
            <div className='flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4'>
                <div className="flex items-center max-w-md w-full bg-white border border-gray-300 rounded-full px-4 py-2 shadow-sm focus-within:border-teal-500 focus-within:ring-2 focus-within:ring-teal-500">
                    <MagnifyingGlassIcon className="h-5 w-5 text-gray-500" />
                    <input
                        type="text"
                        placeholder="Search offers"
                        className="ml-2 w-full outline-none text-sm placeholder-gray-400"
                        onChange={(e) => setSearchName(e.target.value)}
                    />
                </div>

                <button
                    onClick={handleClick}
                    className='bg-[#0BD7EC] hover:bg-[#0ac2d5] transition-colors duration-300 py-2 px-6 rounded-full text-white text-sm flex items-center gap-2 shadow-md w-full sm:w-auto justify-center'
                >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
                    </svg>
                    Add Offer
                </button>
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
                        className="flex flex-col lg:flex-row lg:items-center lg:justify-between rounded-2xl shadow-md border bg-white p-4 hover:shadow-lg transition-all"
                    >
                        <div className='flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 w-full lg:w-auto'>
                            <img src={offer?.aw_image_url} className="w-full sm:w-20 h-48 sm:h-20 object-cover rounded-md mx-auto sm:mx-0" />
                            <div className="flex flex-col w-full gap-2">
                                <div className="flex flex-wrap items-center gap-2">
                                    <span className={`text-xs font-semibold px-2 py-1 rounded-full ${offer?.isActive ? 'bg-green-100 text-green-600' : 'bg-gray-200 text-gray-600'}`}>
                                        {offer?.isActive ? 'Active' : 'Inactive'}
                                    </span>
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
                        <div className="flex flex-row lg:flex-col items-center lg:items-end justify-between lg:justify-between h-full mt-4 lg:mt-0 lg:ml-4 lg:min-w-[120px]">
                            <div className="flex gap-2">
                                <button
                                    className="p-2 rounded-full bg-gray-100 hover:bg-blue-100 text-blue-600"
                                    onClick={() => handleEditClick(offer)}
                                >
                                    <FaEdit />
                                </button>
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

            {/* Edit Modal */}
            <Dialog
                open={editModalOpen}
                onClose={handleEditModalClose}
                maxWidth="sm"
                fullWidth
                disableEscapeKeyDown={editSubmitting}
            >
                <DialogTitle sx={{ pb: 1 }}>
                    Edit Offer
                </DialogTitle>
                <DialogContent>
                    <Box sx={{ pt: 1, display: 'flex', flexDirection: 'column', gap: 2 }}>
                        <TextField
                            fullWidth
                            label="Product Name"
                            value={editFormData.product_name}
                            onChange={(e) => handleEditFormChange('product_name', e.target.value)}
                            disabled={editSubmitting}
                            variant="outlined"
                        />
                        
                        <TextField
                            fullWidth
                            label="Brand Name"
                            value={editFormData.brand_name}
                            onChange={(e) => handleEditFormChange('brand_name', e.target.value)}
                            disabled={editSubmitting}
                            variant="outlined"
                        />
                        
                        <TextField
                            fullWidth
                            label="Display Price"
                            value={editFormData.display_price}
                            onChange={(e) => handleEditFormChange('display_price', e.target.value)}
                            disabled={editSubmitting}
                            variant="outlined"
                        />
                        
                        <TextField
                            fullWidth
                            label="Promotional Text"
                            value={editFormData.promotional_text}
                            onChange={(e) => handleEditFormChange('promotional_text', e.target.value)}
                            disabled={editSubmitting}
                            variant="outlined"
                            multiline
                            rows={3}
                        />
                        
                        <FormControl fullWidth disabled={editSubmitting}>
                            <InputLabel>Status</InputLabel>
                            <Select
                                value={editFormData.isActive}
                                label="Status"
                                onChange={(e) => handleEditFormChange('isActive', e.target.value)}
                            >
                                <MenuItem value={true}>Active</MenuItem>
                                <MenuItem value={false}>Inactive</MenuItem>
                            </Select>
                        </FormControl>
                    </Box>
                </DialogContent>
                <DialogActions sx={{ px: 3, pb: 2 }}>
                    <Button
                        onClick={handleEditModalClose} 
                        disabled={editSubmitting}
                        color="inherit"
                    >
                        Cancel
                    </Button>
                    <Button 
                        onClick={handleEditSubmit}
                        variant="contained"
                        disabled={editSubmitting}
                        startIcon={editSubmitting ? <CircularProgress size={16} /> : null}
                    >
                        {editSubmitting ? 'Updating...' : 'Update Offer'}
                    </Button>
                </DialogActions>
            </Dialog>
        </div>
    );
};

export default ListOffer;
