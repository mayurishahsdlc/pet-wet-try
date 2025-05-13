import React from 'react';
import { useSelector } from 'react-redux';

function Permissionlayout({ children, role }) {
  const user = useSelector((state) => state.auth?.user);
  console.log(user, 'user');
  if (!user?.role) {
    return 'Loading...';
  }
  if (role.includes('all')) return <>{children}</>;
  if (!role.includes(user.role)) return 'Page not found';
  return <>{children}</>;
}

export default Permissionlayout;
