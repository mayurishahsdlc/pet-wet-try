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
        <Permissionlayout role={['admin', 'nurse']}>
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
    {
      path: '/post',
      element: (
        <Permissionlayout role={['admin']}>
          <Post />
        </Permissionlayout>
      ),
    },
    {
      path: '/vets/vet-profile/:id',
      element: (
        <Permissionlayout role={['admin', 'vet']}>
          <VetProfile />
        </Permissionlayout>
      ),
    },
    {
      path: '/appointments',
      element: (
        <Permissionlayout role={['admin', 'nurse']}>
          <Appointments />
        </Permissionlayout>
      ),
    },
    {
      path: '/treatment-info',
      element: (
        <Permissionlayout role={['admin']}>
          <TreatmentInfo />
        </Permissionlayout>
      ),
    },
    {
      path: '/pet-patients',
      element: (
        <Permissionlayout role={['admin']}>
          <PetList />
        </Permissionlayout>
      ),
    },
    {
      path: '/appointments/add',
      element: (
        <Permissionlayout role={['admin']}>
          <AddAppointment />
        </Permissionlayout>
      ),
    },
    {
      path: '/pet-patients/add',
      element: (
        <Permissionlayout role={['admin']}>
          <AddPatient />
        </Permissionlayout>
      ),
    },
    {
      path: '/vets/add',
      element: (
        <Permissionlayout role={['admin']}>
          <AddVets />
        </Permissionlayout>
      ),
    },
    {
      path: '/vets/update/:id',
      element: (
        <Permissionlayout role={['admin']}>
          <AddVets />
        </Permissionlayout>
      ),
    },
    {
      path: '/nurse/add',
      element: (
        <Permissionlayout role={['admin']}>
          <AddNurse />
        </Permissionlayout>
      ),
    },
    {
      path: '/vet-schedule',
      element: (
        <Permissionlayout role={['vet']}>
          <ClinicSchedule />
        </Permissionlayout>
      ),
    },
    {
      path: '/settings',
      element: (
        <Permissionlayout role={['admin']}>
          <ComingSoon />
        </Permissionlayout>
      ),
    },
    {
      path: '/request',
      element: (
        <Permissionlayout role={['vet']}>
          <Request />
        </Permissionlayout>
      ),
    },
  ],
};

export default mainRoutes;
