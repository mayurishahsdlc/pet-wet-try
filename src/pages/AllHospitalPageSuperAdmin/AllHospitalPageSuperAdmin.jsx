import React, { useEffect, useState } from 'react';
import { apiPOST } from '../../utils/apiHelper.js';
import { MagnifyingGlassIcon } from '@heroicons/react/24/outline';
import toast from 'react-hot-toast';

const AllHospitalPageSuperAdmin = () => {
    const [clinicList, setClinicList] = useState([]);
    const [totalPages, setTotalPages] = useState(1);
    const [currentPage, setCurrentPage] = useState(1);
    const [hospitalName, setHospitalName] = useState('');
    const itemsPerPage = 10;

    const getClinic = async () => {
        try {
            const response = await apiPOST(`/hospital/get-all-hospitals-for-superadmin?filter={name:${hospitalName}}&page=${currentPage}&limit=${itemsPerPage}`);
            if (response.status === 200) {
                setClinicList(response?.data?.data?.data || []);
                setTotalPages(response?.data?.data?.totalPages || 1);
            } else {
                console.error('Error fetching hospital data');
            }
        } catch (error) {
            console.error(error);
        }
    };

    useEffect(() => {
        getClinic();
    }, [currentPage, hospitalName]);

    return (
        <div className="p-6 max-w-7xl mx-auto">
            <div className='flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4 gap-4'>
                <h1 className="text-2xl font-bold text-gray-800">All Registered Hospitals</h1>
                <div className="flex items-center w-full sm:max-w-md bg-white border border-gray-300 rounded-full px-4 py-2 shadow-sm focus-within:ring-2 focus-within:ring-teal-500">
                    <MagnifyingGlassIcon className="h-5 w-5 text-gray-500" />
                    <input
                        type="text"
                        placeholder="Search hospital name"
                        className="ml-2 w-full outline-none text-sm placeholder-gray-400"
                        onChange={(e) => { setHospitalName(e.target.value) }}
                    />
                </div>
            </div>

            {/* Desktop Table */}
            <div className="hidden lg:block border rounded-2xl shadow-md overflow-hidden">
                <div className="max-h-[500px] overflow-auto">
                    <table className="w-full bg-white text-sm">
                        <thead className="bg-teal-600 text-white sticky top-0 z-10">
                            <tr>
                                <th className="text-left p-4 min-w-[200px]">Hospital Name</th>
                                {/* <th className="text-left p-4 min-w-[150px]">Clinic Name</th> */}
                                <th className="text-left p-4 min-w-[200px]">Admin Email</th>
                                <th className="text-left p-4 min-w-[120px]">Email Verified</th>
                                <th className="text-left p-4 min-w-[120px]">Created At</th>
                            </tr>
                        </thead>
                        <tbody>
                            {clinicList.length === 0 ? (
                                <tr>
                                    <td colSpan="5" className="text-center p-6 text-gray-500">
                                        No hospitals found.
                                    </td>
                                </tr>
                            ) : (
                                clinicList.map((hospital, index) => (
                                    <tr key={hospital._id} className={`border-b hover:bg-gray-50 ${index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}`}>
                                        <td className="p-4 font-medium">
                                            {hospital.hospitalName
                                                ?.toLowerCase()
                                                .split(' ')
                                                .map(word => word.charAt(0).toUpperCase() + word.slice(1))
                                                .join(' ')}
                                        </td>

                                        {/* <td className="p-4">{hospital.adminInfo?.clinicname || 'N/A'}</td> */}
                                        <td className="p-4 break-all">{hospital.adminInfo?.email || 'N/A'}</td>
                                        <td className="p-4">
                                            {hospital.adminInfo?.isEmailVerified ? (
                                                <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                                                    Yes
                                                </span>
                                            ) : (
                                                <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-red-100 text-red-800">
                                                    No
                                                </span>
                                            )}
                                        </td>
                                        <td className="p-4 whitespace-nowrap">{new Date(hospital.createdAt).toLocaleDateString()}</td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Tablet Table */}
            <div className="hidden md:block lg:hidden border rounded-2xl shadow-md overflow-hidden">
                <div className="max-h-[500px] overflow-auto">
                    <table className="w-full bg-white text-sm">
                        <thead className="bg-teal-600 text-white sticky top-0 z-10">
                            <tr>
                                <th className="text-left p-3">Hospital</th>
                                <th className="text-left p-3">Contact</th>
                                <th className="text-left p-3">Status</th>
                                <th className="text-left p-3">Date</th>
                            </tr>
                        </thead>
                        <tbody>
                            {clinicList.length === 0 ? (
                                <tr>
                                    <td colSpan="4" className="text-center p-6 text-gray-500">
                                        No hospitals found.
                                    </td>
                                </tr>
                            ) : (
                                clinicList.map((hospital, index) => (
                                    <tr key={hospital._id} className={`border-b hover:bg-gray-50 ${index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}`}>
                                        <td className="p-3">
                                            <div className="font-medium">{hospital.hospitalName}</div>
                                            <div className="text-gray-500 text-xs">{hospital.adminInfo?.clinicname || 'N/A'}</div>
                                        </td>
                                        <td className="p-3">
                                            <div className="text-sm break-all">{hospital.adminInfo?.email || 'N/A'}</div>
                                        </td>
                                        <td className="p-3">
                                            {hospital.adminInfo?.isEmailVerified ? (
                                                <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                                                    Verified
                                                </span>
                                            ) : (
                                                <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-red-100 text-red-800">
                                                    Unverified
                                                </span>
                                            )}
                                        </td>
                                        <td className="p-3 whitespace-nowrap text-sm">{new Date(hospital.createdAt).toLocaleDateString()}</td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Mobile Cards */}
            <div className="md:hidden space-y-4">
                {clinicList.length === 0 ? (
                    <div className="text-center p-6 text-gray-500 bg-white border rounded-2xl shadow-md">
                        No hospitals found.
                    </div>
                ) : (
                    <div className="max-h-[500px] overflow-y-auto space-y-4">
                        {clinicList.map((hospital, index) => (
                            <div key={hospital._id} className="bg-white border rounded-2xl shadow-md p-4">
                                <div className="flex justify-between items-start mb-3">
                                    <h3 className="font-semibold text-lg text-gray-800">{hospital.hospitalName}</h3>
                                    {hospital.adminInfo?.isEmailVerified ? (
                                        <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                                            Verified
                                        </span>
                                    ) : (
                                        <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-red-100 text-red-800">
                                            Unverified
                                        </span>
                                    )}
                                </div>
                                <div className="space-y-2">
                                    {/* <div className="flex flex-col">
                                        <span className="text-xs font-medium text-gray-500 uppercase tracking-wide">Clinic Name</span>
                                        <span className="text-sm text-gray-800">{hospital.adminInfo?.clinicname || 'N/A'}</span>
                                    </div> */}
                                    <div className="flex flex-col">
                                        <span className="text-xs font-medium text-gray-500 uppercase tracking-wide">Admin Email</span>
                                        <span className="text-sm text-gray-800 break-all">{hospital.adminInfo?.email || 'N/A'}</span>
                                    </div>
                                    <div className="flex flex-col">
                                        <span className="text-xs font-medium text-gray-500 uppercase tracking-wide">Created At</span>
                                        <span className="text-sm text-gray-800">{new Date(hospital.createdAt).toLocaleDateString()}</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {/* Responsive Pagination Controls */}
            <div className="sticky bottom-0 bg-white py-4 border-t z-10 mt-6">
                <div className="flex justify-center items-center gap-2 flex-wrap">
                    <button
                        onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                        disabled={currentPage === 1}
                        className="px-3 py-2 rounded-lg bg-gray-200 hover:bg-gray-300 disabled:opacity-50 disabled:cursor-not-allowed text-sm font-medium transition-colors"
                    >
                        <span className="hidden sm:inline">Previous</span>
                        <span className="sm:hidden">Prev</span>
                    </button>

                    {/* Dynamic page numbers showing 3 pages */}
                    <div className="flex gap-1">
                        {(() => {
                            let startPage = Math.max(1, currentPage - 1);
                            let endPage = Math.min(totalPages, startPage + 2);

                            // Adjust startPage if we're near the end
                            if (endPage - startPage < 2) {
                                startPage = Math.max(1, endPage - 2);
                            }

                            const pages = [];
                            for (let i = startPage; i <= endPage; i++) {
                                pages.push(i);
                            }

                            return pages.map((page) => (
                                <button
                                    key={page}
                                    onClick={() => setCurrentPage(page)}
                                    className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${currentPage === page
                                        ? 'bg-teal-600 text-white'
                                        : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
                                        }`}
                                >
                                    {page}
                                </button>
                            ));
                        })()}
                    </div>

                    <button
                        onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
                        disabled={currentPage === totalPages}
                        className="px-3 py-2 rounded-lg bg-gray-200 hover:bg-gray-300 disabled:opacity-50 disabled:cursor-not-allowed text-sm font-medium transition-colors"
                    >
                        <span className="hidden sm:inline">Next</span>
                        <span className="sm:hidden">Next</span>
                    </button>
                </div>

                {/* Page info */}
                <div className="text-center mt-2 text-xs text-gray-500">
                    Page {currentPage} of {totalPages}
                </div>
            </div>
        </div>
    );
};

export default AllHospitalPageSuperAdmin;
