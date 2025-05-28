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

  useEffect(() => {
    if (user === undefined) {
      const token = localStorage.getItem('accesstoken');
      if (token) {
        dispatch(fetchCurrentUser()).finally(() => setInitCheckDone(true));
      } else {
        setInitCheckDone(true);
      }
    } else {
      setInitCheckDone(true);
    }
  }, [user]);

  useEffect(() => {
    if (initCheckDone) {
      const isAuthRoute = [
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
      ].includes(location.pathname);
      if (!user && !isAuthRoute) {
        navigate('/');
      } else if (user && isAuthRoute) {
        user.role == 'admin' || user.role == 'nurse'
          ? navigate('/dashboard')
          : user.role == 'vet'
          ? navigate('/vet-schedule')
          : navigate('/');
      }
    }
  }, [initCheckDone, user, location.pathname]);

  if (!initCheckDone || loading) {
    return <div>Loading...</div>;
  }

  return <>{children}</>;
}

export default ProtectedRoutes;
