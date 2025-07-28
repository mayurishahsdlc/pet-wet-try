import React, { useState, useEffect } from "react";
import { Outlet, useLocation, useNavigate } from "react-router-dom";
import { FaPaw, FaUserMd, FaUserNurse } from "react-icons/fa";
import { FaUserShield } from "react-icons/fa6";
import Fitpez from '../images/icon/FitPez_For_Vets.png'

const LandingPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [clickCount, setClickCount] = useState(0);

  const isLoginRoot = location.pathname === "/login";

  useEffect(() => {
    if (clickCount > 0) {
      const timer = setTimeout(() => {
        setClickCount(0);
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [clickCount]);

  const handlePawClick = () => {
    const newCount = clickCount + 1;
    setClickCount(newCount);
    
    if (newCount >= 7) {
      navigate("/login/superadmin");
      setClickCount(0);
    }
  };

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-white to-blue-50 flex flex-col items-center justify-center px-6">
      {isLoginRoot ? (
        <div className="text-center space-y-8">
          <div className="pt-3 pl-12 sm:hidden flex items-center justify-center gap-2 mb-4">
                      <img src={Fitpez} onClick={() => navigate("/")} className='cursor-pointer w-16' alt="Pet-Vet logo" />
                      <p className="font-semibold text-base"></p>
                    </div>
          <div className="flex items-center justify-center space-x-3 text-[#30d5c8]">
            <FaPaw 
              size={40} 
              onClick={handlePawClick}
              className="cursor-pointer select-none transition-transform hover:scale-110"
              title={clickCount > 0 && clickCount < 7 ? `${7 - clickCount} more clicks` : ""}
            />
            <h1 className="text-xl sm:text-4xl font-bold text-gray-800">Welcome to FitPez</h1>
          </div>

          <p className="text-gray-600 max-w-md mx-auto text-base sm:text-lg">
            A smart platform for veterinary clinics to manage staff, appointments,
            and patients with ease. Join us today and simplify your workflow.
          </p>

          <div className="grid gap-4 md:grid-cols-2 max-w-screen-md sm:max-w-xl mx-auto">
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

      {isLoginRoot && (
        <div className="absolute bottom-4 right-6">
          <button
            onClick={() => navigate("/login/admin")}
            className="text-xs text-[#30d5c8] hover:underline flex items-center gap-1"
          >         
            Admin Login
          </button>
        </div>
      )}

      {isLoginRoot && clickCount > 0 && (
        <div className="absolute top-6 right-6 bg-white px-4 py-2 rounded-lg shadow-md border animate-fade-in">
          <div className="text-sm text-gray-600 font-medium text-center">
            <div className="flex items-center gap-2">
              <FaPaw size={16} className="text-[#30d5c8]" />
              <span>Click: {clickCount}/7</span>
            </div>
            <div className="text-xs text-gray-400 mt-1">
              For Executive Admin
            </div>
          </div>
        </div>
      )}

      <style jsx>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateX(10px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        
        .animate-fade-in {
          animation: fade-in 0.3s ease-out;
        }
      `}</style>
    </div>
  );
};

export default LandingPage;