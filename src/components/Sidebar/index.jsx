import React, { useRef, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ToggleMenuIcon } from '../../images/icon/Icon.jsx';
import logoInside from '../../images/icon/logo_internal.svg';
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
// import White from '../../images/sidebarIcons/_white.svg';
// import Dark from '../../images/sidebarIcons/_dark.svg';
import { IoPawOutline, IoSettingsOutline } from 'react-icons/io5';
import { FaHandHoldingMedical, FaUserDoctor } from 'react-icons/fa6';
import { CiCalendar } from 'react-icons/ci';
import { BiClinic } from 'react-icons/bi';
import { useSelector } from 'react-redux';

const sidebarConfig = {
  admin: [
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
      to: '/employees',
      iconWhite: vetsWhite,
      iconDark: vetsDark,
      label: 'Employees',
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
    {
      to: '/post',
      iconWhite: settingsWhite,
      iconDark: settingsDark,
      label: 'Posts',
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
      to: '/vet-Schedule',
      iconWhite: scheduleWhite,
      iconDark: scheduleDark,
      label: 'Schedule',
    },
    {
      to: '/pet-list',
      iconWhite: petPatientsWhite,
      iconDark: petPateintsDark,
      label: 'Pet List',
    },
    {
      to: '/clinic-profile',
      iconWhite: clinicProfileWhite,
      iconDark: clinicProfileDark,
      label: 'Clinic Profile',
    },
    {
      to: (vetId) => `/vets/vet-profile/${vetId}`,
      iconWhite: scheduleWhite,
      iconDark: scheduleDark,
      label: 'Vet Profile',
    },
    {
      to: '/post',
      iconWhite: settingsWhite,
      iconDark: settingsDark,
      label: 'Posts',
    },
    {
      to: '/requiest',
      iconWhite: settingsWhite,
      iconDark: settingsDark,
      label: 'Request',
    },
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
  const { role } = useSelector((state) => state.auth?.user || {});
  const sidebarLinks = sidebarConfig[role] || [];
  const user = useSelector((state) => state.auth?.user || {});
  const vetId = user?._id;
  console.log('user', user);
  console.log('vetId', vetId);

  return (
    <motion.div
      animate={{ width: sidebarOpen ? '' : '7.5rem' }}
      className="absolute left-0 top-0 z-50 h-screen overflow-y-hidden bg-white shadow-lg transition-all duration-300 lg:static 2xl:w-[358px] xl:w-[300px] lg:w-[250px] w-[300px]"
      ref={sidebarRef}
    >
      <div
        className={`flex flex-col h-full py-12 gap-13.5 ${
          sidebarOpen ? 'pl-6 pr-8 min-w-70' : 'px-[15px]'
        }`}
      >
        {/* Sidebar Header */}
        <div
          className={`flex items-center ${
            sidebarOpen ? 'gap-7.5 justify-end' : 'justify-center'
          }`}
        >
          {sidebarOpen && (
            <NavLink to="/dashboard">
              <img src={logoInside} alt="logo" />
            </NavLink>
          )}
          <button onClick={() => setSidebarOpen(!sidebarOpen)}>
            <ToggleMenuIcon classList={sidebarOpen ? '' : 'rotate-180'} />
          </button>
        </div>

        {/* Sidebar Links */}
        <nav className="flex flex-col gap-1">
          {sidebarLinks.map(({ to, iconWhite, iconDark, label }) => (
            <NavLink
              key={label}
              to={typeof to === 'function' ? to(vetId) : to}
              className={({ isActive }) =>
                `flex items-center gap-4 px-7 font-medium py-3 rounded-xl hover:bg-secondary2 hover:text-white transition-all ${
                  isActive ? 'bg-secondary2 text-white' : 'text-black'
                }`
              }
              onMouseEnter={() => setHovered(label)}
              onMouseLeave={() => setHovered(null)}
            >
              {({ isActive }) => (
                <>
                  {typeof iconWhite === 'string' ? (
                    <img
                      src={isActive || hovered === to ? iconWhite : iconDark}
                      className={`${label === 'Home' ? 'w-7' : 'w-7'}`}
                      alt="icon"
                    />
                  ) : (
                    React.cloneElement(
                      isActive || hovered === label ? iconWhite : iconDark,
                    )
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
