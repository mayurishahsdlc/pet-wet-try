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

  const tableData = connectionRequestsList?.map((connectionRequest) => {
    return {
      username: connectionRequest?.username,
      date: moment(connectionRequest?.createdAt).format('MM/DD/YYYY'),
      status: connectionRequest?.status,
      id: connectionRequest?._id,
    };
  });

  const getPetConnectionRequests = async () => {
    try {
      const response = await apiGET(
        `/hospital-request/get-hospital-requests/?page=${1}&limit=${3}&sort[createdAt]=${1}`,
      );
      console.log(response);

      if (response.status == 200) {
        setConnectionRequestsList(response.data.data.data);
      }
    } catch (error) {
      console.error('Error fetching file details:', error.message);
    }
  };

  useEffect(() => {
    getPetConnectionRequests();
  }, []);

  const acceptRequest = async (id) => {
    try {
      const response = await apiPOST(
        `/hospital-request/accept-hospital-request/${id}`,
      );
      if (response?.status === 200) {
        toast.success('Request Approved Successfully');
        getPetConnectionRequests();
      } else {
        toast.error(response?.message || 'Something went wrong');
      }
    } catch (error) {
      console.error('Reset password error', error);
    } finally {
    }
  };

  const rejectRequest = async (id) => {
    try {
      const response = await apiPOST(
        `/hospital-request/reject-hospital-request/${id}`,
      );
      if (response?.status === 200) {
        toast.success('Request Rejected Successfully');
        getPetConnectionRequests();
      } else {
        toast.error(response?.message || 'Something went wrong');
      }
    } catch (error) {
      console.error('Reset password error', error);
    } finally {
    }
  };

  return (
    <>
      <div className="px-[20px] py-[20px] bg-primary rounded-lg ">
        <div className="grid grid-cols-[70%_30%] gap-[10px]">
          <div className="">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-3">
              <EmpBirth />
              <PetsCard />
              <AppointmentCard />
            </div>
            <PetChart />
            <div className='mt-4'>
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
              {connectionRequestsList?.length < 5 && (
                <PaginationProvider
                  tableName="connectionRequests"
                  currentPage={5}
                  totalPages={20}
                // onPageChange = {}
                />
              )}
            </div>
          </div>
          <div>
            <EmployeeBarChart />
            <EmployeeAbsence />
          </div>
        </div>
      </div>
    </>
  );
};

export default Dashboard;
