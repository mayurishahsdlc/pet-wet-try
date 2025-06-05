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
            <div className='flex justify-between items-center mb-4'>
                <h1 className="text-2xl font-bold text-gray-800 mb-6">All Registered Hospitals</h1>
                <div className="mb-6 flex items-center max-w-md w-full bg-white border border-gray-300 rounded-full px-4 py-2 shadow-sm focus-within:ring-2 focus-within:ring-teal-500">
                    <MagnifyingGlassIcon className="h-5 w-5 text-gray-500" />
                    <input
                        type="text"
                        placeholder="Search hospital name"
                        className="ml-2 w-full outline-none text-sm placeholder-gray-400"
                        onChange={(e) => { setHospitalName(e.target.value) }}
                    />
                </div>
            </div>
            <div className="border rounded-2xl shadow-md overflow-hidden">
                <table className="min-w-full bg-white text-sm">
                    <thead className="bg-teal-600 text-white sticky top-0 z-10">
                        <tr>
                            <th className="text-left p-4">Hospital Name</th>
                            <th className="text-left p-4">Clinic Name</th>
                            <th className="text-left p-4">Admin Email</th>
                            <th className="text-left p-4">Email Verified</th>
                            <th className="text-left p-4">Created At</th>
                        </tr>
                    </thead>
                </table>

                {/* Scrollable Table Body */}
                <div className="max-h-[400px] overflow-y-auto">
                    <table className="min-w-full bg-white text-sm">
                        <tbody>
                            {clinicList.length === 0 ? (
                                <tr>
                                    <td colSpan="5" className="text-center p-6 text-gray-500">
                                        No hospitals found.
                                    </td>
                                </tr>
                            ) : (
                                clinicList.map((hospital, index) => (
                                    <tr key={hospital._id} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                                        <td className="p-4 font-medium">{hospital.hospitalName}</td>
                                        <td className="p-4">{hospital.adminInfo?.clinicname || 'N/A'}</td>
                                        <td className="p-4">{hospital.adminInfo?.email || 'N/A'}</td>
                                        <td className="p-4">
                                            {hospital.adminInfo?.isEmailVerified ? (
                                                <span className="text-green-600 font-semibold">Yes</span>
                                            ) : (
                                                <span className="text-red-500 font-semibold">No</span>
                                            )}
                                        </td>
                                        <td className="p-4">{new Date(hospital.createdAt).toLocaleDateString()}</td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Sticky Pagination Controls */}
            <div className="sticky bottom-0 bg-white py-4  border-t z-10">
                <div className="flex justify-center gap-2 flex-wrap">
                    <button
                        onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                        disabled={currentPage === 1}
                        className="px-3 py-1 rounded bg-gray-200 hover:bg-gray-300 disabled:opacity-50"
                    >
                        Prev
                    </button>
                    {Array.from({ length: totalPages }).map((_, idx) => {
                        const page = idx + 1;
                        return (
                            <button
                                key={page}
                                onClick={() => setCurrentPage(page)}
                                className={`px-3 py-1 rounded ${currentPage === page
                                    ? 'bg-teal-600 text-white'
                                    : 'bg-gray-100 hover:bg-gray-200'
                                    }`}
                            >
                                {page}
                            </button>
                        );
                    })}
                    <button
                        onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
                        disabled={currentPage === totalPages}
                        className="px-3 py-1 rounded bg-gray-200 hover:bg-gray-300 disabled:opacity-50"
                    >
                        Next
                    </button>
                </div>
            </div>
        </div>
    );
};

export default AllHospitalPageSuperAdmin;
