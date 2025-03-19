import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import PetChart from '../../components/Chart/PetChart/index.jsx';
import EmployeeBarChart from '../../components/Chart/EmployeeBarChart/index.jsx';
import EmpBirth from '../../components/EmpBirth/index.jsx';
import PetsCard from '../../components/PetsCard/index.jsx';
import AppointmentCard from '../../components/AppointmentCard/index.jsx';
import EmployeeAbsence from '../../components/EmployeeAbsence/index.jsx';

const Dashboard = () => {
  const { user } = useSelector((state) => state.auth);

  return (
    <>
      <div className="p-[30px] bg-primary rounded-lg ">
        <div className="grid grid-cols-[70%_30%] gap-[10px]">
          <div className="">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-[14px]">
              <EmpBirth />
              <PetsCard />
              <AppointmentCard />
            </div>
            <PetChart />
          </div>
          <div>
            <EmployeeBarChart />
            <EmployeeAbsence />
          </div>
        </div>

      </div>
    </>
  );
};

export default Dashboard;
