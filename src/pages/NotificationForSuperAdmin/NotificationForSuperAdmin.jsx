import React, { useEffect, useState } from 'react';
import { apiDELETE, apiGET, apiPOST, apiPATCH } from '../../utils/apiHelper'; // Add apiPATCH import
import { FaEdit, FaTrash } from 'react-icons/fa';
import { MagnifyingGlassIcon } from '@heroicons/react/24/outline';
import { useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';
import { 
    Switch, 
    Dialog, 
    DialogTitle, 
    DialogContent, 
    DialogActions, 
    TextField, 
    FormControl, 
    InputLabel, 
    Select, 
    MenuItem, 
    Button,
    Box,
    CircularProgress
} from '@mui/material';
import { toast } from 'react-toastify';

const NotificationForSuperAdmin = () => {
    const [notificationList, setNotificationList] = useState([]);
    const [searchName, setSearchName] = useState('');
    const [totalPage, setTotalPage] = useState(1);
    const [currentPage, setCurrentPage] = useState(1);
    const [loading, setLoading] = useState(false);
    
    // Edit modal states - simplified like your ListOffer
    const [editModalOpen, setEditModalOpen] = useState(false);
    const [editingNotification, setEditingNotification] = useState(null);
    const [editFormData, setEditFormData] = useState({
        title: '',
        description: '',
        message: '',
        template_type: '',
        category: '',
        isActive: false
    });
    const [editSubmitting, setEditSubmitting] = useState(false);

    const [uploadProgress, setUploadProgress] = useState(0);
    const [status, setStatus] = useState("idle");
    const [showUploadSection, setShowUploadSection] = useState(false);

    const navigate = useNavigate();

    const handleClick = () => {
        setShowUploadSection(!showUploadSection);
        if (!showUploadSection) {
            setStatus("idle");
            setUploadProgress(0);
        }
    };

    // Edit handlers - simplified like your ListOffer pattern
    const handleEditClick = (notification) => {
        setEditingNotification(notification);
        setEditFormData({
            title: notification?.title || notification?.file_name || '',
            description: notification?.description || '',
            message: notification?.message || '',
            template_type: notification?.template_type || 'Suggestion',
            category: notification?.category || 'General',
            isActive: notification?.isActive || false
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
        if (!editingNotification?._id) return;

        setEditSubmitting(true);
        try {
            const response = await apiPATCH(`/superadmin-notification/update-notification/${editingNotification._id}`, editFormData);
            
            if (response.status === 200) {
                await getNotificationDetails();
                setEditModalOpen(false);
                setEditingNotification(null);
                Swal.fire('Success!', 'The notification has been updated successfully.', 'success');
            } else {
                Swal.fire('Error', 'Failed to update the notification.', 'error');
            }
        } catch (error) {
            console.error("Error updating notification:", error?.message || error);
            Swal.fire('Error', error?.message || 'Something went wrong while updating.', 'error');
        } finally {
            setEditSubmitting(false);
        }
    };

    const handleEditModalClose = () => {
        if (!editSubmitting) {
            setEditModalOpen(false);
            setEditingNotification(null);
            setEditFormData({
                title: '',
                description: '',
                message: '',
                template_type: '',
                category: '',
                isActive: false
            });
        }
    };

    const getNotificationDetails = async () => {
        setLoading(true);
        try {
            const response = await apiGET(`superadmin-notification/get-notifications?page=1&limit=20={search:${searchName}}&page=${currentPage}&limit=10`);
            if (response.status === 200) {
                setNotificationList(response?.data?.data?.notifications || []);
                setTotalPage(response?.data?.data?.totalPages || 1);
            }
        } catch (error) {
            console.error("Error fetching notification details:", error.message);
        } finally {
            setLoading(false);
        }
    };

    const handleExcelUploadWithFetch = async (e) => {
        const file = e.target.files[0];
        if (!file) return;

        const allowedFormats = ['xlsx', 'xls', 'csv'];
        const fileExtension = file.name.split('.').pop().toLowerCase();

        if (!allowedFormats.includes(fileExtension)) {
            toast.error(`Invalid file format. Accepted formats: ${allowedFormats.join(', ')}`);
            e.target.value = '';
            return;
        }

        if (file.size > 10 * 1024 * 1024) {
            toast.error('File size should be less than 10MB');
            e.target.value = '';
            return;
        }

        try {
            setStatus("uploading");
            setUploadProgress(25);

            const formData = new FormData();
            formData.append('file', file);

            const token = localStorage.getItem('accesstoken')

            setUploadProgress(50);
            const baseUrl = import.meta.env.VITE_API_URL;
            const response = await fetch(`${baseUrl}/superadmin-notification/add-notification`, {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${token}`,
                },
                body: formData
            });

            setUploadProgress(85);

            if (response.ok) {
                const responseData = await response.json();
                setStatus("completed");
                setUploadProgress(100);
                toast.success(`Excel file uploaded successfully!`);
                console.log('Upload response:', responseData);

                await getNotificationDetails();
            } else {
                const errorData = await response.json().catch(() => ({}));
                throw new Error(errorData.message || `HTTP ${response.status}: ${response.statusText}`);
            }

        } catch (error) {
            console.error("File upload failed:", error);
            setStatus("failed");
            toast.error(`Upload failed: ${error.message}`);
        } finally {
            e.target.value = '';
        }
    };

    const onHandleDelete = async (notification) => {
        const confirmResult = await Swal.fire({
            title: 'Are you sure?',
            text: "This suggestion notification will be permanently deleted!",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#d33',
            cancelButtonColor: '#3085d6',
            confirmButtonText: 'Yes, delete it!',
            cancelButtonText: 'Cancel',
        });

        if (!confirmResult.isConfirmed) return;

        try {
            const response = await apiDELETE(`/notifications/delete-suggestion/${notification?._id}`);
            if (response.status === 200) {
                getNotificationDetails();
                Swal.fire('Deleted!', 'The suggestion notification has been deleted.', 'success');
            } else {
                Swal.fire('Error', 'Unexpected response from server.', 'error');
            }
        } catch (error) {
            console.error("Error deleting notification:", error?.message || error);
            Swal.fire('Error', error?.message || 'Something went wrong', 'error');
        }
    };

    const onHandleChangeStatus = async (id, status) => {
        try {
            const response = await apiGET(`/notifications/toggle-suggestion-status?id=${id}&status=${status}`);
            if (response.status === 200) {
                getNotificationDetails();
                Swal.fire('Info!', 'The suggestion notification has been updated.', 'success');
            } else {
                Swal.fire('Error', 'Unexpected response from server.', 'error');
            }
        } catch (error) {
            console.error("Error updating notification:", error?.message || error);
            Swal.fire('Error', error?.message || 'Something went wrong', 'error');
        }
    };

    useEffect(() => {
        getNotificationDetails();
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
            <div className='flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4'>
                <div className="flex items-center max-w-md w-full bg-white border border-gray-300 rounded-full px-4 py-2 shadow-sm focus-within:border-teal-500 focus-within:ring-2 focus-within:ring-teal-500">
                    <MagnifyingGlassIcon className="h-5 w-5 text-gray-500" />
                    <input
                        type="text"
                        placeholder="Search suggestion notifications"
                        className="ml-2 w-full outline-none text-sm placeholder-gray-400"
                        value={searchName}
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
                    Add Suggestion File
                </button>
            </div>

            {showUploadSection && (
                <div className="p-8 bg-white rounded-2xl shadow-xl w-full">
                    <h2 className="text-3xl font-bold text-gray-800 mb-6">💡 Add Suggestion Notifications</h2>

                    <div className="bg-gray-50 p-6 rounded-xl border border-gray-200 mb-6">
                        <h3 className="text-xl font-semibold text-gray-700 mb-3">📁 Upload Excel File</h3>

                        <div className="flex flex-col gap-3">
                            <input
                                type="file"
                                accept=".xlsx, .xls, .csv"
                                onChange={handleExcelUploadWithFetch}
                                disabled={status === "uploading"}
                                className="file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-teal-50 file:text-teal-700 hover:file:bg-teal-100 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                            />
                            <span className="text-sm text-gray-500">
                                Upload an Excel file (.xlsx, .xls, .csv). The file will be sent directly to the server for processing.
                            </span>
                        </div>
                    </div>

                    {status === "uploading" || status === "completed" || status === "failed" ? (
                        <div className="p-6 mt-4 bg-white border border-teal-100 rounded-xl shadow-sm">
                            <div className="flex items-center justify-between mb-2">
                                <span className="font-medium text-gray-700">
                                    {status === "uploading" && "🚀 Uploading Excel file..."}
                                    {status === "completed" && "✅ Upload Complete!"}
                                    {status === "failed" && "❌ Upload Failed"}
                                </span>
                                <span className="text-sm text-teal-600 font-semibold">
                                    {uploadProgress}%
                                </span>
                            </div>
                            <div className="w-full bg-gray-200 h-4 rounded-full overflow-hidden">
                                <div
                                    className={`h-full transition-all duration-300 ease-out ${status === "completed"
                                            ? "bg-green-500"
                                            : status === "failed"
                                                ? "bg-red-500"
                                                : "bg-gradient-to-r from-teal-400 to-teal-600"
                                        }`}
                                    style={{ width: `${uploadProgress}%` }}
                                />
                            </div>
                        </div>
                    ) : null}

                    <div className="flex justify-end mt-4">
                        <button
                            onClick={() => {
                                setShowUploadSection(false);
                                setStatus("idle");
                                setUploadProgress(0);
                            }}
                            className="px-4 py-2 text-gray-600 hover:text-gray-800 text-sm"
                        >
                            Close Upload Section
                        </button>
                    </div>
                </div>
            )}

            {loading ? (
                <div className="flex justify-center items-center py-10">
                    <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-teal-600"></div>
                </div>
            ) : notificationList.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-20 text-center">
                    <div className="mb-6">
                        <h3 className="text-lg font-medium text-gray-900 mb-2">No Suggestion Notifications Yet</h3>
                        <p className="text-gray-500 text-sm max-w-sm mx-auto mb-6">
                            Upload your first Excel file with notification templates to get started.
                        </p>
                        <button
                            onClick={handleClick}
                            className='bg-[#0BD7EC] hover:bg-[#0ac2d5] transition-colors duration-300 py-3 px-8 rounded-full text-white text-sm flex items-center gap-2 shadow-md mx-auto'
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
                            </svg>
                            Upload Excel File
                        </button>
                    </div>
                </div>
            ) : (
                notificationList.map((notification) => (
                    <div
                        key={notification?._id}
                        className="flex flex-col lg:flex-row lg:items-center lg:justify-between rounded-2xl shadow-md border bg-white p-4 hover:shadow-lg transition-all"
                    >
                        <div className='flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 w-full lg:w-auto'>
                            <div className="w-full sm:w-20 h-48 sm:h-20 bg-gradient-to-br from-teal-100 to-teal-200 rounded-md flex items-center justify-center">
                                <div className="text-center">
                                    <div className="text-2xl mb-1">💡</div>
                                    <div className="text-xs text-teal-700 font-medium">Template</div>
                                </div>
                            </div>
                            <div className="flex flex-col w-full gap-2">
                                <div className="flex flex-wrap items-center gap-2">
                                    <span className={`text-xs font-semibold px-2 py-1 rounded-full ${notification?.isActive ? 'bg-green-100 text-green-600' : 'bg-gray-200 text-gray-600'}`}>
                                        {notification?.isActive ? 'Active' : 'Inactive'}
                                    </span>
                                    <span className="text-sm font-medium text-gray-700">{notification?.template_type || 'Suggestion'}</span>
                                    <span className="text-xs font-semibold px-2 py-1 rounded-full bg-blue-100 text-blue-600">
                                        {notification?.category || 'General'}
                                    </span>
                                </div>
                                <div>
                                    <h3 className="font-semibold text-lg text-gray-800">
                                        {notification?.title || notification?.file_name || 'Suggestion Notification'}
                                        <span className="block text-sm font-normal text-gray-500 mt-1">
                                            {notification?.description || notification?.message || 'Uploaded notification template'}
                                        </span>
                                    </h3>
                                    <div className='my-4'>
                                        <span className="text-sm text-gray-600">
                                            Uploaded: {new Date(notification?.createdAt).toLocaleDateString()}
                                        </span>
                                        {notification?.total_records && (
                                            <span className="ml-4 text-sm text-gray-600">
                                                Records: {notification.total_records}
                                            </span>
                                        )}
                                    </div>
                                    <div className='text-sm font-bold text-teal-600'>
                                        {notification?.notifications_sent || 0} notifications sent
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="flex flex-row lg:flex-col items-center lg:items-end justify-between lg:justify-between h-full mt-4 lg:mt-0 lg:ml-4 lg:min-w-[120px]">
                            <div className="flex gap-2">
                                <button
                                    className="p-2 rounded-full bg-gray-100 hover:bg-blue-100 text-blue-600"
                                    onClick={() => handleEditClick(notification)}
                                >
                                    <FaEdit />
                                </button>
                                {/* <Switch
                                    checked={notification?.isActive}
                                    onChange={(e) => { onHandleChangeStatus(notification?._id, e.target.checked) }}
                                    inputProps={{ 'aria-label': 'controlled' }}
                                />
                                <button
                                    className="p-2 rounded-full bg-gray-100 hover:bg-red-100 text-red-600"
                                    onClick={() => onHandleDelete(notification)}
                                >
                                    <FaTrash />
                                </button> */}
                            </div>
                        </div>
                    </div>
                ))
            )}

            {/* Pagination */}
            {notificationList?.length > 0 && (
                <div className="py-4 flex justify-center gap-2 flex-wrap">
                    <button
                        onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                        disabled={currentPage === 1}
                        className="px-3 py-1 rounded bg-gray-200 hover:bg-gray-300 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        Prev
                    </button>
                    {renderPageNumbers()}
                    <button
                        onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPage))}
                        disabled={currentPage === totalPage}
                        className="px-3 py-1 rounded bg-gray-200 hover:bg-gray-300 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        Next
                    </button>
                </div>
            )}

            {/* Edit Modal - Simple like your ListOffer */}
            <Dialog
                open={editModalOpen}
                onClose={handleEditModalClose}
                maxWidth="sm"
                fullWidth
                disableEscapeKeyDown={editSubmitting}
            >
                <DialogTitle sx={{ pb: 1 }}>
                    Edit Notification
                </DialogTitle>
                <DialogContent>
                    <Box sx={{ pt: 1, display: 'flex', flexDirection: 'column', gap: 2 }}>
                        <TextField
                            fullWidth
                            label="Title"
                            value={editFormData.title}
                            onChange={(e) => handleEditFormChange('title', e.target.value)}
                            disabled={editSubmitting}
                            variant="outlined"
                        />
                        
                        <TextField
                            fullWidth
                            label="Description"
                            value={editFormData.description}
                            onChange={(e) => handleEditFormChange('description', e.target.value)}
                            disabled={editSubmitting}
                            variant="outlined"
                            multiline
                            rows={2}
                        />
                        
                        <TextField
                            fullWidth
                            label="Message"
                            value={editFormData.message}
                            onChange={(e) => handleEditFormChange('message', e.target.value)}
                            disabled={editSubmitting}
                            variant="outlined"
                            multiline
                            rows={3}
                        />
                        
                        <FormControl fullWidth disabled={editSubmitting}>
                            <InputLabel>Template Type</InputLabel>
                            <Select
                                value={editFormData.template_type}
                                label="Template Type"
                                onChange={(e) => handleEditFormChange('template_type', e.target.value)}
                            >
                                <MenuItem value="Suggestion">Suggestion</MenuItem>
                                <MenuItem value="Alert">Alert</MenuItem>
                                <MenuItem value="Info">Info</MenuItem>
                                <MenuItem value="Warning">Warning</MenuItem>
                            </Select>
                        </FormControl>
                        
                        <FormControl fullWidth disabled={editSubmitting}>
                            <InputLabel>Category</InputLabel>
                            <Select
                                value={editFormData.category}
                                label="Category"
                                onChange={(e) => handleEditFormChange('category', e.target.value)}
                            >
                                <MenuItem value="General">General</MenuItem>
                                <MenuItem value="System">System</MenuItem>
                                <MenuItem value="Marketing">Marketing</MenuItem>
                                <MenuItem value="Support">Support</MenuItem>
                            </Select>
                        </FormControl>
                        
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
                        {editSubmitting ? 'Updating...' : 'Update Notification'}
                    </Button>
                </DialogActions>
            </Dialog>
        </div>
    );
};

export default NotificationForSuperAdmin;
