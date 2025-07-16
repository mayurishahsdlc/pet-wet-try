import React, { useEffect, useState } from 'react';
import TableProvider from '../components/Tables/TableProvider';
import PaginationProvider from '../components/Tables/PaginationProvider';
import VetListSearchSortFilterAdd from '../components/Tables/VetListSearchSortFilterAdd';
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { apiGET, apiPOST } from '../utils/apiHelper';
import ConfirmationPopup from '../components/ConfirmationPopup';
import { toast } from 'react-toastify';
import moment from 'moment';

const VetsList = () => {
  const navigate = useNavigate();
  const user = useSelector((state) => state.auth.user);
  const hospitalId = user?.hospitalDetails?._id;

  const [deleteId, setDeleteId] = useState(null);
  const [rawData, setRawData] = useState([]);
  const [tableData, setTableData] = useState([]);

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRole, setSelectedRole] = useState('All');
  const [loading, setLoading] = useState(false);

  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalItems, setTotalItems] = useState(0);
  const [itemsPerPage, setItemsPerPage] = useState(10);

  const columnNames = [
    { key: 'name', name: 'Name' },
    { key: 'department', name: 'Department' },
    { key: 'specialist', name: 'Specialist' },
    { key: 'workingHours', name: 'Working Hours' },
    { key: 'status', name: 'Availability' },
    { key: 'role', name: 'Role' },
    { key: 'action', name: 'Action' },
    { key: 'id' },
  ];

  const extractTime = (dateString) => {
    if (!dateString) return "00:00";
    return moment.utc(dateString).format("HH:mm");
  };

  const formatWeeklySchedule = (schedule) => {
    if (!schedule) return "no time";
    return Object.entries(schedule)
      .map(([day, slots]) => {
        if (!slots?.length) return null;
        const times = slots
          .map(({ startTime, endTime }) => `${extractTime(startTime)} - ${extractTime(endTime)}`)
          .join(", ");
        return `${day}: ${times}`;
      })
      .filter(Boolean)
      .join(" / ");
  };

  const formatFullName = (vetDetails) => {
    const firstName = vetDetails?.firstName?.trim();
    const surName = vetDetails?.surName?.trim();
    return [surName, firstName].filter(Boolean).join(' ') || '-';
  };

  const fetchVets = async (page = 1, query = '', role = 'All') => {
    try {
      setLoading(true);
      let url = `/vet/get-all-vets/${hospitalId}?limit=${itemsPerPage}&page=${page}`;
      if (query) url += `&search=${encodeURIComponent(query)}`;
      if (role !== 'All') url += `&role=${role}`;

      const response = await apiGET(url);
      const raw = response?.data?.data?.data || [];
      const pagination = response?.data?.data?.pagination || {};

      setRawData(raw);
      setTotalItems(pagination.totalResults || 0);
      setTotalPages(pagination.totalPages || 1);
      setCurrentPage(pagination.currentPage || 1);
      setItemsPerPage(pagination.limit || 10);

      const formatted = raw.map((emp) => ({
        name: formatFullName(emp),
        id: emp?._id,
        department: "OPD",
        specialist: emp?.specialization,
        role: emp?.role ? emp.role.charAt(0).toUpperCase() + emp.role.slice(1).toLowerCase() : '',
        status: emp?.isActive === true ? "active" : false,
        workingHours: formatWeeklySchedule(emp?.regularDaysWorkingHrs?.weeklySchedule),
        action: true,
      }));

      setTableData(formatted);
    } catch (error) {
      console.error('Error fetching vets:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    try {
      const response = await apiPOST(`/vet/delete-vetDetails/${deleteId}`);
      if (response.status === 200) {
        toast.success('Employee deleted successfully!');
        fetchVets(currentPage, searchQuery, selectedRole);
        setDeleteId(null);
      }
    } catch (error) {
      toast.error('Error deleting employee!');
      setDeleteId(null);
      console.error('Error deleting vet:', error.message);
    }
  };

  const handleSearch = (query) => {
    setSearchQuery(query);
    setCurrentPage(1);
  };

  const handleFilterByRole = (role) => {
    setSelectedRole(role);
    setCurrentPage(1);
  };

  const handlePageChange = (newPage) => {
    if (newPage !== currentPage && newPage >= 1 && newPage <= totalPages) {
      setCurrentPage(newPage);
    }
  };


  useEffect(() => {
    if (hospitalId) {
      fetchVets(currentPage, searchQuery, selectedRole);
    }
  }, [hospitalId, currentPage, searchQuery, selectedRole]);

  return (
    <div className="px-[20px]">
      <VetListSearchSortFilterAdd
        onSearch={handleSearch}
        onFilterByRole={handleFilterByRole}
        onAddVet={() => navigate('/vets/add')}
        onAddNurse={() => navigate('/nurse/add')}
      />

      {loading ? (
        <div>Loading vets...</div>
      ) : (
        <>
          <TableProvider
            tableName="vetlist"
            columnNames={columnNames}
            tableData={tableData}
            onDelete={(id) => setDeleteId(id)}
          />
          <PaginationProvider
            currentPage={currentPage}
            totalPages={totalPages}
            totalItems={totalItems}
            itemsPerPage={itemsPerPage}
            onPageChange={handlePageChange}
            tableName="vetlist"
          />
        </>
      )}

      {deleteId && (
        <ConfirmationPopup
          message="Are you sure you want to delete employee details?"
          btnMessage1="Delete"
          btnMessage2="Cancel"
          onConfirm={handleDelete}
          onCancel={() => setDeleteId(null)}
        />
      )}
    </div>
  );
};

