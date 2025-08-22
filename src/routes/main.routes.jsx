import DefaultLayout from '../layout/DefaultLayout.jsx';
import Permissionlayout from '../layout/Permissionlayout.jsx';
import ClinicalProfile from '../pages/ClinicalProfile/index.jsx';
import ClinicalProfileViewOnly from '../pages/ClinicalProfileViewOnly/index.jsx';
import Dashboard from '../pages/Dashboard/Dashboard';
import SuperAdminDashboard from '../pages/SuperAdminDashboard/SuperAdminDashboard.jsx';

import React, { useEffect, useState } from 'react';
import Appointments from '../pages/Appointments';
import Post from '../pages/Post';
// import searchIcon from "../images/icon/search-icon.svg";


import PetList from '../pages/PetList';
import PatientManagement from '../pages/PatientManagement.jsx';
import AddAppointment from '../pages/AddAppointment/index.jsx';
import AddPatient from '../pages/AddPatient/index.jsx';
import AddVets from '../pages/AddVets/index.jsx';
import AddNurse from '../pages/addNurse';
import ClinicSchedule from '../pages/ClinicalProfile/clinicSchedule';
import ViewPetTreatmentHistory from '../pages/ViewPetTreatmentHistory.jsx';
import VetProfile from '../pages/VetProfile/index.jsx';
import VetsList from '../pages/VetsList.jsx';
import SettingPage from '../pages/SettingPage.jsx';
import AllHospitalPageSuperAdmin from '../pages/AllHospitalPageSuperAdmin/AllHospitalPageSuperAdmin.jsx';
import AllAppUserlistPage from '../pages/AllAppUserPage/AllAppUserlistPage.jsx';
import MapPost from '../pages/MapPost.jsx';
import PostForSuperAdmin from '../pages/PostForSuperAdmin/PostForSuperAdmin.jsx';
import Shop from '../pages/Shop/Shop.jsx';
import ListOffer from '../pages/Shop/ListOffer.jsx';
import SuperAdminFeed from '../pages/SuperAdminFeed/SuperAdminFeed.jsx';
import AddB2bProduct from '../pages/B2bShop/AddB2bProduct.jsx';
import B2bOfferList from '../pages/B2bShop/B2bOfferList.jsx';
import HolidayList from '../pages/Holiday/HolidayList.jsx';
import AddHoliday from '../pages/Holiday/AddHolidays.jsx';
import AddVetForSuperAdmin from '../pages/AddVetForSuperAdmin/AddVetForSuperAdmin.jsx';
import NotificationForSuperAdmin from '../pages/NotificationForSuperAdmin/NotificationForSuperAdmin.jsx';
import ImportAllPois from '../pages/ImportAllPois.jsx';
import DocumentArchive from '../pages/DocumentArchive/index.jsx';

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
      path: '/superadmin-dashboard',
      element: (
        <Permissionlayout role={['superadmin']}>
          <SuperAdminDashboard />
        </Permissionlayout>
      ),
    },
    // {
    //   path: '/superadmin-feed',
    //   element: (
    //     <Permissionlayout role={['superadmin']}>
    //       <SuperAdminFeed />
    //     </Permissionlayout>
    //   ),
    // },
    {
      path: '/superadmin-all-hospital',
      element: (
        <Permissionlayout role={['superadmin']}>
          <AllHospitalPageSuperAdmin />
        </Permissionlayout>
      ),
    },
    {
      path: '/superadmin-post',
      element: (
        <Permissionlayout role={['superadmin']}>
          <PostForSuperAdmin />
        </Permissionlayout>
      ),
    },
    {
      path: '/superadmin-add-vet',
      element: (
        <Permissionlayout role={['superadmin']}>
          <AddVetForSuperAdmin />
        </Permissionlayout>
      ),
    },
    {
      path: '/superadmin-add-offer',
      element: (
        <Permissionlayout role={['superadmin']}>
          <Shop />
        </Permissionlayout>
      ),
    },
    {
      path: '/superadmin-offer-list',
      element: (
        <Permissionlayout role={['superadmin']}>
          <ListOffer />
        </Permissionlayout>
      ),
    },
    {
      path: '/superadmin-add-b2b-offer',
      element: (
        <Permissionlayout role={['superadmin']}>
          <AddB2bProduct />
        </Permissionlayout>
      ),
    },
    {
      path: '/superadmin-b2b-offer-list',
      element: (
        <Permissionlayout role={['superadmin','admin', 'vet']}>
          <B2bOfferList />
        </Permissionlayout>
      ),
    },
    {
      path: '/superadmin-holiday-list',
      element: (
        <Permissionlayout role={['superadmin']}>
          <HolidayList />
        </Permissionlayout>
      ),
    },
    {
      path: '/superadmin-holiday-add',
      element: (
        <Permissionlayout role={['superadmin']}>
          <AddHoliday />
        </Permissionlayout>
      ),
    },
    {
      path: '/superadmin-all-appuser',
      element: (
        <Permissionlayout role={['superadmin']}>
          <AllAppUserlistPage />
        </Permissionlayout>
      ),
    },
    {
      path: '/superadmin-notification',
      element: (
        <Permissionlayout role={['superadmin']}>
          <NotificationForSuperAdmin />
        </Permissionlayout>
      ),
    },
    {
      path: '/import-pois',
      element: (
        <Permissionlayout role={['superadmin']}>
          <ImportAllPois />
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
      path: '/clinic-profile-vet',
      element: (
        <Permissionlayout role={['vet']}>
          <ClinicalProfileViewOnly />
        </Permissionlayout>
      ),
    },
    {
      path: '/vet-profile',
      element: (
        <Permissionlayout role={['vet']}>
          <VetProfile />
        </Permissionlayout>
      ),
    },
    {
      path: '/post',
      element: (
        <Permissionlayout role={['superadmin', 'admin',]}>
          <Post />
        </Permissionlayout>
      ),
    },
    {
      path: '/vet-profile/:id',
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
    // {
    //   path: '/treatment-info',
    //   element: (
    //     <Permissionlayout role={['admin']}>
    //       <TreatmentInfo />
    //     </Permissionlayout>
    //   ),
    // },
    {
      path: '/pet-patients',
      element: (
        <Permissionlayout role={['admin', 'vet']}>
          {/* <PetList /> */}
             <PatientManagement />
        </Permissionlayout>
      ),
    },
    {
      path: '/patient-management',
      element: (
        <Permissionlayout role={['admin']}>
          <PatientManagement />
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
      path: '/pet-patients/update/:id',
      element: (
        <Permissionlayout role={['admin', 'vet']}>
          <AddPatient />
        </Permissionlayout>
      ),
    },
    {
      path: '/pet-patients/document-archive/:id',
      element: (
        <Permissionlayout role={['admin', 'vet']}>
          <DocumentArchive />
        </Permissionlayout>
      ),
    },
    {
      path: '/employees',
      element: (
        <Permissionlayout role={['admin']}>
          <VetsList />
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
      path: '/treatment-history/:id',
      element: (
        <Permissionlayout role={['admin', 'vet']}>
          <ViewPetTreatmentHistory />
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
        <Permissionlayout role={['admin', 'vet']}>
          <ClinicSchedule />
        </Permissionlayout>
      ),
    },
    // {
    //   path: '/pet-list',
    //   element: (
    //     <Permissionlayout role={['vet']}>
    //       <PetList />
    //     </Permissionlayout>
    //   ),
    // },
    {
      path: '/settings',
      element: (
        <Permissionlayout role={['admin']}>
          <SettingPage />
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
