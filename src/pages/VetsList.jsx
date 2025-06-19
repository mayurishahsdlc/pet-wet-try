import React, { useEffect, useState } from 'react';
import TableProvider from '../components/Tables/TableProvider';
import PaginationProvider from '../components/Tables/PaginationProvider';
import VetListSearchSortFilterAdd from '../components/Tables/VetListSearchSortFilterAdd';
import { useNavigate } from 'react-router-dom';
import { apiGET, apiPOST } from '../utils/apiHelper';
import dayjs from 'dayjs';
import utc from 'dayjs/plugin/utc';
import moment from 'moment';
import ConfirmationPopup from '../components/ConfirmationPopup';
import { toast } from 'react-toastify';

dayjs.extend(utc);

const VetsList = () => {
  const navigate = useNavigate();
  const [deleteId, setDeleteId] = useState(null);

  const columnNames = [
    { key: 'name', name: 'Name' },
    { key: 'department', name: 'Department' },
    { key: 'specialist', name: 'Specialist' },
    { key: 'workingHours', name: 'Working Hours' },
    { key: 'status', name: 'Availability' },
    { key: 'action', name: 'Action' },
    { key: 'id' },
  ];

  const [employeeList, setEmployeeList] = useState(null);

  const formatFullName = (vetDetails) => {

    const firstName = vetDetails?.firstName?.trim();
    const surName = vetDetails?.surName?.trim();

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

  const tableData = employeeList?.map((employee) => {

    console.log(employee?.regularDaysWorkingHrs);

    const formatFullName = (e) => `${e.surName || ""} ${e.firstName || ""} `.trim();

    const extractTime = (dateString) => {
      if (!dateString) return "00:00";
      return moment.utc(dateString).format("HH:mm");
    };

    const formatWeeklySchedule = (schedule) => {
      console.log(schedule);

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

    const workingSchedule = formatWeeklySchedule(employee?.regularDaysWorkingHrs?.weeklySchedule);
    console.log(workingSchedule);

    return {
      name: formatFullName(employee),
      id: employee?._id,
      department: "OPD",
      specialist: employee?.specialization,
      status: employee?.isActive === true ? "active" : false,
      workingHours: workingSchedule,
      action: true,
    };
  });
  // const tableData = employeeList?.map((employee) => {

  //   console.log(employee);


  //   const extractTime = (dateString) => {
  //     if (dateString == null) return '00:00';
  //     return moment.utc(dateString).format('HH:mm');
  //   };
  //   const { start, end } = employee?.genWorkingDaysHours?.hours || {};
  //   const extractedTime = `${extractTime(start)} - ${extractTime(end)}`;

  //   return {
  //     name: formatFullName(employee),
  //     id: employee?._id,
  //     department: 'OPD',
  //     specialist: employee?.specialization,
  //     status: employee?.isActive === true ? 'active' : false,
  //     workingHours: extractedTime ? extractedTime : 'no time',
  //     action: true,
  //   };
  // });
  const handleDelete = async () => {
    try {
      console.log('deleteId', deleteId);
      const response = await apiPOST(`/vet/delete-vetDetails/${deleteId}`);
      if (response.status === 200) {
        getEmployeeList();
        setDeleteId(null);
        toast.success('Employee deleted successfully!');
      }
    } catch (error) {
      toast.error('Error deleting employee!');
      setDeleteId(null);
      console.error('Error deleting vet:', error.message);
    }
  };

  const getEmployeeList = async () => {
    try {
      const response = await apiGET(`/vet/get-all-vets`);
      if (response.status == 200) {
        setEmployeeList(response.data.data);
      }
    } catch (error) {
      console.error('Error fetching file details:', error.message);
    }
  };

  useEffect(() => {
    getEmployeeList();
  }, []);

  return (
    <div className="px-[20px]">
      <div>
        <VetListSearchSortFilterAdd
          onAddVet={() => navigate('/vets/add')}
          onAddNurse={() => navigate('/nurse/add')}
        />
      </div>
      <div>
        <TableProvider
          tableName="vetlist"
          columnNames={columnNames}
          tableData={tableData}
          onDelete={(id) => setDeleteId(id)}
        />
      </div>
      <div>
        <PaginationProvider currentPage={3} totalPages={10} />
      </div>
      {deleteId && (
        <ConfirmationPopup
          message={'Are you sure you want to delete employee details'}
          btnMessage1={'Delete'}
          btnMessage2={'Cancle'}
          onConfirm={handleDelete}
          onCancel={() => setDeleteId(null)}
        />
      )}
    </div>
  );
};

export default VetsList;
