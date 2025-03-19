import React, { useEffect, useState } from 'react';
import Dashboard from '../pages/Dashboard/Dashboard';
import Appointments from '../pages/Appointments';
import Home from '../pages/Home';
import Calendar from '../pages/Calendar';
import Profile from '../pages/Profile';
import FormLayout from '../pages/Form/FormLayout';
import Settings from '../pages/Settings';

import PageLogin from '../pages/Authentication/PageLogin';
import PageSignUp from '../pages/Authentication/PageSignUp';
import { Outlet, Route, Routes } from 'react-router-dom';
import DefaultLayout from '../layout/DefaultLayout';
import PageTitle from '../components/PageTitle';
import { useSelector } from 'react-redux';
// import searchIcon from "../images/icon/search-icon.svg";

import AuthRequired from '../common/authRequired';
import Unauthorized from '../common/unAuthorized';
import PageForgetPasswordEmail from '../pages/Authentication/PageForgetPasswordEmail';
import PageForgetPasswordOTP from '../pages/Authentication/PageForgetPasswordOTP';
import PageResetPassword from '../pages/Authentication/PageResetPassword';
import DataRoom from '../pages/DataRoom';
import Services from '../pages/Services';
import Folder from '../pages/Folder';
import KYCPersonal from '../pages/KYCPersonal';
import KYCBusiness from '../pages/KYCBusiness';
import StepTwo from '../components/stepper/StepTwo';
import StepThree from '../components/stepper/StepThree';
import ComingSoon from '../pages/ComingSoon';

const userProtectedRoutes = [
  {
    path: '/dashboard',
    component: <Dashboard />,
    title: 'Dashboard | Pet Vet',
  },
  {
    path: '/appointments',
    component: <Appointments />,
    title: 'Appointments | Pet Vet'
  },
  {
    path: '/',
    component: <Home />,
    title: 'Home | Pet Vet'
  },
  {
    path: '/data-room',
    component: <DataRoom />,
    title: 'Data Room | Pet Vet',
  },
  {
    path: '/data-room/:folder',
    component: <Folder />,
    title: 'Folder | Pet Vet',
  },
  {
    path: '/services',
    component: <Services />,
    title: 'Services | Pet Vet',
  },
  {
    path: '/kyc-personal/step-one',
    component: <KYCPersonal />,
    title: 'KYC Personal-Step 1 | Pet Vet',
  },
  {
    path: '/kyc-personal/step-two',
    component: <KYCPersonal/>,
    title: 'KYC Personal-Step 2 | Pet Vet',
  },
  {
    path: '/kyc-personal/step-three',
    component: <KYCPersonal/>,
    title: 'KYC Personal-Step 3 | Pet Vet',
  },
  {
    path: '/kyc-business/step-one',
    component: <KYCBusiness />,
    title: 'KYC Business-Step 1 | Pet Vet',
  },
  {
    path: 'profile',
    component: <Profile />,
    title: 'Profile | Pet Vet',
  },
  {
    path: 'your-company',
    component: <ComingSoon />,
    title: 'Your Company | Pet Vet',
  },
  {
    path: 'accounting',
    component: <ComingSoon />,
    title: 'Accounting | Pet Vet',
  },
  {
    path: 'compliance-calendar',
    component: <ComingSoon />,
    title: 'Compliance Calendar | Pet Vet',
  },
  {
    path: 'local-tools',
    component: <ComingSoon />,
    title: 'Local Tools | Pet Vet',
  },
  {
    path: 'settings',
    component: <ComingSoon />,
    title: 'Settings | Pet Vet',
  },


];

const AdminProtectedRoutes = [
  {
    path: '',
    component: <Dashboard />,  // add here admin Dashboard component
    title: 'Admin Dashboard | Pet Vet',
  },
  { path: 'home', component: <Home />, title: 'Admin Home | Pet Vet' },
  {
    path: 'calendar',
    component: <Calendar />,
    title: 'Admin Calendar | Pet Vet',
  },
  {
    path: 'profile',
    component: <Profile />,
    title: 'Profile | Pet Vet',
  },

  {
    path: 'forms/form-layout',
    component: <FormLayout />,
    title: 'Form Layout | Pet Vet',
  },

  {
    path: 'settings',
    component: <Settings />,
    title: 'Settings | Pet Vet',
  },

];

const publicRoutes = [
  {
    path: '/login',
    component: <PageLogin mode="vet"/>,
    title: 'Sign in | Pet Vet',
  },
  {
    path: '/login/admin',
    component: <PageLogin mode="admin" />,
    title: 'Sign in | Pet Vet',
  },
  {
    path: '/signup',
    component: <PageSignUp />,
    title: 'Signup | Pet Vet',
  },
  {
    path: "/forget-password",
    component: <PageForgetPasswordEmail/>,
    title: ' Forget Password Email |  Pet Vet'
  },
  {
    path: `/verify-code/:token`,
    component: <PageForgetPasswordOTP/>,
    title: ' Forget Password Code  |  Pet Vet'
  },
  {
    path: "/reset-password/:token",
    component: <PageResetPassword/>,
    title: ' Reset Password |  Pet Vet'
  },
];

function MainRouter() {
  const { user } = useSelector(state => state.auth)
  const [userData, setUserData] = useState({})

  useEffect(() => {
    if (user) {
      setUserData(user);
    }
  }, [user])

  
  const isRoutePresent = (routes, path,userRole) => routes.some((route) => {
    return route.path === path && user?.role === userRole;
  });

  return (
    <>
      <DefaultLayout>
        <Routes>
        {publicRoutes.map((route, key) => (
          <Route
            key={key}
            path={route.path}
            element={
              <>
                <PageTitle title={route.title} />
                {route.component}
              </>
            }
          />
        ))}
          {userData?.role === 'admin'
            ? AdminProtectedRoutes.map((route, key) => (
                <Route
                  key={key}
                  path={route.path}
                  element={
                    <AuthRequired>
                      <>
                        <PageTitle title={route.title} />
                        {route.component}
                      </>
                    </AuthRequired>
                  }
                />
              ))
            : userProtectedRoutes.map((route, key) => (
                <Route
                  key={key}
                  path={route.path}
                  element={
                    <AuthRequired path={route.path}>
                      <>
                        <PageTitle title={route.title} />
                        <Outlet />
                        {route.component}
                      </>
                    </AuthRequired>
                  }
                />
              ))}

          <Route
            path="*"
            element={
              // If the path is in the defined routes but the user doesn't have access, show Unauthorized
              !isRoutePresent(
                userProtectedRoutes,
                window.location.pathname,
                'user',
              ) ||
              !isRoutePresent(
                AdminProtectedRoutes,
                window.location.pathname,
                'admin',
              ) ? (
                <Unauthorized />
              ) : (
                <h1>404 - Page Not Found</h1>
              )
            }
          />
        </Routes>
      </DefaultLayout>
    </>
  );

}

export default MainRouter;
