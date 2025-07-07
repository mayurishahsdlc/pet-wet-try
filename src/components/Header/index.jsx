import { IoArrowBack, IoSearchOutline } from 'react-icons/io5';
import React from 'react';
import { matchPath, useLocation, useNavigate } from 'react-router-dom';
import userPic from '../../images/duser.png';
import backArrowicon from '../../images/icon/backarrow.svg';
import ManageProfile from '../Sidebar/ManageProfile';
const DASHBOARD_PATH = '/dashboard';
const CLINIC_PROFILE_PATH = ['/clinic-profile', '/vets/vet-profile/:id'];

// Define titles for each route
const pageTitles = {
  '/appointments': 'Appointments',
  '/appointments/add': 'Add Appointment',
  '/pet-patients/add': 'Add Patient',
  '/vets/add': 'Add Vet',
  '/vets/update/:id': 'Update Vet Details',
  '/nurse/add': 'Add Nurse',
  '/patients': 'Patients',
  '/settings': 'Settings',
  '/vet-schedule': 'Schedule',
  '/reports': 'Reports',
  '/pet-patients': 'Pet List',
  '/employees': 'Employees',
  '/treatment-info': 'Treatment Information',
  '/vet-Schedule': 'Patient Schedule',
  '/post' : 'Vet Community Feed',
  '/clinic-profile' : 'Clinic Profile',
};

const Header = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const isProfile =
    matchPath('/clinic-profile', location.pathname) ||
    matchPath('/vets/vet-profile/:id', location.pathname);
  const isDashboard = location.pathname === DASHBOARD_PATH;

  const matchRoute = (pathname) => {
    for (const key in pageTitles) {
      const regex = new RegExp('^' + key.replace(/:\w+/g, '[^/]+') + '$');
      if (regex.test(pathname)) {
        return pageTitles[key];
      }
    }
    return '';
  };

  const title = matchRoute(location.pathname);
  let isSubpage = location.pathname.split('/').length > 2;
  if (isProfile) {
    isSubpage = false;
  }

  return (
    <header
      className={`flex items-center justify-between py-2 px-5 bg-white`}
    >
      <div className="relative">
        {isDashboard ? (
          <>
            <span className="absolute text-textsecondary text-[15px] font-bold top-[9px] left-[15px]">
              <IoSearchOutline />
            </span>
            <input
              type="text"
              className=" py-2 pl-10.5 text-xs rounded-xl bg-[#F0F0F0] text-textsecondary outline-none focus:ring-2 focus:ring-secondary2"
              placeholder="Search Anything"
            />
          </>
        ) : (
          <>
            <h2 className="text-textsecondary2 font-bold text-lg flex items-center gap-x-4">
              {isSubpage && (
                <button onClick={() => navigate(-1)} className="">
                  <img src={backArrowicon} alt="back" className="w-5" />
                </button>
              )}
              {title}
            </h2>
          </>
        )}
      </div>
      <ManageProfile />
    </header>
  );
};

export default Header;
