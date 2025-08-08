import React, { useEffect, useState } from 'react';
import { apiGET } from '../../utils/apiHelper.js';
import { MagnifyingGlassIcon } from '@heroicons/react/24/outline';

const AllAppUserlistPage = () => {
    const [userList, setUserList] = useState([]);
    const [totalPages, setTotalPages] = useState(1);
    const [currentPage, setCurrentPage] = useState(1);
    const [searchName, setSearchName] = useState('');
    const itemsPerPage = 10;

    const getUsers = async () => {
        try {
            const response = await apiGET(`/user/get-all-user-for-superAdmin?filter={search:${searchName}}&page=${currentPage}&limit=${itemsPerPage}`);
            
            if (response.status === 200) {
                setUserList(response?.data?.data?.data || []);
                setTotalPages(response?.data?.data?.totalPages || 1);
            } else {
                console.error('Error fetching user data');
            }
        } catch (error) {
            console.error(error);
        }
    };

    useEffect(() => {
        getUsers();
    }, [currentPage, searchName]);

    const renderPageNumbers = () => {
        const pages = [];
        const start = Math.max(currentPage - 2, 1);
        const end = Math.min(currentPage + 2, totalPages);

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
        <div className="p-6 max-w-7xl mx-auto">
            <div className='flex flex-col md:flex-row gap-2 justify-between items-center mb-4'>
                <h1 className="text-2xl font-bold text-gray-800">All Registered Users</h1>
                <div className="flex items-center max-w-md w-full bg-white border border-gray-300 rounded-full px-4 py-2 shadow-sm focus-within:ring-2 focus-within:ring-teal-500">
                    <MagnifyingGlassIcon className="h-5 w-5 text-gray-500" />
                    <input
                        type="text"
                        placeholder="Search user"
                        className="ml-2 w-full outline-none text-sm placeholder-gray-400"
                        onChange={(e) => { setSearchName(e.target.value); setCurrentPage(1); }}
                    />
                </div>
            </div>

            <div className="border rounded-2xl shadow-md overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="min-w-full bg-white text-sm">
                        <thead className="bg-teal-600 text-white">
                            <tr className='whitespace-nowrap'>
                                <th className="text-left px-6 py-3">Name</th>
                                <th className="text-left px-6 py-3">Email</th>
                                <th className="text-left px-6 py-3">Active</th>
                                <th className="text-left px-6 py-3">Pet Count</th>
                                <th className="text-left px-6 py-3">Has Added Pet</th>
                                <th className="text-left px-6 py-3">Pet Names</th>
                            </tr>
                        </thead>
                        <tbody>
                            {userList.length === 0 ? (
                                <tr>
                                    <td colSpan="6" className="text-center p-6 text-gray-500">
                                        No users found.
                                    </td>
                                </tr>
                            ) : (
                                userList.map((user, index) => {
                                    const petNames = Array.from(
                                        new Set(user.pets?.map(p => p.petName))
                                    );
                                    return (
                                        <tr key={user._id} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                                            <td className="px-6 py-4 whitespace-nowrap font-medium text-gray-900">{user.username}</td>
                                            <td className="px-6 py-4 text-gray-700">{user.email}</td>
                                            <td className="px-6 py-4">
                                                {user.active ? (
                                                    <span className="text-green-600 font-semibold">Yes</span>
                                                ) : (
                                                    <span className="text-red-500 font-semibold">No</span>
                                                )}
                                            </td>
                                            <td className="px-6 py-4">{user.pets?.length || 0}</td>
                                            <td className="px-6 py-4">
                                                {user.isPetAdded ? (
                                                    <span className="text-green-600 font-semibold">Yes</span>
                                                ) : (
                                                    <span className="text-gray-500 font-semibold">No</span>
                                                )}
                                            </td>
                                            <td className="px-6 py-4">
                                                {petNames.length > 0 ? (
                                                    <div className="flex flex-nowrap gap-1">
                                                        {petNames.map((name, i) => (
                                                            <span key={i} className="bg-teal-100 text-teal-800 px-2 py-1 text-xs rounded-full">
                                                                {name}
                                                            </span>
                                                        ))}
                                                    </div>
                                                ) : (
                                                    <span className="text-gray-400">N/A</span>
                                                )}
                                            </td>
                                            
                                        </tr>
                                    );
                                })
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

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

export default AllAppUserlistPage;
