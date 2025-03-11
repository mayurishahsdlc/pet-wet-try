import React, { useEffect, useState } from 'react';
import Dashboard from '../pages/Dashboard/Dashboard';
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
    title: 'Dashboard | House Of Companies',
  },
  {
    path: '/',
    component: <Home />,
    title: 'Home | House Of Companies'
  },
  {
    path: '/data-room',
    component: <DataRoom />,
    title: 'Data Room | House Of Companies',
  },
  {
    path: '/data-room/:folder',
    component: <Folder />,
    title: 'Folder | House Of Companies',
  },
  {
    path: '/services',
    component: <Services />,
    title: 'Services | House Of Companies',
  },
  {
    path: '/kyc-personal/step-one',
    component: <KYCPersonal />,
    title: 'KYC Personal-Step 1 | House Of Companies',
  },
  {
    path: '/kyc-personal/step-two',
    component: <KYCPersonal/>,
    title: 'KYC Personal-Step 2 | House Of Companies',
  },
  {
    path: '/kyc-personal/step-three',
    component: <KYCPersonal/>,
    title: 'KYC Personal-Step 3 | House Of Companies',
  },
  {
    path: '/kyc-business/step-one',
    component: <KYCBusiness />,
    title: 'KYC Business-Step 1 | House Of Companies',
  },
  {
    path: 'profile',
    component: <Profile />,
    title: 'Profile | House Of Companies',
  },
  {
    path: 'your-company',
    component: <ComingSoon />,
    title: 'Your Company | House Of Companies',
  },
  {
    path: 'accounting',
    component: <ComingSoon />,
    title: 'Accounting | House Of Companies',
  },
  {
    path: 'compliance-calendar',
    component: <ComingSoon />,
    title: 'Compliance Calendar | House Of Companies',
  },
  {
    path: 'local-tools',
    component: <ComingSoon />,
    title: 'Local Tools | House Of Companies',
  },
  {
    path: 'settings',
    component: <ComingSoon />,
    title: 'Settings | House Of Companies',
  },


];

const AdminProtectedRoutes = [
  {
    path: '',
    component: <Dashboard />,  // add here admin Dashboard component
    title: 'Admin Dashboard | House Of Companies',
  },
  { path: 'home', component: <Home />, title: 'Admin Home | House Of Companies' },
  {
    path: 'calendar',
    component: <Calendar />,
    title: 'Admin Calendar | House Of Companies',
  },



  // {
  //   path: 'kyc-application',
  //   component: <PageKYCApplication />,
  //   title: 'KYC | House Of Companies',
  // },
  {
    path: 'profile',
    component: <Profile />,
    title: 'Profile | House Of Companies',
  },

  {
    path: 'forms/form-layout',
    component: <FormLayout />,
    title: 'Form Layout | House Of Companies',
  },

  {
    path: 'settings',
    component: <Settings />,
    title: 'Settings | House Of Companies',
  },

];

const publicRoutes = [
  {
    path: '/login',
    component: <PageLogin />,
    title: 'Sign in | House Of Companies',
  },
  {
    path: '/signup',
    component: <PageSignUp />,
    title: 'Signup | House Of Companies',
  },
  {
    path: "/forget-password",
    component: <PageForgetPasswordEmail/>,
    title: ' Forget Password Email |  House Of Companies'
  },
  {
    path: `/verify-code/:token`,
    component: <PageForgetPasswordOTP/>,
    title: ' Forget Password Code  |  House Of Companies'
  },
  {
    path: "/reset-password/:token",
    component: <PageResetPassword/>,
    title: ' Reset Password |  House Of Companies'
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
