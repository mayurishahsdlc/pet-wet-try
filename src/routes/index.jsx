import React from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { useSelector } from 'react-redux';

import DefaultLayout from '../layout/DefaultLayout';
import PageTitle from '../components/PageTitle';
import AuthRequired from '../common/authRequired';
import Unauthorized from '../common/unAuthorized';

// Pages
import Dashboard from '../pages/Dashboard/Dashboard';
import Appointments from '../pages/Appointments';
import Home from '../pages/Home';
import Calendar from '../pages/Calendar';
import Profile from '../pages/Profile';
import Settings from '../pages/Settings';

import PageLogin from '../pages/Authentication/PageLogin';
import PageSignUp from '../pages/Authentication/PageSignUp';
import VerifyEmailRegistration from '../pages/Authentication/VerifyEmailRegistration';
import PageForgetPasswordEmail from '../pages/Authentication/PageForgetPasswordEmail';
import PageForgetPasswordOTP from '../pages/Authentication/PageForgetPasswordOTP';
import PageResetPassword from '../pages/Authentication/PageResetPassword';
import ComingSoon from '../pages/ComingSoon';

import PetList from '../pages/PetList';
import ClinicalProfile from '../pages/ClinicalProfile';
import AddAppointment from '../pages/AddAppointment';
import AddPatient from '../pages/AddPatient';
import AddVets from '../pages/AddVets';
import VetProfile from '../pages/VetProfile';
import VetsList from '../pages/VetsList';
import LandingPage from '../pages/LandingPage';
import PageNotFound from '../pages/PageNotFound';
import AddNurse from '../pages/addNurse';
import QrScannedProfile from '../pages/QrSannedProfile';
import ClinicSchedule from '../pages/ClinicalProfile/clinicSchedule';
import TreatmentInfo from '../components/TreatmentInfo';
import VetSchedule from '../pages/VetSchedule';

function MainRouter() {
  const location = useLocation();
  const user = useSelector((state) => state.auth?.user);
  console.log(user);

  return (
    <DefaultLayout>
      <Routes>
        {/* Public Routes */}
        <Route
          path="/"
          element={
            <>
              <PageTitle title="Landing Page | Pet Vet" />
              <LandingPage />
            </>
          }
        />
        <Route
          path="/login/admin"
          element={
            <>
              <PageTitle title="Sign in | Pet Vet" />
              <PageLogin />
            </>
          }
        />
        <Route
          path="/login/vet"
          element={
            <>
              <PageTitle title="Sign in | Pet Vet" />
              <PageLogin />
            </>
          }
        />
        <Route
          path="/login/nurse"
          element={
            <>
              <PageTitle title="Sign in | Pet Vet" />
              <PageLogin />
            </>
          }
        />
        <Route
          path="/signup"
          element={
            <>
              <PageTitle title="Signup | Pet Vet" />
              <PageSignUp />
            </>
          }
        />
        <Route
          path="/forget-password"
          element={
            <>
              <PageTitle title="Forget Password Email | Pet Vet" />
              <PageForgetPasswordEmail />
            </>
          }
        />
        <Route
          path="/verify-email-registration/:token"
          element={
            <>
              <PageTitle title="Verify Email | Pet Vet" />
              <VerifyEmailRegistration />
            </>
          }
        />
        <Route
          path="/verify-code/:token"
          element={
            <>
              <PageTitle title="Forget Password Code | Pet Vet" />
              <PageForgetPasswordOTP />
            </>
          }
        />
        <Route
          path="/reset-password/:token"
          element={
            <>
              <PageTitle title="Reset Password | Pet Vet" />
              <PageResetPassword />
            </>
          }
        />
        <Route
          path="/users_profile_page/username"
          element={
            <>
              <PageTitle title="QR Scanner Profile" />
              <QrScannedProfile />
            </>
          }
        />

        {/* Protected Routes for Admin */}
        {user?.role === 'admin' && (
          <>
            <Route
              path="/dashboard"
              element={
                <AuthRequired>
                  <PageTitle title="Dashboard | Pet Vet" />
                  <Dashboard />
                </AuthRequired>
              }
            />
            <Route
              path="/clinic-profile"
              element={
                <AuthRequired>
                  <PageTitle title="Clinic Profile" />
                  <ClinicalProfile />
                </AuthRequired>
              }
            />
            <Route
              path="/vets/vet-profile/:id"
              element={
                <AuthRequired>
                  <PageTitle title="Vet Profile" />
                  <VetProfile />
                </AuthRequired>
              }
            />
            <Route
              path="/appointments"
              element={
                <AuthRequired>
                  <PageTitle title="Appointments" />
                  <Appointments />
                </AuthRequired>
              }
            />
            <Route
              path="/treatment-info"
              element={
                <AuthRequired>
                  <PageTitle title="Treatment Info" />
                  <TreatmentInfo />
                </AuthRequired>
              }
            />
            <Route
              path="/pet-patients"
              element={
                <AuthRequired>
                  <PageTitle title="Pet List | Pet Vet" />
                  <PetList />
                </AuthRequired>
              }
            />
            <Route
              path="/appointments/add"
              element={
                <AuthRequired>
                  <PageTitle title="Add Appointment" />
                  <AddAppointment />
                </AuthRequired>
              }
            />
            <Route
              path="/pet-patients/add"
              element={
                <AuthRequired>
                  <PageTitle title="Add Patient" />
                  <AddPatient />
                </AuthRequired>
              }
            />
            <Route
              path="/employees"
              element={
                <AuthRequired>
                  <PageTitle title="Employees" />
                  <VetsList />
                </AuthRequired>
              }
            />
            <Route
              path="/vets/add"
              element={
                <AuthRequired>
                  <PageTitle title="Add Vets" />
                  <AddVets />
                </AuthRequired>
              }
            />
            <Route
              path="/vets/update/:id"
              element={
                <AuthRequired>
                  <PageTitle title="Update Vet" />
                  <AddVets />
                </AuthRequired>
              }
            />
            <Route
              path="/nurse/add"
              element={
                <AuthRequired>
                  <PageTitle title="Add Nurse" />
                  <AddNurse />
                </AuthRequired>
              }
            />
            <Route
              path="/local-tools"
              element={
                <AuthRequired>
                  <PageTitle title="Local Tools" />
                  <ComingSoon />
                </AuthRequired>
              }
            />
            <Route
              path="/schedule"
              element={
                <AuthRequired>
                  <PageTitle title="Schedule | Pet Vet" />
                  <ClinicSchedule />
                </AuthRequired>
              }
            />
            <Route
              path="/settings"
              element={
                <AuthRequired>
                  <PageTitle title="Settings | Pet Vet" />
                  <ComingSoon />
                </AuthRequired>
              }
            />
            <Route
              path="/vet-Schedule"
              element={
                <AuthRequired>
                  <PageTitle title="Patient Schedule" />
                  <VetSchedule />
                </AuthRequired>
              }
            />
          </>
        )}

        {/* Protected Routes for Vets */}
        {user?.role === 'vet' && (
          <>
            <Route
              path="/dashboard"
              element={
                <AuthRequired>
                  <PageTitle title="Dashboard | Pet Vet" />
                  <Dashboard />
                </AuthRequired>
              }
            />
            <Route
              path="/appointments"
              element={
                <AuthRequired>
                  <PageTitle title="Appointments" />
                  <Appointments />
                </AuthRequired>
              }
            />
          </>
        )}

        {/* Protected Routes for Nurse */}
        {user?.role === 'nurse' && (
          <>
            <Route
              path="/dashboard"
              element={
                <AuthRequired>
                  <PageTitle title="Dashboard | Pet Vet" />
                  <Dashboard />
                </AuthRequired>
              }
            />
            <Route
              path="/appointments"
              element={
                <AuthRequired>
                  <PageTitle title="Appointments" />
                  <Appointments />
                </AuthRequired>
              }
            />
          </>
        )}

        {/* Unauthorized & 404 */}
        <Route path="*" element={user ? <Unauthorized /> : <PageNotFound />} />
      </Routes>
    </DefaultLayout>
  );
}

