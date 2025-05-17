// import { useEffect, useState } from 'react';
// import { useLocation } from 'react-router-dom';

// import Loader from './common/Loader';
// import MainRouter from './routes';
// import { addAdminAction, addVetAction } from './reducers/userSlice';
// import { useDispatch, useSelector } from 'react-redux';

// function App() {
//   const [loading, setLoading] = useState(false);
//   const { pathname } = useLocation();
//   const dispatch = useDispatch();
//   const { user } = useSelector((state) => state.auth);

//   useEffect(() => {
//     window.scrollTo(0, 0);
//   }, [pathname]);

//   // useEffect(() => {
//   //   setTimeout(() => setLoading(false), 1000);
//   // }, []);

//   const getCurrentAdmin = async () => {
//     const token = localStorage.getItem('accesstoken');
//     await dispatch(addAdminAction(token)).unwrap();
//   };

//   const getCurrentVet = async () => {
//     const token = localStorage.getItem('accesstoken');
//     await dispatch(addVetAction(token)).unwrap();
//   };

//   useEffect(() => {
//     if (user !== undefined && Object.values(user).length === 0) {
//       console.log("helloooo")
//       getCurrentAdmin();
//       getCurrentVet();
//     }
//   }, []);

//   return loading ? (
//     <Loader />
//   ) : (
//     <>
//       <MainRouter />
//     </>
//   );
// }

// export default App;

import React from 'react'
import Routes from './routes'

function App() {
  return (
   <Routes />
  )
}

export default App
