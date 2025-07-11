import React, { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import PetChart from '../../components/Chart/PetChart/index.jsx';
import EmployeeBarChart from '../../components/Chart/EmployeeBarChart/index.jsx';
import EmpBirth from '../../components/EmpBirth/index.jsx';
import PetsCard from '../../components/PetsCard/index.jsx';
import AppointmentCard from '../../components/AppointmentCard/index.jsx';
import EmployeeAbsence from '../../components/EmployeeAbsence/index.jsx';
import TableProvider from '../../components/Tables/TableProvider.jsx';
import PaginationProvider from '../../components/Tables/PaginationProvider.jsx';
import { apiGET, apiPOST } from '../../utils/apiHelper.js';
import moment from 'moment';
import { toast } from 'react-toastify';

const Dashboard = () => {
  const { user } = useSelector((state) => state.auth);

  const columnNames = [
    { key: 'username', name: 'User name' },
    { key: 'date', name: 'Date' },
    { key: 'status', name: 'Status' },
    { key: 'id' },
  ];

  const [connectionRequestsList, setConnectionRequestsList] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalItems, setTotalItems] = useState(0);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [sortOrder, setSortOrder] = useState(1);
  const [loading, setLoading] = useState(false);

  // Check if connectionRequestsList is null or empty before mapping
  const tableData = connectionRequestsList?.length > 0 
    ? connectionRequestsList.map((connectionRequest) => {
        return {
          username: connectionRequest?.username,
          date: moment(connectionRequest?.createdAt).format('MM/DD/YYYY'),
          status: connectionRequest?.status,
          id: connectionRequest?._id,
        };
      })
    : [];

  const getPetConnectionRequests = async (page = currentPage) => {
    try {
      setLoading(true);
      const response = await apiGET(
        `/hospital-request/get-hospital-requests/?page=${page}&limit=${itemsPerPage}&sort[createdAt]=${sortOrder}`
      );

      if (response.status === 200) {
        setConnectionRequestsList(response.data.data.data);
        // Check response structure and extract pagination data
        console.log('API Response:', response.data);
        
        // Access pagination data correctly based on your API structure
        const total = response.data.data.total || 0;
        setTotalItems(total);
        
        // Calculate total pages properly
        const calculatedTotalPages = Math.ceil(total / itemsPerPage) || 1;
        setTotalPages(calculatedTotalPages);
        
        // Set current page from response or use passed page
        setCurrentPage(page);
      }
    } catch (error) {
      console.error('Error fetching connection requests:', error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getPetConnectionRequests(currentPage);
  }, [currentPage, itemsPerPage, sortOrder]);
  
  // For debugging
  useEffect(() => {
    console.log('Pagination State:', {
      currentPage,
      totalPages,
      totalItems,
      itemsPerPage
    });
  }, [currentPage, totalPages, totalItems, itemsPerPage]);

  // Ensure we're passing currentPage correctly to handlePageChange
  const handlePageChange = (newPage) => {
    console.log('Page change requested:', newPage, 'Current page:', currentPage);
    if (newPage !== currentPage && newPage >= 1 && newPage <= totalPages) {
      console.log('Setting new page to:', newPage);
      setCurrentPage(newPage);
    }
  };

  const acceptRequest = async (id) => {
    try {
      const response = await apiPOST(
        `/hospital-request/accept-hospital-request/${id}`
      );
      if (response?.status === 200) {
        toast.success('Request Approved Successfully');
        getPetConnectionRequests();
      } else {
        toast.error(response?.message || 'Something went wrong');
      }
    } catch (error) {
      console.error('Reset password error', error);
    }
  };

  const rejectRequest = async (id) => {
    try {
      const response = await apiPOST(
        `/hospital-request/reject-hospital-request/${id}`
      );
      if (response?.status === 200) {
        toast.success('Request Rejected Successfully');
        getPetConnectionRequests();
      } else {
        toast.error(response?.message || 'Something went wrong');
      }
    } catch (error) { 
      console.error('Reset password error', error);
    }
  };

  return (
    <>
      <div className="px-[20px] py-[20px] bg-primary rounded-lg">
        {/* Mobile Layout - Single column with Employee Appointment at bottom */}
        <div className="block lg:hidden">
          <div className="space-y-4">
            {/* Cards Row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
              <EmpBirth />
              <PetsCard />
              <AppointmentCard />
            </div>
            
            {/* Pet Chart */}
            <PetChart />
            
            {/* Connection Requests Table */}
            <div>
              {loading ? (
                <div>Loading connection requests...</div>
              ) : (
                <>
                  <TableProvider
                    tableName="connectionRequests"
                    columnNames={columnNames}
                    tableData={tableData}
                    acceptRequest={acceptRequest}
                    rejectRequest={rejectRequest}
                  >
                    <div className="font-semibold mt-4 mb-2 ml-5 text-black">
                      Connection Requests
                    </div>
                  </TableProvider>
                  <div className="hidden sm:block">
                    <div className="hidden sm:block">
                      <PaginationProvider
                        currentPage={currentPage}
                        totalPages={totalPages}
                        totalItems={totalItems}
                        itemsPerPage={itemsPerPage}
                        onPageChange={handlePageChange}
                        tableName="connectionRequests"
                      />
                    </div>
                  </div>
                </>
              )}
            </div>
            
            {/* Employee sections at bottom on mobile */}
            <div className="space-y-4">
              <EmployeeBarChart />
              <EmployeeAbsence />
            </div>
          </div>
        </div>

        {/* Desktop Layout - Two column layout */}
        <div className="hidden lg:block">
          <div className="grid grid-cols-[70%_30%] gap-[10px]">
            <div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-3">
                <EmpBirth />
                <PetsCard />
                <AppointmentCard />
              </div>
              <PetChart />
              <div className="mt-4">
                {loading ? (
                  <div>Loading connection requests...</div>
                ) : (
                  <>
                    <TableProvider
                      tableName="connectionRequests"
                      columnNames={columnNames}
                      tableData={tableData}
                      acceptRequest={acceptRequest}
                      rejectRequest={rejectRequest}
                    >
                      <div className="font-semibold mt-4 mb-2 ml-5 text-black">
                        Connection Requests
                      </div>
                    </TableProvider>
                    <PaginationProvider
                      currentPage={currentPage}
                      totalPages={totalPages}
                      totalItems={totalItems}
                      itemsPerPage={itemsPerPage}
                      onPageChange={handlePageChange}
                      tableName="connectionRequests"
                    />
                  </>
                )}
              </div>
            </div>
            <div>
              <EmployeeBarChart />
              <EmployeeAbsence />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Dashboard;