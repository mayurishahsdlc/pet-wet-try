import React, { useEffect, useState } from 'react';
import { apiGET } from '../utils/apiHelper';
import moment from 'moment';

const ClinicHolidayList = ({ hospitalId, isClinicHolidayListChanged }) => {
  const [holidayList, setHolidayList] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPage, setTotalPage] = useState(1);
  const [loading, setLoading] = useState(false);

  const fetchClinicHolidays = async () => {
    setLoading(true);
    try {
      const response = await apiGET(`/holiday/get-holidays-by-hospitalId/${hospitalId}?page=${page}&limit=10`);
      if (response.status === 200) {
        
        setHolidayList(response?.data?.data?.data || []);
        setTotalPage(response?.data?.data?.pagination?.totalPages || 1);
      }
    } catch (error) {
      console.error('Failed to fetch clinic holidays:', error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (hospitalId) {
      fetchClinicHolidays();
    }
  }, [hospitalId,isClinicHolidayListChanged, page]);

  return (
    <div className="mt-10 p-4">
      <h3 className="text-lg font-semibold mb-4">Your Added Holidays</h3>

      <div className="overflow-x-auto rounded-lg shadow-md bg-white">
        <table className="min-w-full bg-white border border-gray-200">
          <thead className="bg-blue-100 text-gray-700">
            <tr>
              <th className="px-4 py-2 text-left">Occasion</th>
              <th className="px-4 py-2 text-left">Date</th>
              <th className="px-4 py-2 text-left">State</th>
              <th className="px-4 py-2 text-left">Created At</th>
              <th className="px-4 py-2 text-left">Opening Time</th>
              <th className="px-4 py-2 text-left">Closing Time</th>
            </tr>
          </thead>
          <tbody>
            {holidayList.map((holiday, idx) => (
              <tr key={holiday._id} className={idx % 2 === 0 ? 'bg-gray-50' : 'bg-white'}>
                <td className="px-4 py-2">{holiday.occasion}</td>
                <td className="px-4 py-2">{moment(holiday.date).format("DD MMM YYYY")}</td>
                <td className="px-4 py-2">{holiday.state}</td>
                <td className="px-4 py-2">{moment(holiday.createdAt).format("DD/MM/YYYY")}</td>
                <td className="px-4 py-2">{holiday.openTime}</td>
                <td className="px-4 py-2">{holiday.closeTime}</td>
              </tr>
            ))}
            {holidayList.length === 0 && !loading && (
              <tr>
                <td colSpan="4" className="text-center py-4 text-gray-500">No holidays added for your clinic yet.</td>
              </tr>
            )}
            {loading && (
              <tr>
                <td colSpan="4" className="text-center py-4 text-gray-500">Loading...</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination Controls */}
      {holidayList.length > 0 && (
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
      )}
    </div>
  );
};

export default ClinicHolidayList;
