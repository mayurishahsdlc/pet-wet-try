import React from 'react';
import PetListSortFilterSearchAdd from '../../components/Tables/PetListSortFilterSearchAdd';
import TableProvider from '../../components/Tables/TableProvider';
import PaginationProvider from '../../components/Tables/PaginationProvider';
// import prescription from '../../images/prescription.svg';

const VetSchedule = () => {
  const tableData = [
    {
      name: 'John Doe',
      id: '12345',
      age: 5,
      treatment: 'Surgery',
      prescription: 'Prescription details here',
      status: 'Active',
    },
    {
      name: 'Jane Smith',
      id: '67890',
      age: 3,
      treatment: 'Therapy',
      prescription: 'Prescription details here',
      status: 'Active',
    },
  ];
  const columnNames = [
    { key: 'name', name: 'Name' },
    { key: 'id', name: 'ID' },
    { key: 'age', name: 'Age' },
    { key: 'treatment', name: 'Treatment' },
    { key: 'prescription', name: 'Prescription' },
    { key: 'status', name: 'Status' },
  ];
  return (
    <>
      <div className="px-[20px]">
        <div>
          <PetListSortFilterSearchAdd
            // onAdd={() => navigate('/pet-patients/add')}
            isSearchButtonDisable={false}
          />
        </div>
        <div>
          <TableProvider
            tableName="vetSchedule"
            columnNames={columnNames}
            tableData={tableData}
          />
        </div>
        <div>
          <PaginationProvider
            currentPage={3}
            totalPages={13}
            // onPageChange = {}
          />
        </div>
      </div>
    </>
  );
};

export default VetSchedule;
