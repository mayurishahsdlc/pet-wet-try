import React, { useEffect, useState } from 'react';
import PetListSortFilterSearchAdd from '../../components/Tables/PetListSortFilterSearchAdd';
import TableProvider from '../../components/Tables/TableProvider';
import PaginationProvider from '../../components/Tables/PaginationProvider';
import { apiGET } from '../../utils/apiHelper';
import { toast } from 'react-toastify';
// import prescription from '../../images/prescription.svg';

const VetSchedule = () => {
  const [tableData, setTableData] = useState([]);
  // const tableData = [
  //   {
  //     name: 'John Doe',
  //     id: '12345',
  //     age: 5,
  //     treatment: 'Surgery',
  //     prescription: 'Prescription details here',
  //     status: 'Active',
  //   },
  //   {
  //     name: 'Jane Smith',
  //     id: '67890',
  //     age: 3,
  //     treatment: 'Therapy',
  //     prescription: 'Prescription details here',
  //     status: 'Active',
  //   },
  // ];
  const columnNames = [
    { key: 'name', name: 'Name' },
    { key: 'id', name: 'ID' },
    { key: 'age', name: 'Age' },
    { key: 'treatment', name: 'Treatment' },
    { key: 'prescription', name: 'Prescription' },
    { key: 'status', name: 'Status' },
  ];
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await apiGET('/vet/get-all-pet-list');

        if (response?.data?.status && response.data.code === 200) {
          console.log('Response:', response.data.status);
          const transformedData = response.data.data.map((item) => ({
            name: item.userDetails?.userName || 'N/A',
            id: item.petId || 'N/A',
            age: item.petDetails?.age || 'N/A',
            treatment:
              item.treatmentDetails?.diseaseDetails?.diagnosis ||
              'No treatment',
            prescription:
              item.treatmentDetails?.medication
                ?.map((m) => m.name)
                .join(', ') || 'None',
            status: item.treatmentDetails?.status ? 'Completed' : 'Pending',
          }));

          setTableData(transformedData);
        } else {
          console.log('Response: in else', response.data.status);

          // toast.info(response?.data?.data || 'No data available');
        }
      } catch (error) {
        console.log('Response: in catch', response.data.status);

        toast.error('Failed to fetch pet list');
        console.error('Fetch error:', error);
      }
    };

    fetchData();
  }, []);

  useEffect(() => {
    console.log('Table Data:');
  }, [])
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
            currentPage={1}
            totalPages={Math.ceil(tableData.length / 10)}
            onPageChange={(page) => console.log('Page changed', page)}
          />
        </div>
      </div>
    </>
  );
};

export default VetSchedule;