export default MainRouter;

// import React, { useEffect, useState } from 'react';
// import Dashboard from '../pages/Dashboard/Dashboard';
// import Appointments from '../pages/Appointments';
// import Home from '../pages/Home';
// import Calendar from '../pages/Calendar';
// import Profile from '../pages/Profile';
// import FormLayout from '../pages/Form/FormLayout';
// import Settings from '../pages/Settings';

// import PageLogin from '../pages/Authentication/PageLogin';
// import PageSignUp from '../pages/Authentication/PageSignUp';
// import { Outlet, Route, Routes } from 'react-router-dom';
// import DefaultLayout from '../layout/DefaultLayout';
// import PageTitle from '../components/PageTitle';
// import { useSelector } from 'react-redux';
// // import searchIcon from "../images/icon/search-icon.svg";

// import AuthRequired from '../common/authRequired';
// import Unauthorized from '../common/unAuthorized';
// import VerifyEmailRegistration from '../pages/Authentication/VerifyEmailRegistration'
// import PageForgetPasswordEmail from '../pages/Authentication/PageForgetPasswordEmail';
// import PageForgetPasswordOTP from '../pages/Authentication/PageForgetPasswordOTP';
// import PageResetPassword from '../pages/Authentication/PageResetPassword';
// import ComingSoon from '../pages/ComingSoon';
// import PetList from '../pages/PetList';
// import ClinicalProfile from '../pages/ClinicalProfile/index.jsx';
// import AddAppointment from '../pages/AddAppointment/index.jsx';
// import AddPatient from '../pages/AddPatient/index.jsx';
// import AddVets from '../pages/AddVets/index.jsx';
// import VetProfile from '../pages/VetProfile/index.jsx';
// import VetsList from '../pages/VetsList.jsx';
// import LandingPage from '../pages/LandingPage.jsx';

