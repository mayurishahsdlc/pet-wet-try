import React, { useEffect, useState, useCallback } from 'react';
import TableProvider from '../components/Tables/TableProvider';
import PaginationProvider from '../components/Tables/PaginationProvider';
import AppointmentsFilterSearchAdd from '../components/Tables/AppointmentsFilterSearchAdd';
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { apiGET, apiPOST } from '../utils/apiHelper';
import { toast } from 'react-toastify';

const Appointments = () => {
  const user = useSelector((state) => state.auth.user);
  const hospitalId = user?.hospitalDetails?._id;
  const navigate = useNavigate();

  const [tableData, setTableData] = useState([]);

  const [rawData, setRawData] = useState([]);
  const [loading, setLoading] = useState(false);

  const [selectedPeriod, setSelectedPeriod] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalItems, setTotalItems] = useState(0);
  const [itemsPerPage, setItemsPerPage] = useState(50);

  const columnNames = [
    { key: 'ownername', name: 'Owner Name' },
    { key: "fitpezPetId", name: "Fitpez Pet ID" },
    { key: 'petname', name: 'Pet Name' },
    { key: "species", name: "Species", },
    { key: 'date', name: 'Date' },
    { key: 'time', name: 'Time' },
    { key: 'doctor', name: "Doctor Assigned" },
    { key: 'status', name: 'Appointment Status', actionColumn: true },
  ];

  const getDateRange = (period) => {
    const now = new Date();
    const start = new Date();
    const end = new Date();

    if (period === 'Today') {
      start.setHours(0, 0, 0, 0);
      end.setHours(23, 59, 59, 999);
    } else if (period === 'This Week') {
      const day = now.getDay(); // Sunday = 0
      const diffToMonday = day === 0 ? 6 : day - 1;
      start.setDate(now.getDate() - diffToMonday);
      start.setHours(0, 0, 0, 0);
      end.setDate(start.getDate() + 6);
      end.setHours(23, 59, 59, 999);
    } else if (period === 'This Month') {
      start.setDate(1);
      start.setHours(0, 0, 0, 0);
      end.setMonth(now.getMonth() + 1, 0);
      end.setHours(23, 59, 59, 999);
    }

    return {
      startDate: start.toISOString(),
      endDate: end.toISOString(),
    };
  };

  const fetchAppointments = async (page = 1, query = searchQuery, period = selectedPeriod) => {
    try {
      setLoading(true);
      let url = `/doctor-appointment/get-all-appointments/${hospitalId}?limit=${itemsPerPage}&page=${page}`;

      if (query) {
        url += `&search=${encodeURIComponent(query)}`;
      }

      if (period && period !== "All") {
        const { startDate, endDate } = getDateRange(period);
        url += `&startDate=${startDate}&endDate=${endDate}`;
      }

      const response = await apiGET(url);

      const rawData = response?.data?.data?.data || [];
      const pagination = response?.data?.data?.pagination || {};

      setRawData(rawData);
      setTotalItems(pagination.totalResults || 0);
      setTotalPages(pagination.totalPages || 1);
      setCurrentPage(pagination.currentPage || 1);
      setItemsPerPage(pagination.limit || 10);

      const formattedData = rawData.map((item) => {
        const petDetails = item.petDetails || {};
        const date = new Date(item.createdAt);
        const formattedDate = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
        const formattedTime = `${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`;

        const formatFullName = (userDetails) => {
          console.log(userDetails);
          
          const firstName = userDetails?.firstName?.trim();
          const surName = userDetails?.surName?.trim();

          if (firstName && surName) {
            return `${surName} ${firstName}`;
          } else if (surName) {
            return surName;
          } else if (firstName) {
            return firstName;
          } else {
            return "-";
          }
        };

        return {
          fitpezId: item._id || 'N/A',
          ownername: formatFullName(item?.userDetails) || '-',
          date: formattedDate,
          time: formattedTime,
          doctor: formatFullName(item.vetDetails) || '-',
          fitpezPetId: petDetails?._id || "-",
          petname: petDetails.petName || 'Unknown',
          species: petDetails?.petType || "-",
          gender: petDetails.gender || 'Unknown',
          age: petDetails.age || '-',
          breed: petDetails.petBreed || 'Unknown',
          petId: petDetails._id || '-',
          // clinicId: item.hospitalId || '-',
          status: item.appointmentStatus || 'Pending',
        };
      });

      setTableData(formattedData);
    } catch (error) {
      console.error('Error fetching appointments:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (hospitalId) {
      fetchAppointments(currentPage, searchQuery, selectedPeriod);
    }
  }, [hospitalId, currentPage, searchQuery, selectedPeriod]);


  const handleViewClick = (formattedRowData) => {
    const completeRowData = rawData.find(
      (item) => item._id === formattedRowData.fitpezId,
    );
    if (completeRowData) {
      navigate('/treatment-info', { state: { rowData: completeRowData } });
    }
  };

  const handlePageChange = (newPage) => {
    if (newPage !== currentPage && newPage >= 1 && newPage <= totalPages) {
      setCurrentPage(newPage);
    }
  };


  const handleFilterChange = (period) => {
    setSelectedPeriod(period);
    setCurrentPage(1);
  };

  const handleSearch = (query) => {
    setSearchQuery(query);
    setCurrentPage(1);
  };

  const handleAdd = () => {
    console.log('Add Appointment Clicked');
  };

  const updateStatus = async (appointmentId, newStatus) => {
    try {
      const response = await apiPOST(
        `/doctor-appointment/update-status/${appointmentId}`,
        { appointmentStatus: newStatus },
      );
      if (response?.data?.code === 200) {
        toast.success('Status updated successfully');
        fetchAppointments(currentPage, searchQuery, selectedPeriod);
      } else {
        toast.error(response?.data?.msg || 'Failed to update status');
      }
    } catch (error) {
      console.error('Error updating status:', error);
      toast.error('Error updating appointment status');
    }
  };

  const handleStatusChange = (appointmentId, newStatus) => {
    setTableData((prevData) =>
      prevData.map((item) =>
        item.fitpezId === appointmentId ? { ...item, status: newStatus } : item,
      ),
    );
    updateStatus(appointmentId, newStatus);
  };

  return (
    <div className="px-[20px]">
      <AppointmentsFilterSearchAdd
        onFilterChange={handleFilterChange}
        onSearch={handleSearch}
        onAdd={handleAdd}
      />

      {loading ? (
        <div>Loading Appointments...</div>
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
            totalItems={totalItems}
            itemsPerPage={itemsPerPage}
            onPageChange={handlePageChange}
            tableName="appointments"
          />
        </>
      )}
    </div>
  );
};

export default Appointments;