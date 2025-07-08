import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import Header from '../components/Header';
import { useSelector } from 'react-redux';

const DefaultLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div className="bg-primary font-poppins">
      <div className="flex h-screen overflow-hidden">
        <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
        <div className="relative flex flex-1 flex-col overflow-y-auto overflow-x-hidden h-screen">
          <Header sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
          <main>
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  );
};

export default DefaultLayout;


// import React, { useState } from 'react';
// import { Outlet, useLocation } from 'react-router-dom';
// import Sidebar from '../components/Sidebar/index';
// import Header from '../components/Header/index.jsx';
// import { useSelector } from 'react-redux';

// const EXCLUDED_PATHS = [
//   '/',
//   '/login',
//   '/login/admin',
//   '/login/vet',
//   '/login/nurse',
//   '/signup',
//   '/admin-login',
//   '/forget-password',
//   '/forget-password-email',
//   '/forget-password-otp',
//   '/reset-password',
// ];

// const DefaultLayout = () => {
//   // const { user } = useSelector(state => state.auth)
//   // console.log(user, "user")
//   const [sidebarOpen, setSidebarOpen] = useState(true);
//   // const location = useLocation();
//   // const isExcluded = EXCLUDED_PATHS.includes(location.pathname) ||
//   //   location.pathname.startsWith("/verify-code/") ||
//   //   location.pathname.startsWith("/verify-email-registration/") ||
//   //   location.pathname.startsWith("/reset-password/");

//   return (
//     <div className="bg-primary font-poppins">
//       <div className="flex h-screen overflow-hidden">
//         <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
//         {/* {!isExcluded && user && (
//           <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
//         )} */}
//         <div className="relative flex flex-1 flex-col overflow-y-auto overflow-x-hidden h-screen">
//           {/* {!isExcluded && user && (
//             <Header sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
//           )}
//           <main>{children}</main> */}

//           <Header sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
//           <main>
//             <Outlet />
//           </main>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default DefaultLayout;
