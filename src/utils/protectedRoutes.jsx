import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { fetchCurrentUser } from '../reducers/userSlice';

function ProtectedRoutes({ children }) {
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { user, loading } = useSelector((state) => state.auth);
  const [initCheckDone, setInitCheckDone] = useState(false);

  // Initial check to re-fetch user on page reload
  useEffect(() => {
    const token = localStorage.getItem('accesstoken');
    if (!user && token) {
      dispatch(fetchCurrentUser()).finally(() => setInitCheckDone(true));
    } else {
      setInitCheckDone(true);
    }
  }, [dispatch, user]);

  // After auth check, handle route redirects
  useEffect(() => {
    if (initCheckDone) {
      const authRoutes = [
        '/login',
        '/login/admin',
        '/login/superadmin',
        '/login/vet',
        '/login/nurse',
        '/signup',
        '/forget-password',
        '/verify-email-registration/:token',
        '/verify-code/:token',
        '/reset-password/:token',
        '/users_profile_page/username',
      ];

      const isAuthRoute = authRoutes.includes(location.pathname);

      if (!user && !isAuthRoute) {
        navigate('/');
      } else if (user && isAuthRoute) {
        switch (user.role) {
          case 'admin':
          case 'nurse':
            navigate('/dashboard');
            break;
          case 'vet':
            navigate('/vet-schedule');
            break;
          default:
            navigate('/');
        }
      }
    }
  }, [initCheckDone, user, location.pathname, navigate]);

  if (!initCheckDone || loading) {
    return <div>Loading...</div>;
  }

  return <>{children}</>;
}

export default ProtectedRoutes;


// import React, { useEffect, useState } from 'react';
// import { useLocation, useNavigate } from 'react-router-dom';
// import { useSelector, useDispatch } from 'react-redux';
// import { fetchCurrentUser } from '../reducers/userSlice';

// function ProtectedRoutes({ children }) {
//   const location = useLocation();
//   const navigate = useNavigate();
//   const dispatch = useDispatch();
//   const { user, loading } = useSelector((state) => state.auth);

//   const [initCheckDone, setInitCheckDone] = useState(false);

//   useEffect(() => {
//     if (user === undefined) {
//       const token = localStorage.getItem('accesstoken');
//       if (token) {
//         dispatch(fetchCurrentUser()).finally(() => setInitCheckDone(true));
//       } else {
//         setInitCheckDone(true);
//       }
//     } else {
//       setInitCheckDone(true);
//     }
//   }, [user]);

//   useEffect(() => {
//     if (initCheckDone) {
//       const isAuthRoute = [
//         '/login',
//         '/login/admin',
//         '/login/superadmin',
//         '/login/vet',
//         '/login/nurse',
//         '/signup',
//         '/forget-password',
//         '/verify-email-registration/:token',
//         '/verify-code/:token',
//         '/reset-password/:token',
//         '/users_profile_page/username',
//       ].includes(location.pathname);
//       if (!user && !isAuthRoute) {
//         navigate('/');
//       } else if (user && isAuthRoute) {
//         user.role == 'admin' || user.role == 'nurse'
//           ? navigate('/dashboard')
//           : user.role == 'vet'
//           ? navigate('/vet-schedule')
//           : navigate('/');
//       }
//     }
//   }, [initCheckDone, user, location.pathname]);

//   if (!initCheckDone || loading) {
//     return <div>Loading...</div>;
//   }

//   return <>{children}</>;
// }

// export default ProtectedRoutes;
