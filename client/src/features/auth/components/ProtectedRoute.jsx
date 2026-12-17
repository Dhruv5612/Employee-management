import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import authStorage from '../../../services/authStorage.js';

export default function ProtectedRoute({ allowedRoles }) {
  const token = authStorage.getToken();
  const user = authStorage.getUser();

  if (!token || !user) {
    return <Navigate to="/signin" replace />;
  }

  if (Array.isArray(allowedRoles) && allowedRoles.length > 0 && !allowedRoles.includes(user.role)) {
    return <Navigate to="/dashboard" replace />;
  }

  return <Outlet />;
}
