import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { apiGET } from '../../utils/apiHelper';
import moment from 'moment';

const HolidayList = () => {
    const navigate = useNavigate();
    const [stateName, setStateName] = useState('');
    const [stateList, setStateList] = useState([]);
    const [page, setPage] = useState(1);
    const [list, setList] = useState([]);
    const [totalPage, setTotalPage] = useState(1);
    const [loading, setLoading] = useState(false);

    const handleClick = () => {
        navigate('/superadmin-holiday-add');
    };

    const getFileDetails = async () => {
        setLoading(true);
        try {
            const response = await apiGET(
                `/holiday/get-holidaies-statewise?filter={state:${stateName}}&page=${page}&limit=10`
            );
            if (response.status === 200) {
                setList(response?.data?.data?.holidays || []);
                setTotalPage(response?.data?.data?.totalPages || 1);
            }
        } catch (error) {
            console.error("Error fetching holiday details:", error.message);
        } finally {
            setLoading(false);
        }
    };

    const getStateList = async () => {
        try {
            const response = await apiGET(`/holiday/get-statename`);
            if (response.status === 200) {
                setStateList(response?.data?.data || []);
            }
        } catch (error) {
            console.error("Error fetching state list:", error.message);
        }
    };

    useEffect(() => {
        getFileDetails();
    }, [stateName, page]);

    useEffect(() => {
        getStateList();
    }, []);

    return (
        <div className="p-4">
            <div className="flex flex-col gap-2 md:flex-row justify-between items-center mb-4">
                <h2 className="text-xl font-semibold">State-wise Holidays</h2>
                <button
                    onClick={handleClick}
                    className='bg-[#0BD7EC] hover:bg-[#0ac2d5] transition-colors duration-300 py-2 px-6 rounded-full text-white text-sm flex items-center gap-2 shadow-md'
                >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
                    </svg>
                    Add Holiday
                </button>
            </div>

            {/* Dropdown Filter */}
            <div className="mb-4">
                <label className="block mb-2 text-sm font-medium text-gray-700">Filter by State</label>
                <select
                    className="w-full md:w-64 border rounded-lg px-3 py-2 text-sm 
             focus:outline-none focus:ring-1 focus:ring-secondary2 focus:border-secondary2"
                    value={stateName}
                    onChange={(e) => {
                        setPage(1);
                        setStateName(e.target.value);
                    }}
                >
                    <option value="">All States</option>
                    {stateList.map((state, idx) => (
                        <option key={idx} value={state}>
                            {state}
                        </option>
                    ))}
                </select>

            </div>

            {/* Table */}
            <div className="overflow-x-auto rounded-lg shadow-md">
                <table className="min-w-full bg-white border border-gray-200">
                    <thead className="bg-teal-600 text-white">
                        <tr>
                            <th className="px-4 py-2 text-left">State</th>
                            <th className="px-4 py-2 text-left">Occasion</th>
                            <th className="px-4 py-2 text-left">Date</th>
                            <th className="px-4 py-2 text-left">Created At</th>
                        </tr>
                    </thead>
                    <tbody>
                        {list.map((item, idx) => (
                            <tr key={item._id} className={idx % 2 === 0 ? 'bg-gray-50' : 'bg-white'}>
                                <td className="px-4 py-2 font-medium">{item.state}</td>
                                <td className="px-4 py-2">{item.occasion}</td>
                                <td className="px-4 py-2">{moment(item.date).format('DD MMM YYYY')}</td>
                                <td className="px-4 py-2">{moment(item.createdAt).format('DD/MM/YYYY')}</td>
                            </tr>
                        ))}
                        {list.length === 0 && (
                            <tr>
                                <td colSpan="4" className="text-center py-4 text-gray-500">No data found</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            {/* Pagination */}
            <div className="flex justify-end gap-4 items-center mt-4">
                <button
                    className="px-4 py-1 rounded border disabled:opacity-40"
                    onClick={() => setPage(prev => Math.max(prev - 1, 1))}
                    disabled={page <= 1}
                >
                    Previous
                </button>
                <span className="text-sm">Page {page} of {totalPage}</span>
                <button
                    className="px-4 py-1 rounded border disabled:opacity-40"
                    onClick={() => setPage(prev => prev + 1)}
                    disabled={page >= totalPage}
                >
                    Next
                </button>
            </div>
        </div>
    );
};

export default HolidayList;
