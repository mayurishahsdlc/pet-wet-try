import React, { useEffect, useState } from 'react';
import TableProvider from '../components/Tables/TableProvider';
import PaginationProvider from '../components/Tables/PaginationProvider';
import AppointmentsFilterSearchAdd from '../components/Tables/AppointmentsFilterSearchAdd';
import { apiGET, apiPOST } from '../utils/apiHelper';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

const Appointments = () => {
  const user = useSelector((state) => state.auth.user);
  const hospitalId = user?.hospitalDetails._id;
  const navigate = useNavigate();

  const [tableData, setTableData] = useState([]);
  const [rawData, setRawData] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalItems, setTotalItems] = useState(0);
  const [loading, setLoading] = useState(false);
  const [itemsPerPage] = useState(10);
  const columnNames = [
    { key: 'fitpezId', name: 'FitPiz ID', indexCol: true },
    { key: 'name', name: 'Name' },
    { key: 'date', name: 'Date' },
    { key: 'time', name: 'Time' },
    { key: 'doctor', name: 'Doctor' },
    { key: 'clinicId', name: 'Clinic ID' },
    { key: 'status', name: 'Status', actionColumn: true },
  ];

  const fetchAppointments = async (page = 1) => {
    try {
      setLoading(true);
      const response = await apiGET(
        `/doctor-appointment/get-all-appointments/${hospitalId}?limit=${itemsPerPage}&page=${page}`,
      );
      console.log(response)
      const rawData = response?.data?.data?.data || [];
      const totalCount = response?.data?.data?.totalCount || 0;

      setRawData(rawData);
      setTotalItems(totalCount);
      setTotalPages(Math.ceil(totalCount / itemsPerPage));

      const formattedData = rawData.map((item) => {
        const petDetails = item.petDetails || {
          petName: 'Unknown',
          petBreed: 'Unknown',
          gender: 'Unknown',
          age: 'N/A',
          _id: 'N/A',
        };
        const date = new Date(item.createdAt);
        const formattedDate = `${date.getFullYear()}-${String(
          date.getMonth() + 1,
        ).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;

        const formattedTime = `${String(date.getHours()).padStart(
          2,
          '0',
        )}:${String(date.getMinutes()).padStart(2, '0')}`;

        return {
          fitpezId: item._id || 'N/A',
          name: item.userDetails?.username || '-',
          date: formattedDate || 'N/A',
          time: formattedTime || 'N/A',
          doctor: item.vetDetails.fullname || '-',
          petname: petDetails.petName,
          gender: petDetails.gender,
          age: petDetails.age,
          breed: petDetails.petBreed,
          petId: petDetails._id,
          clinicId: item.hospitalId || 'N/A',
          status: item.appointmentStatus || 'Pending',
        };
      });

      setTableData(formattedData);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (hospitalId) {
      fetchAppointments(currentPage);
    }
  }, [hospitalId, currentPage]);

  const handleViewClick = (formattedRowData) => {
    const completeRowData = rawData.find(
      (item) => item._id === formattedRowData.fitpezId,
    );

    if (!completeRowData) {
      console.error('No matching raw data found for:', formattedRowData);
      return;
    }

    navigate('/treatment-info', { state: { rowData: completeRowData } });
  };

  const handlePageChange = (newPage) => {
    if (newPage >= 1 && newPage <= totalPages) {
      setCurrentPage(newPage);
    }
  };

  const handleFilterChange = (filter) => {
    console.log('Selected Filter:', filter);
    setCurrentPage(1);
  };

  const handleSearch = (query) => {
    console.log('Search Query:', query);
    setCurrentPage(1);
  };

  const handleAdd = () => {
    console.log('Add Appointment Clicked');
  };
  console.log("skdug",tableData)
  const updateStatus = async (appointmentId, newStatus) => {
    try {
      const response = await apiPOST(
        `/doctor-appointment/update-status/${appointmentId}`,
        { appointmentStatus: newStatus },
      );
      console.log('Status updated successfully:', response.data.code);
      if (response.data.code === 200) {
        toast.success('Status updated successfully!');
        fetchAppointments(currentPage);
      } else {
        toast.error(response?.data?.msg || 'Failed to update status');
      }
    } catch (error) {
      console.error('Error updating status:', error);
      toast.error('Failed to update appointment status');
    }
  };

  const handleStatusChange = async (appointmentId, newStatus) => {
    try {
      setTableData((prevData) =>
        prevData.map((item) =>
          item.fitpezId === appointmentId
            ? { ...item, status: newStatus }
            : item,
        ),
      );

      await updateStatus(appointmentId, newStatus);
    } catch (error) {
      console.error('Error updating status:', error);
    }
  };

  return (
    <div className="px-[20px]">
      <AppointmentsFilterSearchAdd
        onFilterChange={handleFilterChange}
        onSearch={handleSearch}
        onAdd={handleAdd}
      />

      {loading ? (
        <div>Loading appointments...</div>
      ) : (
        <>
          <TableProvider
            tableName="appointments"
            columnNames={columnNames}
            tableData={tableData}
            onViewClick={handleViewClick}
            onStatusChange={handleStatusChange}
          />
          <PaginationProvider
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={handlePageChange}
            showingText={`Showing ${Math.min(
              itemsPerPage,
              totalItems - (currentPage - 1) * itemsPerPage,
            )} of ${totalItems} entries`}
          />
        </>
      )}
    </div>
  );
};

export default Appointments;
