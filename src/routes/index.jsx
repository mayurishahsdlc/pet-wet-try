// import React from 'react';
// import { Routes, Route, useLocation } from 'react-router-dom';
// import { useSelector } from 'react-redux';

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
import ClinicalProfileViewOnly from '../pages/ClinicalProfileViewOnly';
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
import Post from '../pages/Post';
import Request from '../pages/Request';
import ViewPetTreatmentHistory from '../pages/ViewPetTreatmentHistory';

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
              <PageTitle title="Landing Page | Fit Pez" />
              <LandingPage />
            </>
          }
        />
        <Route
          path="/login/admin"
          element={
            <>
              <PageTitle title="Sign in | Fit Pez" />
              <PageLogin />
            </>
          }
        />
        <Route
          path="/login/vet"
          element={
            <>
              <PageTitle title="Sign in | Fit Pez" />
              <PageLogin />
            </>
          }
        />
        <Route
          path="/login/nurse"
          element={
            <>
              <PageTitle title="Sign in | Fit Pez" />
              <PageLogin />
            </>
          }
        />
        <Route
          path="/signup"
          element={
            <>
              <PageTitle title="Signup | Fit Pez" />
              <PageSignUp />
            </>
          }
        />
        <Route
          path="/forget-password"
          element={
            <>
              <PageTitle title="Forget Password Email | Fit Pez" />
              <PageForgetPasswordEmail />
            </>
          }
        />
        <Route
          path="/verify-email-registration/:token"
          element={
            <>
              <PageTitle title="Verify Email | Fit Pez" />
              <VerifyEmailRegistration />
            </>
          }
        />
        <Route
          path="/verify-code/:token"
          element={
            <>
              <PageTitle title="Forget Password Code | Fit Pez" />
              <PageForgetPasswordOTP />
            </>
          }
        />
        <Route
          path="/reset-password/:token"
          element={
            <>
              <PageTitle title="Reset Password | Fit Pez" />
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
                  <PageTitle title="Dashboard | Fit Pez" />
                  <Dashboard />
                </AuthRequired>
              }
            />
            <Route
              path="/clinic-profile"
              element={
                <AuthRequired>
                  <PageTitle title="Clinic Profile | Fit Pez" />
                  <ClinicalProfile />
                </AuthRequired>
              }
            />

            <Route
              path="/post"
              element={
                <AuthRequired>
                  <PageTitle title="Post | Fit Pez" />
                  <Post />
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
                  <PageTitle title="Pet List | Fit Pez" />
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
                  <PageTitle title="Schedule | Fit Pez" />
                  <ClinicSchedule />
                </AuthRequired>
              }
            />
            <Route
              path="/settings"
              element={
                <AuthRequired>
                  <PageTitle title="Settings | Fit Pez" />
                  <ComingSoon />
                </AuthRequired>
              }
            />
            <Route
              path="/pet-patients/:id"
              element={
                <AuthRequired>
                  <PageTitle title="treatmentHistory" />
                  <ViewPetTreatmentHistory />
                </AuthRequired>
              }
            />
          </>
        )}

        {/* Protected Routes for Vets */}
        {user?.role === 'vet' && (
          <>
            <Route
              path="/vet-Schedule"
              element={
                <AuthRequired>
                  <PageTitle title="Patient Schedule" />
                  <ClinicSchedule />
                </AuthRequired>
              }
            />
            <Route
              path="/pet-list"
              element={
                <AuthRequired>
                  <PageTitle title="Pet List | Fit Pez" />
                  <VetSchedule />
                </AuthRequired>
              }
            />
            <Route
              path="/clinic-profile"
              element={
                <AuthRequired>
                  <PageTitle title="Clinic Profile | Fit Pez" />
                  <ClinicalProfileViewOnly />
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
              path="/post"
              element={
                <AuthRequired>
                  <PageTitle title="Post | Fit Pez" />
                  <Post />
                </AuthRequired>
              }
            />
            <Route
              path="/requiest"
              element={
                <AuthRequired>
                  <PageTitle title="Requiest" />
                  <Request />
                </AuthRequired>
              }
            />

            <Route
              path="/pet-patients/:id"
              element={
                <AuthRequired>
                  <PageTitle title="treatmentHistory"/>
                  <ViewPetTreatmentHistory />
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
                  <PageTitle title="Dashboard | Fit Pez" />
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
// import Settings from '../pages/Settings';

// import PageLogin from '../pages/Authentication/PageLogin';
// import PageSignUp from '../pages/Authentication/PageSignUp';
// import VerifyEmailRegistration from '../pages/Authentication/VerifyEmailRegistration';
// import PageForgetPasswordEmail from '../pages/Authentication/PageForgetPasswordEmail';
// import PageForgetPasswordOTP from '../pages/Authentication/PageForgetPasswordOTP';
// import PageResetPassword from '../pages/Authentication/PageResetPassword';
// import ComingSoon from '../pages/ComingSoon';

// import PetList from '../pages/PetList';
// import ClinicalProfile from '../pages/ClinicalProfile';
// import ClinicalProfileViewOnly from '../pages/ClinicalProfileViewOnly';
// import AddAppointment from '../pages/AddAppointment';
// import AddPatient from '../pages/AddPatient';
// import AddVets from '../pages/AddVets';
// import VetProfile from '../pages/VetProfile';
// import VetsList from '../pages/VetsList';
// import LandingPage from '../pages/LandingPage';
// import PageNotFound from '../pages/PageNotFound';
// import AddNurse from '../pages/addNurse';
// import QrScannedProfile from '../pages/QrSannedProfile';
// import ClinicSchedule from '../pages/ClinicalProfile/clinicSchedule';
// import TreatmentInfo from '../components/TreatmentInfo';
// import VetSchedule from '../pages/VetSchedule';

// function MainRouter() {
//   const location = useLocation();
//   const user = useSelector((state) => state.auth?.user);
//   console.log(user);

//   return (
//     <DefaultLayout>
//       <Routes>
//         {/* Public Routes */}
//         <Route
//           path="/"
//           element={
//             <>
//               <PageTitle title="Landing Page | Fit Pez" />
//               <LandingPage />
//             </>
//           }
//         />
//         <Route
//           path="/login/admin"
//           element={
//             <>
//               <PageTitle title="Sign in | Fit Pez" />
//               <PageLogin />
//             </>
//           }
//         />
//         <Route
//           path="/login/vet"
//           element={
//             <>
//               <PageTitle title="Sign in | Fit Pez" />
//               <PageLogin />
//             </>
//           }
//         />
//         <Route
//           path="/login/nurse"
//           element={
//             <>
//               <PageTitle title="Sign in | Fit Pez" />
//               <PageLogin />
//             </>
//           }
//         />
//         <Route
//           path="/signup"
//           element={
//             <>
//               <PageTitle title="Signup | Fit Pez" />
//               <PageSignUp />
//             </>
//           }
//         />
//         <Route
//           path="/forget-password"
//           element={
//             <>
//               <PageTitle title="Forget Password Email | Fit Pez" />
//               <PageForgetPasswordEmail />
//             </>
//           }
//         />
//         <Route
//           path="/verify-email-registration/:token"
//           element={
//             <>
//               <PageTitle title="Verify Email | Fit Pez" />
//               <VerifyEmailRegistration />
//             </>
//           }
//         />
//         <Route
//           path="/verify-code/:token"
//           element={
//             <>
//               <PageTitle title="Forget Password Code | Fit Pez" />
//               <PageForgetPasswordOTP />
//             </>
//           }
//         />
//         <Route
//           path="/reset-password/:token"
//           element={
//             <>
//               <PageTitle title="Reset Password | Fit Pez" />
//               <PageResetPassword />
//             </>
//           }
//         />
//         <Route
//           path="/users_profile_page/username"
//           element={
//             <>
//               <PageTitle title="QR Scanner Profile" />
//               <QrScannedProfile />
//             </>
//           }
//         />

//         {/* Protected Routes for Admin */}
//         {user?.role === 'admin' && (
//           <>
//             <Route
//               path="/dashboard"
//               element={
//                 <AuthRequired>
//                   <PageTitle title="Dashboard | Fit Pez" />
//                   <Dashboard />
//                 </AuthRequired>
//               }
//             />
//             <Route
//               path="/clinic-profile"
//               element={
//                 <AuthRequired>
//                   <PageTitle title="Clinic Profile | Fit Pez" />
//                   <ClinicalProfile />
//                 </AuthRequired>
//               }
//             />
//             <Route
//               path="/vets/vet-profile/:id"
//               element={
//                 <AuthRequired>
//                   <PageTitle title="Vet Profile" />
//                   <VetProfile />
//                 </AuthRequired>
//               }
//             />
//             <Route
//               path="/appointments"
//               element={
//                 <AuthRequired>
//                   <PageTitle title="Appointments" />
//                   <Appointments />
//                 </AuthRequired>
//               }
//             />
//             <Route
//               path="/treatment-info"
//               element={
//                 <AuthRequired>
//                   <PageTitle title="Treatment Info" />
//                   <TreatmentInfo />
//                 </AuthRequired>
//               }
//             />
//             <Route
//               path="/pet-patients"
//               element={
//                 <AuthRequired>
//                   <PageTitle title="Pet List | Fit Pez" />
//                   <PetList />
//                 </AuthRequired>
//               }
//             />
//             <Route
//               path="/appointments/add"
//               element={
//                 <AuthRequired>
//                   <PageTitle title="Add Appointment" />
//                   <AddAppointment />
//                 </AuthRequired>
//               }
//             />
//             <Route
//               path="/pet-patients/add"
//               element={
//                 <AuthRequired>
//                   <PageTitle title="Add Patient" />
//                   <AddPatient />
//                 </AuthRequired>
//               }
//             />
//             <Route
//               path="/employees"
//               element={
//                 <AuthRequired>
//                   <PageTitle title="Employees" />
//                   <VetsList />
//                 </AuthRequired>
//               }
//             />
//             <Route
//               path="/vets/add"
//               element={
//                 <AuthRequired>
//                   <PageTitle title="Add Vets" />
//                   <AddVets />
//                 </AuthRequired>
//               }
//             />
//             <Route
//               path="/vets/update/:id"
//               element={
//                 <AuthRequired>
//                   <PageTitle title="Update Vet" />
//                   <AddVets />
//                 </AuthRequired>
//               }
//             />
//             <Route
//               path="/nurse/add"
//               element={
//                 <AuthRequired>
//                   <PageTitle title="Add Nurse" />
//                   <AddNurse />
//                 </AuthRequired>
//               }
//             />
//             <Route
//               path="/local-tools"
//               element={
//                 <AuthRequired>
//                   <PageTitle title="Local Tools" />
//                   <ComingSoon />
//                 </AuthRequired>
//               }
//             />
//             <Route
//               path="/schedule"
//               element={
//                 <AuthRequired>
//                   <PageTitle title="Schedule | Fit Pez" />
//                   <ClinicSchedule />
//                 </AuthRequired>
//               }
//             />
//             <Route
//               path="/settings"
//               element={
//                 <AuthRequired>
//                   <PageTitle title="Settings | Fit Pez" />
//                   <ComingSoon />
//                 </AuthRequired>
//               }
//             />

//           </>
//         )}

//         {/* Protected Routes for Vets */}
//         {user?.role === 'vet' && (
//           <>
//             <Route
//               path="/vet-Schedule"
//               element={
//                 <AuthRequired>
//                   <PageTitle title="Patient Schedule" />
//                   <ClinicSchedule />
//                 </AuthRequired>
//               }
//             />
//             <Route
//               path="/pet-list"
//               element={
//                 <AuthRequired>
//                   <PageTitle title="Pet List | Fit Pez" />
//                   <VetSchedule />
//                 </AuthRequired>
//               }
//             />
//             <Route
//               path="/clinic-profile"
//               element={
//                 <AuthRequired>
//                   <PageTitle title="Clinic Profile | Fit Pez" />
//                   <ClinicalProfileViewOnly />
//                 </AuthRequired>
//               }
//             />
//           </>
//         )}

//         {/* Protected Routes for Nurse */}
//         {user?.role === 'nurse' && (
//           <>
//             <Route
//               path="/dashboard"
//               element={
//                 <AuthRequired>
//                   <PageTitle title="Dashboard | Fit Pez" />
//                   <Dashboard />
//                 </AuthRequired>
//               }
//             />
//             <Route
//               path="/appointments"
//               element={
//                 <AuthRequired>
//                   <PageTitle title="Appointments" />
//                   <Appointments />
//                 </AuthRequired>
//               }
//             />
//           </>
//         )}

//         {/* Unauthorized & 404 */}
//         <Route path="*" element={user ? <Unauthorized /> : <PageNotFound />} />
//       </Routes>
//     </DefaultLayout>
//   );
// }

// export default MainRouter;

// // import React, { useEffect, useState } from 'react';
// // import Dashboard from '../pages/Dashboard/Dashboard';
// // import Appointments from '../pages/Appointments';
// // import Home from '../pages/Home';
// // import Calendar from '../pages/Calendar';
// // import Profile from '../pages/Profile';
// // import FormLayout from '../pages/Form/FormLayout';
// // import Settings from '../pages/Settings';

// // import PageLogin from '../pages/Authentication/PageLogin';
// // import PageSignUp from '../pages/Authentication/PageSignUp';
// // import { Outlet, Route, Routes } from 'react-router-dom';
// // import DefaultLayout from '../layout/DefaultLayout';
// // import PageTitle from '../components/PageTitle';
// // import { useSelector } from 'react-redux';
// // // import searchIcon from "../images/icon/search-icon.svg";

// // import AuthRequired from '../common/authRequired';
// // import Unauthorized from '../common/unAuthorized';
// // import VerifyEmailRegistration from '../pages/Authentication/VerifyEmailRegistration'
// // import PageForgetPasswordEmail from '../pages/Authentication/PageForgetPasswordEmail';
// // import PageForgetPasswordOTP from '../pages/Authentication/PageForgetPasswordOTP';
// // import PageResetPassword from '../pages/Authentication/PageResetPassword';
// // import ComingSoon from '../pages/ComingSoon';
// // import PetList from '../pages/PetList';
// // import ClinicalProfile from '../pages/ClinicalProfile/index.jsx';
// // import AddAppointment from '../pages/AddAppointment/index.jsx';
// // import AddPatient from '../pages/AddPatient/index.jsx';
// // import AddVets from '../pages/AddVets/index.jsx';
// // import VetProfile from '../pages/VetProfile/index.jsx';
// // import VetsList from '../pages/VetsList.jsx';
// // import LandingPage from '../pages/LandingPage.jsx';

// // const AdminProtectedRoutes = [
// //   {
// //     path: '/dashboard',
// //     component: <Dashboard />,
// //     title: 'Dashboard | Fit Pez',
// //   },
// //   {
// //     path: '/clinic-profile',
// //     component: <ClinicalProfile />,
// //     title: 'Profile',
// //   },
// //   {
// //     path: '/vets/vet-profile',
// //     component: <VetProfile />,
// //     title: 'Vet Profile'
// //   },
// //   {
// //     path: '/appointments',
// //     component: <Appointments />,
// //     title: 'Appointments'
// //   },
// //   {
// //     path: '/pet-patients',
// //     component: <PetList />,
// //     title: 'Pet List | Fit Pez'
// //   },
// //   {
// //     path: '/appointments/add',
// //     component: <AddAppointment />,
// //     title: 'Add Appointment',
// //   },
// //   {
// //     path: '/pet-patients/add',
// //     component: <AddPatient />,
// //     title: 'Add Patience'
// //   },
// //   {
// //     path: '/vets',
// //     component: <VetsList />,
// //     title: 'Employee'
// //   },
// //   {
// //     path: '/vets/add',
// //     component: <AddVets />,
// //     title: 'Add Vets'
// //   },
// //   {
// //     path: '/local-tools',
// //     component: <ComingSoon />,
// //     title: 'Local Tools',
// //   },
// //   {
// //     path: '/schedule',
// //     component: <ComingSoon />,
// //     title: 'Schedule | Fit Pez',
// //   },
// //   {
// //     path: '/settings',
// //     component: <ComingSoon />,
// //     title: 'Settings | Fit Pez',
// //   }
// // ];

// // const vetProtectedRoutes = [

// //   // {
// //   //   path: '/settings',
// //   //   component: <Settings />,
// //   //   title: 'Settings | Fit Pez',
// //   // },

// // ];

// // const publicRoutes = [
// //   {
// //     path: '',
// //     component: <LandingPage />,
// //     title: 'Landing Page | Fit Pez',
// //   },
// //   {
// //     path: '/login/admin',
// //     component: <PageLogin />,
// //     title: 'Sign in | Fit Pez',
// //   },
// //   {
// //     path: '/login/vet',
// //     component: <PageLogin />,
// //     title: 'Sign in | Fit Pez',
// //   },
// //   {
// //     path: '/login/nurse',
// //     component: <PageLogin />,
// //     title: 'Sign in | Fit Pez',
// //   },
// //   {
// //     path: '/signup',
// //     component: <PageSignUp />,
// //     title: 'Signup | Fit Pez',
// //   },
// //   {
// //     path: "/forget-password",
// //     component: <PageForgetPasswordEmail />,
// //     title: ' Forget Password Email |  Fit Pez'
// //   },
// //   {
// //     path: `/verify-email-registration/:token`,
// //     component: <VerifyEmailRegistration />,
// //     title: ' Verify Email |  Fit Pez'
// //   },
// //   {
// //     path: `/verify-code/:token`,
// //     component: <PageForgetPasswordOTP />,
// //     title: ' Forget Password Code  |  Fit Pez'
// //   },
// //   {
// //     path: "/reset-password/:token",
// //     component: <PageResetPassword />,
// //     title: ' Reset Password |  Fit Pez'
// //   },
// // ];

// // function MainRouter() {
// //   const { user } = useSelector(state => state.auth)
// //   const [userData, setUserData] = useState({})

// //   useEffect(() => {
// //     if (user) {
// //       setUserData(user);
// //     }
// //   }, [user])

// //   const isRoutePresent = (routes, path, userRole) => routes.some((route) => {

// //     console.log()
// //     console.log(path)
// //     console.log(userRole)
// //     console.log(route)

// //     return route.path === path && userData?.role === userRole;
// //   });

// //   return (
// //     <>
// //       <DefaultLayout>
// //         <Routes>
// //           {userData && userData?.role === 'admin'
// //             ? AdminProtectedRoutes.map((route, key) => (
// //               <Route
// //                 key={key}
// //                 path={route.path}
// //                 element={
// //                   <AuthRequired>
// //                     <>
// //                       <PageTitle title={route.title} />
// //                       {route.component}
// //                     </>
// //                   </AuthRequired>
// //                 }
// //               />
// //             ))
// //             : userData && userData?.role === 'vet' ?
// //               vetProtectedRoutes.map((route, key) => (
// //                 <Route
// //                   key={key}
// //                   path={route.path}
// //                   element={
// //                     <AuthRequired path={route.path}>
// //                       <>
// //                         <PageTitle title={route.title} />
// //                         <Outlet />
// //                         {route.component}
// //                       </>
// //                     </AuthRequired>
// //                   }
// //                 />
// //               ))
// //               :
// //               publicRoutes.map((route, key) => (
// //                 <Route
// //                   key={key}
// //                   path={route.path}
// //                   element={
// //                     <>
// //                       <PageTitle title={route.title} />
// //                       {route.component}
// //                     </>
// //                   }
// //                 />
// //               ))
// //           }

// //           <Route
// //             path="*"
// //             element={
// //               // If the path is in the defined routes but the user doesn't have access, show Unauthorized
// //               !isRoutePresent(
// //                 vetProtectedRoutes,
// //                 window.location.pathname,
// //                 'vet',
// //               ) ||
// //                 !isRoutePresent(
// //                   AdminProtectedRoutes,
// //                   window.location.pathname,
// //                   'admin',
// //                 ) ? (
// //                 <Unauthorized />
// //               ) : (
// //                 <h1>404 - Page Not Found</h1>
// //               )
// //             }
// //           />
// //         </Routes>
// //       </DefaultLayout>
// //     </>
// //   );

// // }

// // export default MainRouter;

import { useRoutes } from 'react-router-dom';
import authRoutes from './auth.routes';
import mainRoutes from './main.routes';
import NotFound from "../pages/PageNotFound"

function Routes() {
  return useRoutes([
    mainRoutes,
    authRoutes,
    {
      path: '*',
      element: <NotFound />,
    },
  ]);
}

export default Routes;
