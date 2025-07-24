// AuthLayout.js
import React from 'react';
import authBanner from '../images/authentication/authBanner.png';
import FitPez from '../images/icon/FitPez_For_Vets.png';

import { Outlet, useNavigate } from 'react-router-dom';
const AuthBaseLayout = () => {
  const navigate = useNavigate();

  return (
    <div className="flex min-h-screen bg-gray-900 overflow-hidden">
      <div
        className="hidden md:block md:w-1/2 bg-cover bg-top"
        style={{ backgroundImage: `url(${authBanner})` }}
      >
        <div className="pt-3 pl-16 flex items-center gap-2"> 
          <img src={FitPez} onClick={() => navigate("/")} className='cursor-pointer w-16' alt="Pet-Vet logo" />
          <p className="font-semibold text-base"></p>
        </div>
      </div>  
      <div className="flex w-full md:w-1/2 bg-white">
        <div className="w-full max-w-full max-h-screen overflow-auto">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default AuthBaseLayout;
