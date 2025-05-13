import DefaultLayout from '../layout/DefaultLayout.jsx';
import Permissionlayout from '../layout/Permissionlayout.jsx';
import ClinicalProfile from '../pages/ClinicalProfile/index.jsx';
import Dashboard from '../pages/Dashboard/Dashboard';
const mainRoutes = {
  path: '/',
  element: <DefaultLayout />,
  children: [
    {
      path: '/dashboard',
      element: (
        <Permissionlayout role={['admin']}>
          <Dashboard />
        </Permissionlayout>
      ),
    },
    {
      path: '/clinic-profile',
      element: (
        <Permissionlayout role={['admin']}>
          <ClinicalProfile />
        </Permissionlayout>
      ),
    },
  ],
};

export default mainRoutes;
