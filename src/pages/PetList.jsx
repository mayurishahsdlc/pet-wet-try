import React, { useEffect, useState } from 'react'
import TableProvider from "../components/Tables/TableProvider";
import PaginationProvider from "../components/Tables/PaginationProvider";
import PetListSortFilterSearchAdd from "../components/Tables/PetListSortFilterSearchAdd";
import { useNavigate } from 'react-router-dom';
import { apiGET } from '../utils/apiHelper';
import dayjs from 'dayjs';
import relativeTime from "dayjs/plugin/relativeTime";
import duration from "dayjs/plugin/duration";
import { useSelector } from 'react-redux';

const PetList = () => {
  const navigate = useNavigate();

  const columnNames = [
    { key: "name", name: "Name", },
    { key: "petId", name: "Pet Id" },
    { key: "owner", name: "Owner" },
    { key: "status", name: "Status" },
    { key: "history", name: "History" }
  ]
  const { user } = useSelector((state) => state.auth);
  console.log(user?.hospitalDetails?._id);
  const [petPatientsList, setPetPatientsList] = useState(null);

  const tableData = petPatientsList?.map((petPatient) => {
    console.log(petPatient);
    dayjs.extend(relativeTime);
    dayjs.extend(duration);

    return {
      name: petPatient?.petDetail?.petName,
      petId: petPatient?.petId,
      owner: petPatient?.petOwner?.username,
      status: petPatient?.isActive === true ? "active" : false,
      history: (
        <div className='flex gap-2'>
          <button
            onClick={() => navigate(`/pet-patients/${petPatient?.petId}`)}
            className='text-[#4F46E5] text-[14px] font-[500]'
          >
            View Treatment History
          </button>
        </div>
      ),
    }
  })

  console.log(tableData);
  

  const getPetPatientList = async () => {
    try {
      const response = await apiGET(`/doctor-appointment/get-all-patient-by-hospital/${user?.hospitalDetails?._id}`);
      console.log(response?.data?.data);

      if (response.status == 200) {
        setPetPatientsList(response.data.data);
      }
    } catch (error) {
      console.error("Error fetching file details:", error.message);
    }
  };

  useEffect(() => {
    getPetPatientList();
  }, []);

  console.log(tableData)

  return (
    <div className='px-[20px]'>
      <div>
        <PetListSortFilterSearchAdd
          onAdd={() => navigate("/pet-patients/add")}
        />
      </div>
      <div>
        <TableProvider
          tableName="petlist"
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
  )
}

export default PetList