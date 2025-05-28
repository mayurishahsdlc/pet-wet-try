import React from 'react';
import { useSelector } from 'react-redux';
import PageNotFound from '../pages/PageNotFound';

function Permissionlayout({ children, role }) {
  const user = useSelector((state) => state.auth?.user);
  console.log(user)
  if (!user?.role) {
    return 'Loading...';
  }
  if (role.includes('all')) return <>{children}</>;
  if (!role.includes(user.role)) return <PageNotFound />;
  return <>{children}</>;
}

export default Permissionlayout;