export default VetsList;


// import React, { useEffect, useState } from 'react';
// import TableProvider from '../components/Tables/TableProvider';
// import PaginationProvider from '../components/Tables/PaginationProvider';
// import VetListSearchSortFilterAdd from '../components/Tables/VetListSearchSortFilterAdd';
// import { useSelector } from 'react-redux';
// import { useNavigate } from 'react-router-dom';
// import { apiGET } from '../utils/apiHelper';

// const Employees = () => {
//   const user = useSelector((state) => state.auth.user);
//   const hospitalId = user?.hospitalDetails?._id;
//   const navigate = useNavigate();

//   const [tableData, setTableData] = useState([]);
//   const [rawData, setRawData] = useState([]);

//   const [searchQuery, setSearchQuery] = useState('');
//   const [selectedRole, setSelectedRole] = useState('All');

//   console.log(searchQuery);


//   const [loading, setLoading] = useState(false);
//   const [currentPage, setCurrentPage] = useState(1);
//   const [totalPages, setTotalPages] = useState(1);
//   const [totalItems, setTotalItems] = useState(0);
//   const [itemsPerPage, setItemsPerPage] = useState(50);

//   const columnNames = [
//     { key: 'name', name: 'Name' },
//     { key: 'email', name: 'Email' },
//     { key: 'phone', name: 'Phone' },
//     { key: 'role', name: 'Role' },
//     { key: 'status', name: 'Status', actionColumn: true },
//   ];

//   const formatFullName = (vetDetails) => {

//     const firstName = vetDetails?.firstName?.trim();
//     const surName = vetDetails?.surName?.trim();

//     if (firstName && surName) {
//       return `${surName} ${firstName}`;
//     } else if (surName) {
//       return surName;
//     } else if (firstName) {
//       return firstName;
//     } else {
//       return "-";
//     }
//   };

//   const fetchEmployees = async (page = 1, query = '', role = 'All') => {
//     try {
//       setLoading(true);

//       let url = `/vet/get-all-vets/${hospitalId}?limit=${itemsPerPage}&page=${page}`;

//       if (query) url += `&search=${encodeURIComponent(query)}`;
//       if (role !== 'All') url += `&role=${role}`;

//       const response = await apiGET(url);

//       const raw = response?.data?.data?.data || [];
//       const pagination = response?.data?.data?.pagination || {};

//       setRawData(raw);
//       setTotalItems(pagination.totalResults || 0);
//       setTotalPages(pagination.totalPages || 1);
//       setCurrentPage(pagination.currentPage || 1);
//       setItemsPerPage(pagination.limit || 10);

         
//        const formatWeeklySchedule = (schedule) => {
//       console.log(schedule);

//       if (!schedule) return "no time";

//       return Object.entries(schedule)
//         .map(([day, slots]) => {
//           if (!slots?.length) return null;
//           const times = slots
//             .map(({ startTime, endTime }) => `${extractTime(startTime)} - ${extractTime(endTime)}`)
//             .join(", ");
//           return `${day}: ${times}`;
//         })
//         .filter(Boolean)
//         .join(" / ");
//     };
//       const workingSchedule = formatWeeklySchedule(emp?.regularDaysWorkingHrs?.weeklySchedule);


//       const formatted = raw.map((emp) => ({
//         name: formatFullName(emp),
//         id: emp?._id,
//         department: "OPD",
//         specialist: emp?.specialization,
//         status: emp?.isActive === true ? "active" : false,
//         workingHours: workingSchedule,
//         action: true,
//       }));

//       setTableData(formatted);
//     } catch (err) {
//       console.error('Error fetching employees:', err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     if (hospitalId) {
//       fetchEmployees(currentPage, searchQuery, selectedRole);
//     }
//   }, [hospitalId, currentPage, searchQuery, selectedRole]);

//   const handleSearch = (query) => {
//     setSearchQuery(query);
//     setCurrentPage(1);
//   };

//   const handleFilterByRole = (role) => {
//     setSelectedRole(role);
//     setCurrentPage(1);
//   };

//   const handlePageChange = (newPage) => {
//     if (newPage !== currentPage && newPage >= 1 && newPage <= totalPages) {
//       setCurrentPage(newPage);
//     }
//   };

//   const handleViewClick = (row) => {
//     const fullData = rawData.find(emp => emp._id === row.id);
//     navigate('/employee-details', { state: { rowData: fullData } });
//   };

//   const handleAddVet = () => navigate('/employees/add?role=vet');
//   const handleAddNurse = () => navigate('/employees/add?role=nurse');

//   return (
//     <div className="px-[20px]">
//       <VetListSearchSortFilterAdd
//         onSearch={handleSearch}
//         onFilterByRole={handleFilterByRole}
//         onAddVet={handleAddVet}
//         onAddNurse={handleAddNurse}
//       />

//       {loading ? (
//         <div>Loading employees...</div>
//       ) : (
//         <>
//           <TableProvider
//             tableName="employees"
//             columnNames={columnNames}
//             tableData={tableData}
//             onViewClick={handleViewClick}
//           />
//           <PaginationProvider
//             currentPage={currentPage}
//             totalPages={totalPages}
//             totalItems={totalItems}
//             itemsPerPage={itemsPerPage}
//             onPageChange={handlePageChange}
//             tableName="employees"
//           />
//         </>
//       )}
//     </div>
//   );
// };

// export default Employees;