// const AdminProtectedRoutes = [
//   {
//     path: '/dashboard',
//     component: <Dashboard />,
//     title: 'Dashboard | Pet Vet',
//   },
//   {
//     path: '/clinic-profile',
//     component: <ClinicalProfile />,
//     title: 'Profile',
//   },
//   {
//     path: '/vets/vet-profile',
//     component: <VetProfile />,
//     title: 'Vet Profile'
//   },
//   {
//     path: '/appointments',
//     component: <Appointments />,
//     title: 'Appointments'
//   },
//   {
//     path: '/pet-patients',
//     component: <PetList />,
//     title: 'Pet List | Pet Vet'
//   },
//   {
//     path: '/appointments/add',
//     component: <AddAppointment />,
//     title: 'Add Appointment',
//   },
//   {
//     path: '/pet-patients/add',
//     component: <AddPatient />,
//     title: 'Add Patience'
//   },
//   {
//     path: '/vets',
//     component: <VetsList />,
//     title: 'Employee'
//   },
//   {
//     path: '/vets/add',
//     component: <AddVets />,
//     title: 'Add Vets'
//   },
//   {
//     path: '/local-tools',
//     component: <ComingSoon />,
//     title: 'Local Tools',
//   },
//   {
//     path: '/schedule',
//     component: <ComingSoon />,
//     title: 'Schedule | Pet Vet',
//   },
//   {
//     path: '/settings',
//     component: <ComingSoon />,
//     title: 'Settings | Pet Vet',
//   }
// ];

// const vetProtectedRoutes = [

//   // {
//   //   path: '/settings',
//   //   component: <Settings />,
//   //   title: 'Settings | Pet Vet',
//   // },

// ];

// const publicRoutes = [
//   {
//     path: '',
//     component: <LandingPage />,
//     title: 'Landing Page | Pet Vet',
//   },
//   {
//     path: '/login/admin',
//     component: <PageLogin />,
//     title: 'Sign in | Pet Vet',
//   },
//   {
//     path: '/login/vet',
//     component: <PageLogin />,
//     title: 'Sign in | Pet Vet',
//   },
//   {
//     path: '/login/nurse',
//     component: <PageLogin />,
//     title: 'Sign in | Pet Vet',
//   },
//   {
//     path: '/signup',
//     component: <PageSignUp />,
//     title: 'Signup | Pet Vet',
//   },
//   {
//     path: "/forget-password",
//     component: <PageForgetPasswordEmail />,
//     title: ' Forget Password Email |  Pet Vet'
//   },
//   {
//     path: `/verify-email-registration/:token`,
//     component: <VerifyEmailRegistration />,
//     title: ' Verify Email |  Pet Vet'
//   },
//   {
//     path: `/verify-code/:token`,
//     component: <PageForgetPasswordOTP />,
//     title: ' Forget Password Code  |  Pet Vet'
//   },
//   {
//     path: "/reset-password/:token",
//     component: <PageResetPassword />,
//     title: ' Reset Password |  Pet Vet'
//   },
// ];

// function MainRouter() {
//   const { user } = useSelector(state => state.auth)
//   const [userData, setUserData] = useState({})

//   useEffect(() => {
//     if (user) {
//       setUserData(user);
//     }
//   }, [user])

//   const isRoutePresent = (routes, path, userRole) => routes.some((route) => {

//     console.log()
//     console.log(path)
//     console.log(userRole)
//     console.log(route)

//     return route.path === path && userData?.role === userRole;
//   });

//   return (
//     <>
//       <DefaultLayout>
//         <Routes>
//           {userData && userData?.role === 'admin'
//             ? AdminProtectedRoutes.map((route, key) => (
//               <Route
//                 key={key}
//                 path={route.path}
//                 element={
//                   <AuthRequired>
//                     <>
//                       <PageTitle title={route.title} />
//                       {route.component}
//                     </>
//                   </AuthRequired>
//                 }
//               />
//             ))
//             : userData && userData?.role === 'vet' ?
//               vetProtectedRoutes.map((route, key) => (
//                 <Route
//                   key={key}
//                   path={route.path}
//                   element={
//                     <AuthRequired path={route.path}>
//                       <>
//                         <PageTitle title={route.title} />
//                         <Outlet />
//                         {route.component}
//                       </>
//                     </AuthRequired>
//                   }
//                 />
//               ))
//               :
//               publicRoutes.map((route, key) => (
//                 <Route
//                   key={key}
//                   path={route.path}
//                   element={
//                     <>
//                       <PageTitle title={route.title} />
//                       {route.component}
//                     </>
//                   }
//                 />
//               ))
//           }

//           <Route
//             path="*"
//             element={
//               // If the path is in the defined routes but the user doesn't have access, show Unauthorized
//               !isRoutePresent(
//                 vetProtectedRoutes,
//                 window.location.pathname,
//                 'vet',
//               ) ||
//                 !isRoutePresent(
//                   AdminProtectedRoutes,
//                   window.location.pathname,
//                   'admin',
//                 ) ? (
//                 <Unauthorized />
//               ) : (
//                 <h1>404 - Page Not Found</h1>
//               )
//             }
//           />
//         </Routes>
//       </DefaultLayout>
//     </>
//   );

// }

// export default MainRouter;
