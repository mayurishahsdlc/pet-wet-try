import React from 'react';
import profile from '../../images/vets/robert.svg';
const ClinicSchedule = () => {
  return (
    <>
      <div className="px-10">
        <div className="flex gap-10">
          <div className=" flex mt-10 bg-white w-50 h-auto rounded-lg shadow-lg p-4">
            <div className="flex flex-col gap-2 p-5">
              <img src={profile} alt="profile image" />
              <p>Dr. Stranger Kile</p>
            </div>
          </div>
          <div className=" flex mt-10 bg-white w-50 h-auto rounded-lg shadow-lg p-4">
            <div className="flex flex-col gap-2 p-5">
              <img src={profile} alt="profile image" />
              <p>Dr. Stranger Kile</p>
            </div>
          </div>
          <div className=" flex mt-10 bg-white w-50 h-auto rounded-lg shadow-lg p-4">
            <div className="flex flex-col gap-2 p-5">
              <img src={profile} alt="profile image" />
              <p>Dr. Stranger Kile</p>
            </div>
          </div>
          <div className=" flex mt-10 bg-white w-50 h-auto rounded-lg shadow-lg p-4">
            <div className="flex flex-col gap-2 p-5">
              <img src={profile} alt="profile image" />
              <p>Dr. Stranger Kile</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ClinicSchedule;
