import React, { useState } from 'react';
import Sidebar from '../components/Sidebar/index';
import { useLocation } from 'react-router-dom';

const DefaultLayout = ({ children }) => {

  const [sidebarOpen, setSidebarOpen] = useState(true);
  const location = useLocation();

  return (
    <div className="bg-primary font-poppins">
      {/* <!-- ===== Page Wrapper Start ===== --> */}
      <div className="flex h-screen overflow-hidden">
        {/* <!-- ===== Sidebar Start ===== --> */}
        {(location.pathname !== "/login" &&
            location.pathname !== "/login/admin" &&
          location.pathname !== "/signup" &&
          location.pathname !== "/" &&
          location.pathname !== "/admin-login" &&
          location.pathname !== "/admin-signup" &&
          location.pathname !== "/forget-password" &&
          !location.pathname.startsWith("/verify-code/") &&
          !location.pathname.startsWith("/reset-password/")) &&
          (
            <>
              <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
            </>
          )}
        {/* <!-- ===== Sidebar End ===== --> */}

        {/* <!-- ===== Content Area Start ===== --> */}
        <div className="relative flex flex-1 flex-col overflow-y-auto overflow-x-hidden h-screen">
          {/* <!-- ===== Header Start ===== --> */}
          {(location.pathname !== "/login" &&
            location.pathname !== "/signup" &&
            location.pathname !== "/" &&
            location.pathname !== "/admin-login"&&
            location.pathname !== "/admin-signup" &&
            location.pathname !== "/forget-password-email" &&
            location.pathname !== "/forget-password-otp" &&
            location.pathname !== "/reset-password") &&
            <>
              <header className="flex items-center justify-between py-3 px-[30px] bg-white border-[#E9EBED]">
                <div>
                  <input type="text" className="w-[230px] py-3" placeholder="Search.." />
                </div>
                <div>
                  <span>Ashwani</span>
                </div>
              </header>
            </>
            }
          {/* <!-- ===== Header End ===== --> */}

          {/* <!-- ===== Main Content Start ===== --> */}
          <main>
            <div className="p-[30px]">
              {children}
            </div>
          </main>
          {/* <!-- ===== Main Content End ===== --> */}
        </div>
        {/* <!-- ===== Content Area End ===== --> */}
      </div>
      {/* <!-- ===== Page Wrapper End ===== --> */}
    </div>
  );
};

export default DefaultLayout;
