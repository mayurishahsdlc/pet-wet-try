import React, { useRef, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ToggleMenuIcon } from '../../images/icon/Icon.jsx';
import logoInside from '../../images/icon/fitPezForVets.svg';
import dashboardWhite from '../../images/sidebarIcons/dashboard_white.svg';
import dashboardDark from '../../images/sidebarIcons/dashboard_dark.svg';
import appointmentsWhite from '../../images/sidebarIcons/appointments_white.svg';
import appointmentsDark from '../../images/sidebarIcons/appointments_dark.svg';
import petPatientsWhite from '../../images/sidebarIcons/petPatients_white.svg';
import petPateintsDark from '../../images/sidebarIcons/petPatients_dark.svg';
import vetsWhite from '../../images/sidebarIcons/vets_white.svg';
import vetsDark from '../../images/sidebarIcons/vets_dark.svg';
import scheduleWhite from '../../images/sidebarIcons/schedule_white.svg';
import scheduleDark from '../../images/sidebarIcons/schedule_dark.svg';
import clinicProfileWhite from '../../images/sidebarIcons/clinicProfile_white.svg';
import clinicProfileDark from '../../images/sidebarIcons/clinicProfile_dark.svg';
import settingsWhite from '../../images/sidebarIcons/settings_white.svg';
import settingsDark from '../../images/sidebarIcons/settings_dark.svg';
import { useSelector } from 'react-redux';
// import { FiMessageSquare } from 'react-icons/fi';
import { FiMessageSquare, FiGift, FiUsers, FiRss, FiCalendar, FiUserPlus, FiBell, FiSend } from 'react-icons/fi';
import { CiImport } from "react-icons/ci";



const sidebarConfig = {
  superadmin: [
    {
      to: '/superadmin-dashboard',
      iconWhite: dashboardWhite,
      iconDark: dashboardDark,
      label: 'Home',
    },
    {
      to: '/superadmin-all-hospital',
      iconWhite: clinicProfileWhite,
      iconDark: clinicProfileDark,
      label: 'Hospital list',
    },
    {
      to: '/superadmin-all-appuser',
      iconWhite: petPatientsWhite,
      iconDark: petPateintsDark,
      label: 'App Users',
    },
    {
      to: '/superadmin-post',
      icon: FiMessageSquare,
      label: 'Hazard Post',
    },
    {
      to: '/superadmin-offer-list',
      icon: FiGift,
      label: 'User-offer-List',
    },
    {
      to: '/superadmin-b2b-offer-list',
      icon: FiUsers,
      label: 'Client-Offer-List',
    },

    {
      to: '/superadmin-add-vet',
      icon: FiUserPlus,
      label: 'Add Vet',
    },

    // {
    //   to: '/superadmin-feed',
    //   iconWhite: settingsWhite,
    //   iconDark: settingsDark,
    //   label: 'Feed',
    // },
    {
      to: '/superadmin-holiday-list',
      icon: FiCalendar,
      label: 'Holidays',
    },
    {
      to: '/superadmin-notification',
      icon: FiBell,
      label: 'Notification',
    },
    {
      to: '/import-pois',
      icon: CiImport,
      label: 'Import POIs',
    },
  ],

  admin: [
    {
      to: '/dashboard',
      iconWhite: dashboardWhite,
      iconDark: dashboardDark,
      label: 'Home',
    },
    {
      to: '/vet-schedule',
      iconWhite: scheduleWhite,
      iconDark: scheduleDark,
      label: 'Schedule',
    },
    {
      to: '/appointments',
      iconWhite: appointmentsWhite,
      iconDark: appointmentsDark,
      label: 'Appointments',
    },
    {
      to: '/pet-patients',
      iconWhite: petPatientsWhite,
      iconDark: petPateintsDark,
      label: 'Pet Patients',
    },
    {
      to: '/employees',
      iconWhite: vetsWhite,
      iconDark: vetsDark,
      label: 'Employees',
    },
    {
      to: '/clinic-profile',
      iconWhite: clinicProfileWhite,
      iconDark: clinicProfileDark,
      label: 'Clinic Profile',
    },
    {
      to: '/post',
      icon: FiMessageSquare,
      label: 'Community',
    },
    {
      to: '/settings',
      iconWhite: settingsWhite,
      iconDark: settingsDark,
      label: 'Settings',
    },
  ],
  vet: [
    {
      to: '/vet-schedule',
      iconWhite: scheduleWhite,
      iconDark: scheduleDark,
      label: 'Schedule',
    },
    {
      to: '/pet-patients',
      iconWhite: petPatientsWhite,
      iconDark: petPateintsDark,
      label: 'Pet Patients',
    },
    {
      to: '/clinic-profile-vet',
      iconWhite: clinicProfileWhite,
      iconDark: clinicProfileDark,
      label: 'Clinic Profile',
    },
    {
      to: '/vet-profile',
      iconWhite: scheduleWhite,
      iconDark: scheduleDark,
      label: 'Vet Profile',
    },
    // {
    //   to: '/post',
    //   icon: FiMessageSquare,
    //   label: 'Posts',
    // },
    // {
    //   to: '/requiest',
    //   icon: FiSend,
    //   label: 'Request',
    // },

  ],
  nurse: [
    {
      to: '/dashboard',
      iconWhite: dashboardWhite,
      iconDark: dashboardDark,
      label: 'Home',
    },
    {
      to: '/appointments',
      iconWhite: appointmentsWhite,
      iconDark: appointmentsDark,
      label: 'Appointments',
    },
    {
      to: '/pet-patients',
      iconWhite: petPatientsWhite,
      iconDark: petPateintsDark,
      label: 'Pet Patients',
    },
    {
      to: '/schedule',
      iconWhite: scheduleWhite,
      iconDark: scheduleDark,
      label: 'Schedule',
    },
    {
      to: '/clinic-profile',
      iconWhite: clinicProfileWhite,
      iconDark: clinicProfileDark,
      label: 'Clinic Profile',
    },
  ],
};

