
import React from 'react';
import { Navigate } from 'react-router-dom';
import { User } from '../types';
import { isAdmin } from '../lib/roleCheck';

interface AdminGuardProps {
  user: User | null;
  children: React.ReactNode;
}

const AdminGuard: React.FC<AdminGuardProps> = ({ user, children }) => {
  if (!user || !isAdmin(user)) {
    console.warn("UNAUTHORIZED ACCESS BLOCKED: Role mismatch detected.");
    return <Navigate to="/dashboard" replace />;
  }

  return <>{children}</>;
};

export default AdminGuard;
