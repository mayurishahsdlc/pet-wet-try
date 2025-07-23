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
    { key: "fitpezPetId", name: "Fitpez Pet ID" },
    { key: "name", name: "Pet Name", },
    { key: "species", name: "Species", },
    { key: 'ownername', name: 'Owner Name' },
    // { key: "status", name: "Patient Status" },
    { key: "history", name: "Treatment History" }
  ]
  const { user } = useSelector((state) => state.auth);
  const [petPatientsList, setPetPatientsList] = useState(null);

  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalItems, setTotalItems] = useState(0);
  const [itemsPerPage, setItemsPerPage] = useState(10);

  const formatFullName = (userDetails) => {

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

  const handlePageChange = (newPage) => {
    if (newPage !== currentPage && newPage >= 1 && newPage <= totalPages) {
      setCurrentPage(newPage);
    }
  };

  const tableData = petPatientsList?.map((petPatient) => {
    console.log(petPatient);
    dayjs.extend(relativeTime);
    dayjs.extend(duration);
    return {
      fitpezPetId: petPatient?.petId,
      name: petPatient?.petDetail?.petName || "-",
      species: petPatient?.petDetail?.petType || "-",
      petId: petPatient?.petId,
      ownername: formatFullName(petPatient?.petOwner),
      status: petPatient?.isActive === true ? "active" : false,
      history: (
        <div className='flex gap-2'>
          <button
            onClick={() => navigate(`/treatment-history/${petPatient?.petId}`)}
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
        setPetPatientsList(response.data.data.patients);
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
          currentPage={currentPage}
          totalPages={totalPages}
          totalItems={totalItems}
          itemsPerPage={itemsPerPage}
          onPageChange={handlePageChange}
          tableName="vetlist"
        />
        {/* <PaginationProvider
          currentPage={3}
          totalPages={13}
        // onPageChange = {}
        /> */}
      </div>
    </div>
  )
}
export default PetList













