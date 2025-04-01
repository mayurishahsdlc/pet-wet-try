import React, { useEffect, useState } from 'react'
import TableProvider from "../components/Tables/TableProvider";
import PaginationProvider from "../components/Tables/PaginationProvider";
import PetListSortFilterSearchAdd from "../components/Tables/PetListSortFilterSearchAdd";
import { useNavigate } from 'react-router-dom';
import { apiGET } from '../utils/apiHelper';
import dayjs from 'dayjs';
import relativeTime from "dayjs/plugin/relativeTime";
import duration from "dayjs/plugin/duration";

const PetList = () => {
    const navigate = useNavigate();

    const columnNames = [
        { key: "name", name: "Name", },
        { key: "id", name: "ID" },
        { key: "age", name: "Age" },
        { key: "checkIn", name: "Check In" },
        { key: "treatment", name: "Treatment" },
        { key: "doctorAssigned", name: "Doctor Assigned" },
        { key: "status", name: "Status" },
    ]

    const [petPatientsList, setPetPatientsList] = useState(null);


  const tableData = petPatientsList?.map((petPatient) => {
    console.log(petPatient);
    
    dayjs.extend(relativeTime);
    dayjs.extend(duration);
    
    const getAge = (birthDate) => {
      const birth = dayjs(birthDate);
      const today = dayjs();
    
      let years = today.diff(birth, "year");
      let months = today.diff(birth.add(years, "year"), "month");
    
      if (years < 1) {
        return `${months} months`;
      } else if (months === 0) {
        return `${years} yr`;
      } else {
        return `${years} yr ${months} mo`;
      }
    };

    return {
      name: petPatient?.username,
      id: "123",
      age: getAge(petPatient?.birthDate),
      checkIn: petPatient.checkIn,
      treatment: petPatient.treatment,
      doctorAssigned: petPatient.doctorAssigned,
      status: petPatient?.isActive === true ? "active" : false,
    }
  })

   const getPetPatientList = async () => {
      try {
        const response = await apiGET(`/admin-actions/get-all-patient`);
        console.log(response);
        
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

    return (
        <div className='px-[20px]'>
            <div>
                <PetListSortFilterSearchAdd
                    onAdd={() => navigate("/pet-patients/add")}
                />
            </div>
            <div>
                <TableProvider
                    tableName = "petlist"
                    columnNames={columnNames}
                    tableData={tableData}
                />
            </div>
            <div>
                <PaginationProvider
                currentPage = {3}
                 totalPages = {13}
                // onPageChange = {}
                />
            </div>
        </div>
    )
}

export default PetList