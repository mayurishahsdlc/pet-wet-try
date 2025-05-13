import React, { useEffect, useState, useCallback } from 'react';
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
  const [loading, setLoading] = useState(false);

  const [selectedPeriod, setSelectedPeriod] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalItems, setTotalItems] = useState(0);
  const [itemsPerPage, setItemsPerPage] = useState(10);

  const columnNames = [
    { key: 'ownername', name: 'Owner Name' },
    { key: 'petname', name: 'Pet Name' },
    { key: 'date', name: 'Date' },
    { key: 'time', name: 'Time' },
    { key: 'doctor', name: "Doctor Assigned" },
    { key: 'status', name: 'Status', actionColumn: true },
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

  // const fetchAppointments = useCallback(
  //   async (page = 1, query = '', period = '') => {
  //     try {
  //       setLoading(true);
  //       let url = `/doctor-appointment/get-all-appointments/${hospitalId}?limit=${itemsPerPage}&page=${page}`;

  //       if (query) {
  //         url += `&search=${encodeURIComponent(query)}`;
  //       }

  //       if (period && period !== 'All') {
  //         const { startDate, endDate } = getDateRange(period);
  //         url += `&startDate=${startDate}&endDate=${endDate}`;
  //       }

  //       const response = await apiGET(url);
  //       const rawData = response?.data?.data?.data || [];
  //       const totalCount = response?.data?.data?.totalCount || 0;

  //       setRawData(rawData);
  //       setTotalItems(totalCount);
  //       setTotalPages(Math.ceil(totalCount / itemsPerPage));
  //       setCurrentPage(page);

  //       const formattedData = rawData.map((item) => {
  //         const petDetails = item.petDetails || {};
  //         const date = new Date(item.createdAt);
  //         const formattedDate = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
  //         const formattedTime = `${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`;

  //         return {
  //           fitpezId: item._id || 'N/A',
  //           ownername: item.userDetails?.userName || '-',
  //           date: formattedDate,
  //           time: formattedTime,
  //           doctor: item.vetDetails?.fullname || '-',
  //           petname: petDetails.petName || 'Unknown',
  //           gender: petDetails.gender || 'Unknown',
  //           age: petDetails.age || 'N/A',
  //           breed: petDetails.petBreed || 'Unknown',
  //           petId: petDetails._id || 'N/A',
  //           clinicId: item.hospitalId || 'N/A',
  //           status: item.appointmentStatus || 'Pending',
  //         };
  //       });

  //       setTableData(formattedData);
  //     } catch (error) {
  //       console.error('Error fetching appointments:', error);
  //       toast.error('Error loading appointments');
  //     } finally {
  //       setLoading(false);
  //     }
  //   },
  //   [hospitalId, itemsPerPage],
  // );

  // below latest

  // const fetchAppointments = async (page = 1, query = searchQuery, period = selectedPeriod) => {
  //   try {
  //     setLoading(true);
  //     let url = `/doctor-appointment/get-all-appointments/${hospitalId}?limit=${itemsPerPage}&page=${page}`;

  //     if (query) {
  //       url += `&search=${encodeURIComponent(query)}`;
  //     }

  //     if (period !== "" && period !== "All") {
  //       const { startDate, endDate } = getDateRange(period);
  //       url += `&startDate=${startDate}&endDate=${endDate}`;
  //     }

  //     const response = await apiGET(url);
  //     const rawData = response?.data?.data?.data || [];
  //     const pagination = response?.data?.pagination;

  //     setRawData(rawData);

  //     setCurrentPage(pagination?.currentPage || 1);
  //     setTotalPages(pagination?.totalPages || 1);
  //     setTotalItems(pagination?.totalResults || 0);
  //     setItemsPerPage(pagination?.limit || 10);

  //     const formattedData = rawData.map((item) => {
  //       const petDetails = item.petDetails || {
  //         petName: 'Unknown',
  //         petBreed: 'Unknown',
  //         gender: 'Unknown',
  //         age: 'N/A',
  //         _id: 'N/A',
  //       };
  //       const date = new Date(item.createdAt);
  //       const formattedDate = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
  //       const formattedTime = `${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`;

  //       return {
  //         fitpezId: item._id || 'N/A',
  //         ownername: item.userDetails?.userName || '-',
  //         date: formattedDate,
  //         time: formattedTime,
  //         doctor: item.vetDetails.fullname || '-',
  //         petname: petDetails.petName,
  //         gender: petDetails.gender,
  //         age: petDetails.age,
  //         breed: petDetails.petBreed,
  //         petId: petDetails._id,
  //         clinicId: item.hospitalId || 'N/A',
  //         status: item.appointmentStatus || 'Pending',
  //       };
  //     });

  //     setTableData(formattedData);
  //   } catch (error) {
  //     console.error('Error fetching data:', error);
  //   } finally {
  //     setLoading(false);
  //   }
  // };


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
      console.log(url);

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

        return {
          fitpezId: item._id || 'N/A',
          ownername: item.userDetails?.userName || '-',
          date: formattedDate,
          time: formattedTime,
          doctor: item.vetDetails?.fullname || '-',
          petname: petDetails.petName || 'Unknown',
          gender: petDetails.gender || 'Unknown',
          age: petDetails.age || 'N/A',
          breed: petDetails.petBreed || 'Unknown',
          petId: petDetails._id || 'N/A',
          clinicId: item.hospitalId || 'N/A',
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


  //   useEffect(() => {
  //   if (hospitalId) {
  //     fetchAppointments(currentPage, searchQuery, selectedPeriod);
  //   }
  //   // eslint-disable-next-line react-hooks/exhaustive-deps
  // }, [hospitalId, currentPage]); // Ensure no unwanted triggers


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



// import React, { useEffect, useState } from 'react';
// import TableProvider from '../components/Tables/TableProvider';
// import PaginationProvider from '../components/Tables/PaginationProvider';
// import AppointmentsFilterSearchAdd from '../components/Tables/AppointmentsFilterSearchAdd';
// import { apiGET, apiPOST } from '../utils/apiHelper';
// import { useSelector } from 'react-redux';
// import { useNavigate } from 'react-router-dom';
// import { toast } from 'react-toastify';

// const Appointments = () => {
//   const user = useSelector((state) => state.auth.user);
//   const hospitalId = user?.hospitalDetails._id;
//   const navigate = useNavigate();

//   const [tableData, setTableData] = useState([]);
//   const [rawData, setRawData] = useState([]);
//   const [currentPage, setCurrentPage] = useState(1);
//   const [totalPages, setTotalPages] = useState(1);
//   const [totalItems, setTotalItems] = useState(0);
//   const [loading, setLoading] = useState(false);
//   const [itemsPerPage] = useState(10);
//   const [selectedPeriod, setSelectedPeriod] = useState('');
//   const [searchQuery, setSearchQuery] = useState('');

//   const columnNames = [
//     { key: 'ownername', name: 'Owner Name' },
//     { key: 'petname', name: 'Pet Name' },
//     { key: 'date', name: 'Date' },
//     { key: 'time', name: 'Time' },
//     { key: 'doctor', name: "Doctor Assigned" },
//     { key: 'status', name: 'Status', actionColumn: true },
//   ];

//   const getDateRange = (period) => {
//     const now = new Date();
//     const start = new Date();
//     const end = new Date();

//     if (period === 'Today') {
//       start.setHours(0, 0, 0, 0);
//       end.setHours(23, 59, 59, 999);
//     } else if (period === 'This Week') {
//       const day = now.getDay(); // Sunday = 0
//       const diffToMonday = day === 0 ? 6 : day - 1;
//       start.setDate(now.getDate() - diffToMonday);
//       start.setHours(0, 0, 0, 0);
//       end.setDate(start.getDate() + 6);
//       end.setHours(23, 59, 59, 999);
//     } else if (period === 'This Month') {
//       start.setDate(1);
//       start.setHours(0, 0, 0, 0);
//       end.setMonth(now.getMonth() + 1, 0);
//       end.setHours(23, 59, 59, 999);
//     }

//     return {
//       startDate: start.toISOString(),
//       endDate: end.toISOString(),
//     };
//   };

//   const fetchAppointments = async (page = 1, query = searchQuery, period = selectedPeriod) => {
//     try {
//       setLoading(true);
//       let url = `/doctor-appointment/get-all-appointments/${hospitalId}?limit=${itemsPerPage}&page=${page}`;

//       if (query) {
//         url += `&search=${encodeURIComponent(query)}`;
//       }

//       if (period !== "" && period !== "All") {
//         console.log(period);

//         const { startDate, endDate } = getDateRange(period);
//         url += `&startDate=${startDate}&endDate=${endDate}`;
//       }

//       const response = await apiGET(url);
//       const rawData = response?.data?.data?.data || [];
//       const totalCount = response?.data?.data?.totalCount || 0;

//       setRawData(rawData);
//       setTotalItems(totalCount);
//       setTotalPages(Math.ceil(totalCount / itemsPerPage));

//       setCurrentPage(response.pagination.currentPage);
//       setTotalPages(response.pagination.totalPages);
//       setTotalResults(response.pagination.totalResults);
//       setLimit(response.pagination.limit);

//       const formattedData = rawData.map((item) => {
//         const petDetails = item.petDetails || {
//           petName: 'Unknown',
//           petBreed: 'Unknown',
//           gender: 'Unknown',
//           age: 'N/A',
//           _id: 'N/A',
//         };
//         const date = new Date(item.createdAt);
//         const formattedDate = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
//         const formattedTime = `${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`;

//         return {
//           fitpezId: item._id || 'N/A',
//           ownername: item.userDetails?.userName || '-',
//           date: formattedDate || 'N/A',
//           time: formattedTime || 'N/A',
//           doctor: item.vetDetails.fullname || '-',
//           petname: petDetails.petName,
//           gender: petDetails.gender,
//           age: petDetails.age,
//           breed: petDetails.petBreed,
//           petId: petDetails._id,
//           clinicId: item.hospitalId || 'N/A',
//           status: item.appointmentStatus || 'Pending',
//         };
//       });

//       setTableData(formattedData);
//     } catch (error) {
//       console.error('Error fetching data:', error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     if (hospitalId) {
//       fetchAppointments(currentPage);
//     }
//   }, [hospitalId, currentPage]);

//   const handleViewClick = (formattedRowData) => {
//     const completeRowData = rawData.find(
//       (item) => item._id === formattedRowData.fitpezId,
//     );

//     if (!completeRowData) {
//       console.error('No matching raw data found for:', formattedRowData);
//       return;
//     }

//     navigate('/treatment-info', { state: { rowData: completeRowData } });
//   };

//   const handlePageChange = (newPage) => {
//     if (newPage >= 1 && newPage <= totalPages) {
//       setCurrentPage(newPage);
//     }
//   };

//   const handleFilterChange = (period) => {
//     setSelectedPeriod(period);
//     setCurrentPage(1);
//     fetchAppointments(1, searchQuery, period);
//   };

//   const handleSearch = (query) => {
//     setSearchQuery(query);
//     setCurrentPage(1);
//     fetchAppointments(1, query, selectedPeriod);
//   };

//   const handleAdd = () => {
//     console.log('Add Appointment Clicked');
//   };

//   const updateStatus = async (appointmentId, newStatus) => {
//     try {
//       const response = await apiPOST(
//         `/doctor-appointment/update-status/${appointmentId}`,
//         { appointmentStatus: newStatus },
//       );
//       if (response.data.code === 200) {
//         toast.success('Status updated successfully!');
//         fetchAppointments(currentPage);
//       } else {
//         toast.error(response?.data?.msg || 'Failed to update status');
//       }
//     } catch (error) {
//       console.error('Error updating status:', error);
//       toast.error('Failed to update appointment status');
//     }
//   };

//   const handleStatusChange = async (appointmentId, newStatus) => {
//     try {
//       setTableData((prevData) =>
//         prevData.map((item) =>
//           item.fitpezId === appointmentId
//             ? { ...item, status: newStatus }
//             : item,
//         ),
//       );
//       await updateStatus(appointmentId, newStatus);
//     } catch (error) {
//       console.error('Error updating status:', error);
//     }
//   };

//   return (
//     <div className="px-[20px]">
//       <AppointmentsFilterSearchAdd
//         onFilterChange={handleFilterChange}
//         onSearch={handleSearch}
//         onAdd={handleAdd}
//       />

//       {loading ? (
//         <div>Loading appointments...</div>
//       ) : (
//         <>
//           <TableProvider
//             tableName="appointments"
//             columnNames={columnNames}
//             tableData={tableData}
//             onViewClick={handleViewClick}
//             onStatusChange={handleStatusChange}
//           />
//           <PaginationProvider
//             currentPage={currentPage}
//             totalPages={totalPages}
//             onPageChange={handlePageChange}
//             showingText={`Showing ${Math.min(
//               itemsPerPage,
//               totalItems - (currentPage - 1) * itemsPerPage,
//             )} of ${totalItems} entries`}
//           />
//         </>
//       )}
//     </div>
//   );
// };

// export default Appointments;