const Sidebar = ({ sidebarOpen, setSidebarOpen }) => {
  const location = useLocation();
  const { pathname } = location;
  const sidebarRef = useRef(null);
  const [hovered, setHovered] = useState(null);
  const user = useSelector((state) => state.auth?.user);
  const role = user?.role;

  // Resolve dynamic `to` paths for vet role
  const sidebarLinks = (sidebarConfig[role] || []).map((link) => ({
    ...link,
    to: typeof link.to === 'function' ? link.to(user?.id) : link.to,
  }));

  return (
    <motion.div
      animate={{ width: sidebarOpen ? '' : '7.5rem' }}
      className="absolute left-0 top-0 z-50 h-screen overflow-y-hidden bg-white shadow-lg transition-all duration-300 lg:static 2xl:w-[300px] xl:w-[300px] lg:w-[250px] w-[300px]"
      ref={sidebarRef}
    >
      <div
        className={`flex flex-col h-full py-12 ${sidebarOpen ? 'pl-6 pr-6 min-w-70' : 'px-[15px]'}`}
      >
        {/* Sidebar Header */}
        <div
          className={`flex items-center ${sidebarOpen ? 'gap-6 justify-end' : 'justify-center'}`}
        >
          {sidebarOpen && (
            <NavLink to="/dashboard">
              <img src={logoInside} alt="logo" className='w-50' />
            </NavLink>
          )}
          <button onClick={() => setSidebarOpen(!sidebarOpen)}>
            <ToggleMenuIcon classList={sidebarOpen ? '' : 'rotate-180'} />
          </button>
        </div>

        {/* Sidebar Links */}
        <nav className="flex flex-col gap-1 mt-8 overflow-auto no-scrollbar">
          {sidebarLinks.map(({ to, iconWhite, icon: Icon, iconDark, label }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `flex items-center gap-4 px-6 font-medium py-3 rounded-xl transition-all 
                ${isActive ? 'bg-secondary2 text-white' : 'text-black hover:bg-secondary2 hover:text-white'}`
              }
              onMouseEnter={() => setHovered(to)}
              onMouseLeave={() => setHovered(null)}
            >
              {({ isActive }) => (
                <>
                  {Icon ? (
                    <Icon
                      className="w-6 h-6"
                      color={(isActive || hovered === to) ? '#ffffff' : '#000000'}
                    />
                  ) : (
                    <img
                      src={(isActive || hovered === to) ? iconWhite : iconDark}
                      className="w-7"
                      alt="icon"
                    />
                  )}

                  {sidebarOpen && <span>{label}</span>}
                </>
              )}

            </NavLink>
          ))}
        </nav>
      </div>
    </motion.div>
  );
};

export default Sidebar;
