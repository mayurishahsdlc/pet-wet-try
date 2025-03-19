import React, { useEffect, useRef, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { RxDashboard } from "react-icons/rx";
import { IoPawOutline, IoSettingsOutline } from 'react-icons/io5';
import { motion } from "motion/react";
import { ToggleMenuIcon } from '../../images/icon/Icon.jsx';
import logoInside from '../../images/icon/logo_internal.svg';
import { FaHandHoldingMedical } from 'react-icons/fa';
import { FaUserDoctor } from 'react-icons/fa6';
import { CiCalendar } from 'react-icons/ci';
import { BiClinic, BiCloud } from 'react-icons/bi';

const Sidebar = ({ sidebarOpen, setSidebarOpen }) => {
  const location = useLocation();
  const { pathname } = location;
  const role = "user"; // or 'admin'

  const trigger = useRef(null);
  const sidebar = useRef(null);
  const storedSidebarExpanded = Boolean(localStorage.getItem("sidebar-expanded"));

  const [sidebarExpanded, setSidebarExpanded] = useState(
    storedSidebarExpanded === null ? false : storedSidebarExpanded === true
  );

  const styleLink = "sidebar-link flex justify-items-start rounded-xl items-center gap-4 text-[20px] px-7 py-[13px] hover:bg-secondary2 hover:text-white";


  return (
    <motion.div
      animate={{ width: sidebarOpen ? "358px" : "120px" }}
      className={`absolute left-0 top-0 z-50 h-screen overflow-y-hidden bg-white shadow-lg transition-all duration-300 lg:static`}
      ref={sidebar}
    >
      <div className={`flex flex-col h-full py-14 gap-13.5 ${sidebarOpen ? "pl-[30px] pr-[78px]" : "px-[15px]"}`}>
        {/* Sidebar Header */}
        <div className={`flex items-center ${sidebarOpen ? "gap-7.5 justify-end" : "justify-center"}`}>
          {sidebarOpen ? (
            <NavLink to="/dashboard" className="text-xl font-bold">
              {sidebarOpen && (<img src={logoInside} alt="logo" />)}
            </NavLink>
          ) : <></>}

          <button ref={trigger} onClick={() => setSidebarOpen(!sidebarOpen)} className="text-xl">
            {sidebarOpen ? <ToggleMenuIcon classList="" /> : <ToggleMenuIcon classList="rotate-180" />}
          </button>
        </div>

        {/* Sidebar Links */}
        <nav className="mt-4 flex flex-col gap-2">
          <NavLink
            to="/dashboard"
            className={`${styleLink} ${pathname === '/dashboard' ? 'bg-secondary2 text-white' : ''}`}
          >
            <RxDashboard className="text-[32px]" />
            {sidebarOpen && <span>Home</span>}
          </NavLink>
          <NavLink
            to="/appointments"
            className={`${styleLink} ${pathname === '/appointments' ? 'bg-secondary2 text-white' : ''}`}
          >
            <IoPawOutline className="text-[32px]" />
            {sidebarOpen && <span>Appointments</span>}
          </NavLink>
          <NavLink to="/pet-patients" className={styleLink}>
            <FaHandHoldingMedical className="text-[32px]" />
            {sidebarOpen && <span>Pet Patients</span>}
          </NavLink>
          <NavLink to="/pet-patients" className={styleLink}>
            <FaUserDoctor className="text-[32px]" />
            {sidebarOpen && <span>Vets</span>}
          </NavLink>
          <NavLink to="/pet-patients" className={styleLink}>
            <CiCalendar className="text-[32px]" />
            {sidebarOpen && <span>Scheduled</span>}
          </NavLink>
          <NavLink to="/pet-patients" className={styleLink}>
            <BiClinic className="text-[32px]" />
            {sidebarOpen && <span>Clinic Profile</span>}
          </NavLink>
          <NavLink to="/settings" className={styleLink}>
            <IoSettingsOutline className="text-[32px]" />
            {sidebarOpen && <span>Settings</span>}
          </NavLink>
        </nav>
      </div>
    </motion.div>
  );
};

export default Sidebar;
