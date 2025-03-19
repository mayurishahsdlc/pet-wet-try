import { IoSearchOutline } from 'react-icons/io5';
import React from 'react';
import { useLocation } from 'react-router-dom';
import userPic from "../../images/duser.png";

const DASHBOARD_PATH = "/dashboard";
const CLINIC_PROFILE_PATH = "/clinic-profile";

const Header = () => {
  const location = useLocation();
  const isClinicProfile = location.pathname === CLINIC_PROFILE_PATH;
  const isDashboard = location.pathname === DASHBOARD_PATH;

  return (
    <header className={`flex items-center justify-between py-3 px-[30px] ${isClinicProfile ? 'bg-[#C4C4C4]' : isDashboard ? 'bg-white' : 'bg-[#F5F7F9]'}`}>
      <div className="relative">
        {isDashboard && (
          <>
            <span className="absolute text-textsecondary text-[17px] font-bold top-[15px] left-[15px]">
              <IoSearchOutline />
            </span>
            <input
              type="text"
              className="w-[230px] py-3 pl-10.5 pr-[20px] rounded-lg bg-primary text-textsecondary outline-none focus:ring-2 focus:ring-secondary2"
              placeholder="Search Anything"
            />
          </>
        )}
      </div>
      <div className="bg-[#F0F0F0] rounded-lg py-[5px] flex items-center justify-center pl-[5px] pr-[14px] gap-[14px]">
        <img src={userPic} alt="user profile picture" className="h-[32px] w-[32px]"/>
        <span>Roman Clinic</span>
      </div>
    </header>
  );
};

export default Header;
