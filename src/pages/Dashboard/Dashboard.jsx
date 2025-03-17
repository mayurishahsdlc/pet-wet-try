import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import PetChart from '../../components/PetChart/index.jsx';
import EmployeeBarChart from '../../components/Chart/EmployeeBarChart/index.jsx';

const Dashboard = () => {
  const { user } = useSelector((state) => state.auth);

  return (
    <>
      <div className=" bg-primary rounded-lg ">
        <div className="grid grid-cols-[70%_30%] gap-[10px]">
          <div className="">
            <PetChart />
          </div>
          <div>
            <EmployeeBarChart />
          </div>
        </div>

      </div>
    </>
  );
};

export default Dashboard;
