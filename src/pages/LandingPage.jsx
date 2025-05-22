import React from "react";
import { Outlet, useLocation, useNavigate } from "react-router-dom";
import { FaPaw, FaUserShield, FaUserMd, FaUserNurse } from "react-icons/fa";

const LandingPage = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const isLoginRoot = location.pathname === "/login";

  return (
    <div className="min-h-screen bg-gradient-to-br from-white to-blue-50 flex flex-col items-center justify-center px-6">
      {isLoginRoot ? (
        <div className="text-center space-y-8">
          <div className="flex items-center justify-center space-x-3 text-[#30d5c8]">
            <FaPaw size={40} />
            <h1 className="text-4xl font-bold text-gray-800">Welcome to FitPez</h1>
          </div>

          <p className="text-gray-600 max-w-md mx-auto text-lg">
            A smart platform for veterinary clinics to manage staff, appointments,
            and patients with ease. Join us today and simplify your workflow.
          </p>

          <div className="grid gap-4 md:grid-cols-3 max-w-xl mx-auto">
            <button
              onClick={() => navigate("/login/admin")}
              className="flex items-center justify-center gap-2 px-6 py-3 bg-[#30d5c8] text-white font-semibold rounded-lg shadow hover:bg-[#28b3a6] transition whitespace-nowrap"
            >
              <FaUserShield size={20} />
              Admin Login
            </button>

            <button
              onClick={() => navigate("/login/vet")}
              className="flex items-center justify-center gap-2 px-6 py-3 bg-[#30d5c8] text-white font-semibold rounded-lg shadow hover:bg-[#28b3a6] transition whitespace-nowrap"
            >
              <FaUserMd size={20} />
              Vet Login
            </button>
            <button
              onClick={() => navigate("/login/nurse")}
              className="flex items-center justify-center gap-2 px-6 py-3 bg-[#30d5c8] text-white font-semibold rounded-lg shadow hover:bg-[#28b3a6] transition whitespace-nowrap"
            >
              <FaUserNurse size={20} />
              Nurse Login
            </button>
          </div>

          <div className="mt-8 text-sm text-gray-500">
            © {new Date().getFullYear()} FitPez. All rights reserved.
          </div>
        </div>
      ) : (
        <Outlet />
      )}
    </div>
  );
};

export default LandingPage;
