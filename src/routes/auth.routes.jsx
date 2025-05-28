import AuthBaseLayout from '../layout/AuthBaseLayout.jsx';
import PageLogin from '../pages/Authentication/PageLogin.jsx';
import PageSignUp from '../pages/Authentication/PageSignUp.jsx';
import VerifyEmailRegistration from '../pages/Authentication/VerifyEmailRegistration';
import PageForgetPasswordEmail from '../pages/Authentication/PageForgetPasswordEmail';
import PageForgetPasswordOTP from '../pages/Authentication/PageForgetPasswordOTP';
import PageResetPassword from '../pages/Authentication/PageResetPassword';
import LandingPage from '../pages/LandingPage';
import QrScannedProfile from '../pages/QrSannedProfile';
import MainLandingPage from '../pages/MainLandingPage.jsx';

const authRoutes = {
  path: '/',
  element: <AuthBaseLayout />,
  children: [
   {
      index: true, 
      element: <MainLandingPage />,
    },
    {
      path: 'login',
      element: <LandingPage />, // This handles /login
      children: [
        {
          path: 'admin', // This becomes /login/admin
          element: <PageLogin role="admin" />,
        },
        {
          path: 'vet',
          element: <PageLogin role="vet" />,
        },
        {
          path: 'nurse',
          element: <PageLogin role="nurse" />,
        },
         {
          path: 'superadmin',
          element: <PageLogin role="nurse" />,
        },
      ],
    },
    {
      path: 'signup',
      element: <PageSignUp />,
    },
    {
      path: 'forget-password',
      element: <PageForgetPasswordEmail />,
    },
    {
      path: 'verify-email-registration/:token',
      element: <VerifyEmailRegistration />,
    },
    {
      path: 'verify-code/:token',
      element: <PageForgetPasswordOTP />,
    },
    {
      path: 'reset-password/:token',
      element: <PageResetPassword />,
    },
    {
      path: 'users_profile_page/username',
      element: <QrScannedProfile />,
    },
  ],
};

export default authRoutes;
