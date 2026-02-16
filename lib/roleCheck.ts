
import { User, UserRole } from '../types';

export const isAdmin = (user: User | null): boolean => {
  return user?.role === 'admin';
};

export const validateAccess = (user: User | null, requiredRole: UserRole): boolean => {
  if (!user) return false;
  if (requiredRole === 'admin') return user.role === 'admin';
  return true; // standard users can access user routes
};

export const getRedirectPath = (user: User | null): string => {
  if (!user) return '/login';
  return user.role === 'admin' ? '/admin' : '/dashboard';
};
