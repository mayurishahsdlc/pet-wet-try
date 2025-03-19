import { IoSearchOutline } from 'react-icons/io5';
import React from 'react';
import userPic from "../../images/duser.png";
import { useLocation } from 'react-router-dom';
import bellIcon from '../../images/icon/bell_icon.svg';
import arrowDown from '../../images/icon/arrow_down.svg';
const Header = () => {

  const location = useLocation();
  const { pathname } = location;

  console.log(pathname);

  return (
    <>
      <header className={`flex items-center justify-between py-3 px-[30px] border-[#E9EBED] ${pathname === "/dashboard" ? "bg-white mb-8" : ""}`}>
        {
          pathname === "/appointments" ?
            <div>
              <span className='text-xl font-extrabold text-textsecondary2'>
                Appointments
              </span>
            </div>
            :
            <div className="relative">
              <span className="absolute text-textsecondary text-[17px] font-bold top-[15px] left-[15px]"><IoSearchOutline /></span>
              <input type="text" className="w-[230px] py-3 pl-10.5 pr-[20px] rounded-lg bg-primary text-textsecondary outline-none focus:ring-2 focus:ring-secondary2" placeholder="Search Anything" />
            </div>
        }
        <div>
        </div>
        <div className='flex gap-2'>

          <div className="bg-primary2 rounded-lg py-[5px] flex items-center justify-center gap-[14px]">
            <img src={bellIcon} alt="arrow down" className='px-3' />
          </div>
          <div className="bg-primary2 rounded-lg py-[5px] flex items-center justify-center pl-[5px] pr-[14px] gap-[14px]">
            <img src={userPic} alt="user profile picture" className="h-[32px] w-[32px]" />
            <span className='text-textsecondary text-sm'>Roman Clinic</span>
            <img src={arrowDown} alt="arrow down" />
          </div>
          </div>
      </header>
    </>
  )
}

export default Header;