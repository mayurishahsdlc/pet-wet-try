import { IoArrowBack, IoSearchOutline } from 'react-icons/io5';
import React from 'react';
import { matchPath, useLocation, useNavigate } from 'react-router-dom';
import ManageProfile from '../Sidebar/ManageProfile';
import backArrowicon from '../../images/icon/backarrow.svg';
import { ToggleMenuIcon } from '../../images/icon/Icon';

const DASHBOARD_PATH = '/dashboard';

const pageTitles = {
  '/appointments': 'Appointments',
  '/appointments/add': 'Add Appointment',
  '/pet-patients/add': 'Add Patient',
  '/pet-patients/update/:id': 'Update Patient',
  '/pet-patients/document-archive/:id': 'Document Archive',
  '/vets/add': 'Add Vet',
  '/vets/update/:id': 'Update Vet Details',
  '/nurse/add': 'Add Nurse',
  '/patients': 'Patients',
  '/settings': 'Settings',
  '/vet-schedule': 'Schedule',
  '/reports': 'Reports',
  '/pet-patients': 'Pet Patients',
  '/patient-management': 'Patient Management',
  '/employees': 'Employees',
  '/treatment-info': 'Treatment Information',
  '/vet-Schedule': 'Patient Schedule',
  '/superadmin-b2b-offer-list':'Offers',
  '/post': 'Community',
  '/clinic-profile': 'Clinic Profile',
  '/clinic-profile-vet' : 'Clinic Profile',
  '/vet-profile/:id': 'Vet Profile',
  '/vet-profile':'Vet Profile',
  '/treatment-history/:id': 'Pet Treatment History',
};

const Header = ({ sidebarOpen, setSidebarOpen }) => {
  const location = useLocation();
  const navigate = useNavigate();

  // const isProfile =
  //   matchPath('/clinic-profile', location.pathname) ||
  //   matchPath('/vet-profile/:id', location.pathname);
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
  // if (isProfile) {
  //   isSubpage = false;
  // }

  return (
    <header className="flex items-center justify-between py-2 px-5 bg-white">
      <div className="flex items-center gap-3">
        {/* Sidebar toggle icon */}
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="p-2 rounded-md hover:bg-gray-100"
        >
          <ToggleMenuIcon
            classList={`${sidebarOpen ? '' : 'rotate-180'} transition-transform duration-300`}
          />
        </button>

        {/* Search bar or Title */}
        {isDashboard ? (
          <div className="relative">
            <span className='text-textsecondary2 font-bold text-lg'>Dashboard</span>
            {/* <span className="absolute text-textsecondary text-[15px] font-bold top-[9px] left-[15px]">
              <IoSearchOutline />
            </span>
            <input
              type="text"
              className="py-2 pl-10.5 text-xs w-[9.5rem] md:w-full rounded-xl bg-[#F0F0F0] text-textsecondary outline-none focus:ring-2 focus:ring-secondary2"
              placeholder="Search Anything"
            /> */}
          </div>
        ) : (
          <h2 className="text-textsecondary2 font-bold text-lg flex items-center gap-x-4">
            {/* {isSubpage && (
              <button onClick={() => navigate(-1)} className="">
                <img src={backArrowicon} alt="back" className="w-5" />
              </button>
            )} */}
            {title}
          </h2>
        )}
      </div>

      <ManageProfile />
    </header>
  );
};

export default Header;
