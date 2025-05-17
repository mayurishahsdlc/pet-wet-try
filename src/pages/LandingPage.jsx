import React from 'react';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';

const LandingPage = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const isLoginRoot = location.pathname === '/login';

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-white text-black">
      {isLoginRoot ? (
        <>
          <h1 className="text-3xl font-bold mb-6">
            Welcome to the FitPez Portal
          </h1>
          <div className="flex flex-wrap justify-center gap-4">
            <button
              onClick={() => navigate('/login/admin')}
              className="px-6 py-3 text-lg font-medium text-white bg-[#30d5c8] rounded-full shadow-md hover:bg-[#28b3a6] transition duration-300"
            >
              Admin Login
            </button>
            <button
              onClick={() => navigate('/login/vet')}
              className="px-6 py-3 text-lg font-medium text-white bg-[#30d5c8] rounded-full shadow-md hover:bg-[#28b3a6] transition duration-300"
            >
              Vet Login
            </button>
            <button
              onClick={() => navigate('/login/nurse')}
              className="px-6 py-3 text-lg font-medium text-white bg-[#30d5c8] rounded-full shadow-md hover:bg-[#28b3a6] transition duration-300"
            >
              Nurse Login
            </button>
          </div>
        </>
      ) : (
        <Outlet />
      )}
    </div>
  );
};

export default LandingPage;
