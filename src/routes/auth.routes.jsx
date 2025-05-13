import AuthBaseLayout from '../layout/AuthBaseLayout.jsx';
import PageLogin from '../pages/Authentication/PageLogin.jsx';
import PageSignUp from '../pages/Authentication/PageSignUp.jsx';
import LandingPage from '../pages/LandingPage';

const authRoutes = {
  path: '/',
  element: <AuthBaseLayout />,
  children: [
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
      ],
    },
    {
      path: 'signup',
      element: <PageSignUp />,
    },
  ],
};

export default authRoutes;
